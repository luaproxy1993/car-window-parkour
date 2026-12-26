import * as THREE from "three";

export interface MotionBlurPass {
  readonly target: THREE.WebGLRenderTarget;
  readonly trafficTarget: THREE.WebGLRenderTarget;
  resize(width: number, height: number): void;
  render(
    renderer: THREE.WebGLRenderer,
    worldScene: THREE.Scene,
    overlayScene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    blurStrength?: number,
    crispScene?: THREE.Scene
  ): void;
}

const POST_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const POST_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform sampler2D tTrafficColor;
  uniform sampler2D tTrafficDepth;
  uniform float uHasTraffic;
  uniform float uNear;
  uniform float uFar;
  uniform float uBlurStrength;
  varying vec2 vUv;

  float linearizeDepth(float d) {
    float z = d * 2.0 - 1.0;
    return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
  }

  float blurRadiusForDepth(float linearD) {
    // Photo 3 optical falloff:
    // - Concrete barrier & road (d = 3.5..5.5m): strong horizontal shutter streak
    // - Grassy embankment, delineator posts & bushes (d = 6..11m): visible speed streak
    // - Utility poles / lattice towers (d = 12..19m): crisp with whisper of motion
    // - Suburban rooftops (d >= 24m) & distant mountains (d >= 200m): 100% razor sharp
    float norm = clamp((15.0 - linearD) / 11.2, 0.0, 1.0);
    return norm * norm * uBlurStrength;
  }

  vec4 sampleBlurredWorld(vec2 uv, out float outCenterD) {
    float centerD = linearizeDepth(texture2D(tDepth, uv).r);
    outCenterD = centerD;
    float centerBlur = blurRadiusForDepth(centerD);
    vec4 centerCol = texture2D(tColor, uv);

    // Probe horizontal neighbors to detect fast-moving thin foreground objects
    // (like delineator posts or bushes) passing in front of crisp background
    float maxLocalBlur = centerBlur;
    for (int p = -3; p <= 3; p++) {
      if (p == 0) continue;
      vec2 pUv = vec2(clamp(uv.x + float(p) * (uBlurStrength * 0.22), 0.001, 0.999), uv.y);
      float pD = linearizeDepth(texture2D(tDepth, pUv).r);
      if (pD < centerD - 0.5) {
        maxLocalBlur = max(maxLocalBlur, blurRadiusForDepth(pD));
      }
    }

    if (maxLocalBlur <= 0.0006) {
      return centerCol;
    }

    vec4 accum = centerCol * 0.85;
    float totalW = 0.85;

    const int HALF_TAPS = 18;
    for (int i = -HALF_TAPS; i <= HALF_TAPS; i++) {
      if (i == 0) continue;
      float fi = float(i) / float(HALF_TAPS);
      float offset = fi * maxLocalBlur;
      vec2 tapUv = vec2(clamp(uv.x + offset, 0.001, 0.999), uv.y);
      float tapD = linearizeDepth(texture2D(tDepth, tapUv).r);
      float tapBlur = blurRadiusForDepth(tapD);

      float w = 0.0;
      if (abs(tapD - centerD) < 2.2) {
        w = 1.0 - abs(fi) * 0.35;
      } else if (tapD < centerD && abs(offset) <= tapBlur * 1.05) {
        w = (1.0 - abs(fi) * 0.25) * 0.95;
      } else if (centerBlur > 0.002 && tapD > centerD) {
        w = (1.0 - abs(fi) * 0.45) * 0.42;
      }

      if (w > 0.0) {
        accum += texture2D(tColor, tapUv) * w;
        totalW += w;
      }
    }

    return accum / max(totalW, 0.0001);
  }

  void main() {
    float worldD = 0.0;
    vec4 finalCol = sampleBlurredWorld(vUv, worldD);

    // Composite crisp passing traffic with exact depth-buffer occlusion against
    // the near concrete barrier (z = -4.2m), W-beam guardrail, and delineator posts!
    if (uHasTraffic > 0.5) {
      vec4 trafficCol = texture2D(tTrafficColor, vUv);
      if (trafficCol.a > 0.005) {
        float trafficD = linearizeDepth(texture2D(tTrafficDepth, vUv).r);
        // Only draw vehicle pixels that are genuinely in front of world geometry
        // (e.g., behind barrier: worldD ~ 4.2m < trafficD ~ 9.4m -> occluded cleanly!)
        if (trafficD < worldD + 0.03) {
          finalCol.rgb = mix(finalCol.rgb, trafficCol.rgb, trafficCol.a);
        }
      }
    }

    gl_FragColor = vec4(finalCol.rgb, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createDepthMotionBlurPass(width: number, height: number): MotionBlurPass {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);

  const depthTexture = new THREE.DepthTexture(safeW, safeH);
  depthTexture.type = THREE.UnsignedIntType;
  depthTexture.format = THREE.DepthFormat;

  const target = new THREE.WebGLRenderTarget(safeW, safeH, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: true,
    depthTexture
  });

  const trafficDepthTexture = new THREE.DepthTexture(safeW, safeH);
  trafficDepthTexture.type = THREE.UnsignedIntType;
  trafficDepthTexture.format = THREE.DepthFormat;

  const trafficTarget = new THREE.WebGLRenderTarget(safeW, safeH, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: true,
    depthTexture: trafficDepthTexture
  });

  const postScene = new THREE.Scene();
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const postMat = new THREE.ShaderMaterial({
    vertexShader: POST_VERTEX_SHADER,
    fragmentShader: POST_FRAGMENT_SHADER,
    uniforms: {
      tColor: { value: target.texture },
      tDepth: { value: target.depthTexture },
      tTrafficColor: { value: trafficTarget.texture },
      tTrafficDepth: { value: trafficTarget.depthTexture },
      uHasTraffic: { value: 0.0 },
      uNear: { value: 0.2 },
      uFar: { value: 550.0 },
      uBlurStrength: { value: 0.115 }
    },
    depthTest: false,
    depthWrite: false
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat);
  postScene.add(quad);

  const resize = (w: number, h: number) => {
    const rw = Math.max(1, w);
    const rh = Math.max(1, h);
    target.setSize(rw, rh);
    trafficTarget.setSize(rw, rh);
  };

  const prevClearColor = new THREE.Color();

  const render = (
    renderer: THREE.WebGLRenderer,
    worldScene: THREE.Scene,
    overlayScene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    blurStrength = 0.115,
    crispScene?: THREE.Scene
  ) => {
    postMat.uniforms.uNear.value = camera.near;
    postMat.uniforms.uFar.value = camera.far;
    postMat.uniforms.uBlurStrength.value = blurStrength;

    // 1. Render world scene into target (color + linearizable depth)
    renderer.setRenderTarget(target);
    renderer.autoClear = true;
    renderer.render(worldScene, camera);

    // 2. Render crisp passing traffic into transparent trafficTarget (color + depth)
    if (crispScene) {
      renderer.getClearColor(prevClearColor);
      const prevAlpha = renderer.getClearAlpha();
      renderer.setRenderTarget(trafficTarget);
      renderer.setClearColor(0x000000, 0.0);
      renderer.autoClear = true;
      renderer.clear(true, true, false);
      renderer.render(crispScene, camera);
      renderer.setClearColor(prevClearColor, prevAlpha);
      postMat.uniforms.uHasTraffic.value = 1.0;
    } else {
      postMat.uniforms.uHasTraffic.value = 0.0;
    }

    // 3. Composite blurred world + depth-occluded crisp traffic onto screen
    renderer.setRenderTarget(null);
    renderer.autoClear = true;
    renderer.render(postScene, postCamera);

    // 4. Render crisp overlay (stickman, VFX, car window interior) on top
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(overlayScene, camera);
    renderer.autoClear = true;
  };

  return { target, trafficTarget, resize, render };
}
