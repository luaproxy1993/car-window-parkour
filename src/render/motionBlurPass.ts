import * as THREE from "three";

export interface DepthMotionBlurPass {
  readonly target: THREE.WebGLRenderTarget;
  resize(width: number, height: number): void;
  render(
    renderer: THREE.WebGLRenderer,
    worldScene: THREE.Scene,
    overlayScene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    blurStrength?: number,
    /** Optional crisp layer (passing traffic) drawn after the shutter blur, before the overlay */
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
uniform float uNear;
uniform float uFar;
uniform float uBlurStrength;
varying vec2 vUv;

float linearizeDepth(float d) {
  float zNdc = d * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - zNdc * (uFar - uNear));
}

float blurRadiusForDepth(float linearD) {
  if (linearD >= uFar * 0.9) return 0.0;
  // Photo 3 optical falloff:
  // - Concrete barrier & road (d = 3.5..5.5m): strong ~80px horizontal shutter streak
  // - Grassy embankment, delineator posts & bushes (d = 6..11m): visible speed streak
  // - Utility poles / lattice towers (d = 12..19m): crisp with whisper of motion
  // - Suburban rooftops (d >= 24m) & distant mountains (d >= 200m): 100% razor sharp
  float norm = clamp((15.0 - linearD) / 11.2, 0.0, 1.0);
  return norm * norm * uBlurStrength;
}

void main() {
  float centerD = linearizeDepth(texture2D(tDepth, vUv).r);
  float centerBlur = blurRadiusForDepth(centerD);
  vec4 centerCol = texture2D(tColor, vUv);

  // Also probe a few horizontal neighbors to detect fast-moving thin foreground objects
  // (like delineator posts or bushes) passing in front of crisp background!
  float maxLocalBlur = centerBlur;
  for (int p = -3; p <= 3; p++) {
    if (p == 0) continue;
    vec2 pUv = vec2(clamp(vUv.x + float(p) * (uBlurStrength * 0.22), 0.001, 0.999), vUv.y);
    float pD = linearizeDepth(texture2D(tDepth, pUv).r);
    if (pD < centerD - 0.5) {
      maxLocalBlur = max(maxLocalBlur, blurRadiusForDepth(pD));
    }
  }

  if (maxLocalBlur <= 0.0006) {
    gl_FragColor = centerCol;
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    return;
  }

  vec4 accum = centerCol * 0.85;
  float totalW = 0.85;

  // 25-tap horizontal directional shutter kernel
  const int HALF_TAPS = 20;
  for (int i = -HALF_TAPS; i <= HALF_TAPS; i++) {
    if (i == 0) continue;
    float fi = float(i) / float(HALF_TAPS); // -1 .. +1
    float offset = fi * maxLocalBlur;
    vec2 tapUv = vec2(clamp(vUv.x + offset, 0.001, 0.999), vUv.y);
    float tapD = linearizeDepth(texture2D(tDepth, tapUv).r);
    float tapBlur = blurRadiusForDepth(tapD);

    // Physical shutter rule:
    // 1. Same-plane pixels blur smoothly together
    // 2. Fast foreground pixels (tapD < centerD) smear over background if their blur radius reaches here
    // 3. Distant crisp background never smears over a fast foreground surface EXCEPT through thin posts
    float absOff = abs(offset);
    float fgReach = step(absOff, tapBlur + 0.001) * smoothstep(centerD + 0.8, centerD - 0.6, tapD);
    float samePlane = 1.0 - smoothstep(1.2, 5.5, abs(tapD - centerD));
    float bgThroughThinFg = step(0.015, centerBlur) * step(centerD + 1.5, tapD) * 0.35;

    float depthW = clamp(max(max(fgReach, samePlane), bgThroughThinFg), 0.0, 1.0);
    float spatialW = exp(-fi * fi * 1.35);
    float w = spatialW * depthW;

    accum += texture2D(tColor, tapUv) * w;
    totalW += w;
  }

  gl_FragColor = accum / max(totalW, 0.0001);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export function createDepthMotionBlurPass(width: number, height: number): DepthMotionBlurPass {
  const depthTexture = new THREE.DepthTexture(width, height);
  depthTexture.type = THREE.UnsignedIntType;
  depthTexture.format = THREE.DepthFormat;

  const target = new THREE.WebGLRenderTarget(width, height, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: true,
    depthTexture
  });

  const postScene = new THREE.Scene();
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const postMat = new THREE.ShaderMaterial({
    vertexShader: POST_VERTEX_SHADER,
    fragmentShader: POST_FRAGMENT_SHADER,
    uniforms: {
      tColor: { value: target.texture },
      tDepth: { value: target.depthTexture },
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
    target.setSize(Math.max(1, w), Math.max(1, h));
  };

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

    renderer.setRenderTarget(target);
    renderer.autoClear = true;
    renderer.render(worldScene, camera);

    renderer.setRenderTarget(null);
    renderer.autoClear = true;
    renderer.render(postScene, postCamera);

    if (crispScene) {
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.render(crispScene, camera);
    }

    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(overlayScene, camera);
    renderer.autoClear = true;
  };

  return { target, resize, render };
}
