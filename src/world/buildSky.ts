import * as THREE from "three";

export interface SkySystem {
  readonly skyMesh: THREE.Mesh;
  readonly sunLight: THREE.DirectionalLight;
  readonly sunTarget: THREE.Object3D;
  readonly hemiLight: THREE.HemisphereLight;
  update(carX: number): void;
}

const SKY_VERTEX_SHADER = /* glsl */ `
varying vec3 vWorldDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SKY_FRAGMENT_SHADER = /* glsl */ `
varying vec3 vWorldDir;
uniform vec3 uSunDir;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.05;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 dir = normalize(vWorldDir);
  float h = clamp(dir.y, 0.0, 1.0);

  // Photo 3 sunlit daytime sky: crisp cerulean zenith -> airy cyan-blue -> warm pale horizon haze
  vec3 zenithColor = vec3(0.16, 0.44, 0.76);
  vec3 midSkyColor = vec3(0.40, 0.66, 0.89);
  vec3 horizonColor = vec3(0.84, 0.90, 0.94);
  vec3 warmHazeColor = vec3(0.95, 0.92, 0.85);

  vec3 sky = mix(horizonColor, midSkyColor, smoothstep(0.0, 0.14, h));
  sky = mix(sky, zenithColor, smoothstep(0.11, 0.45, h));

  float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
  sky = mix(sky, warmHazeColor, pow(1.0 - h, 4.2) * (0.32 + 0.35 * sunDot));
  sky += vec3(1.0, 0.95, 0.84) * pow(sunDot, 16.0) * 0.18;

  // Wispy high-altitude cirrus clouds matching Photo 3
  if (dir.y > 0.02) {
    vec2 cloudUV = dir.xz / (dir.y + 0.18);
    vec2 stretched = vec2(cloudUV.x * 0.55 + cloudUV.y * 0.22, cloudUV.y * 1.35);
    float c1 = fbm(stretched * 1.2 + vec2(3.1, 1.7));
    float c2 = fbm(stretched * 2.7 - vec2(1.4, 2.9));
    float wisps = smoothstep(0.47, 0.82, c1 * 0.72 + c2 * 0.35);
    float band = smoothstep(0.02, 0.09, h) * (1.0 - smoothstep(0.09, 0.22, h)) * 0.40;
    float cloudMask = clamp(wisps * smoothstep(0.03, 0.18, h) * 0.60 + band * smoothstep(0.32, 0.68, c1), 0.0, 0.70);
    vec3 cloudCol = mix(vec3(0.95, 0.96, 0.96), vec3(1.0, 0.97, 0.91), pow(sunDot, 2.0) * 0.5);
    sky = mix(sky, cloudCol, cloudMask);
  }

  if (dir.y < 0.0) {
    sky = mix(horizonColor, vec3(0.68, 0.75, 0.80), clamp(-dir.y * 4.0, 0.0, 1.0));
  }

  gl_FragColor = vec4(sky, 1.0);
}
`;

export function buildSky(scene: THREE.Scene): SkySystem {
  // Warm afternoon sun angled diagonally from front-right-above so eaves, windows,
  // roofs, poles, and trees cast crisp dark-cool Teardown shadows
  const sunDir = new THREE.Vector3(0.58, 0.54, 0.61).normalize();

  const skyGeo = new THREE.SphereGeometry(460, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERTEX_SHADER,
    fragmentShader: SKY_FRAGMENT_SHADER,
    uniforms: {
      uSunDir: { value: sunDir }
    },
    side: THREE.BackSide,
    depthWrite: false,
    fog: false
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  skyMesh.frustumCulled = false;
  scene.add(skyMesh);

  // Pale sunlit horizon blue aerial perspective
  scene.fog = new THREE.FogExp2(0xc9ddef, 0.0022);

  // Cool sky / warm earth hemisphere fill (gives shadowed voxel faces cool Teardown skylight)
  const hemiLight = new THREE.HemisphereLight(0x9ad0ff, 0x8f8878, 1.24);
  scene.add(hemiLight);

  // Crisp warm afternoon directional sun casting soft-edged high-res shadows
  const sunLight = new THREE.DirectionalLight(0xfff3da, 3.15);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 6;
  sunLight.shadow.camera.far = 160;
  sunLight.shadow.camera.left = -56;
  sunLight.shadow.camera.right = 56;
  sunLight.shadow.camera.top = 38;
  sunLight.shadow.camera.bottom = -16;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.045;

  const sunTarget = new THREE.Object3D();
  scene.add(sunTarget);
  sunLight.target = sunTarget;
  scene.add(sunLight);

  // Subtle cool sky rim/bounce light from opposite side (no shadow)
  const bounceLight = new THREE.DirectionalLight(0xb5dcff, 0.52);
  bounceLight.position.set(-28, 16, -24);
  scene.add(bounceLight);

  const update = (carX: number) => {
    skyMesh.position.set(carX, 0, 0);
    // Snap shadow camera to texel-friendly grid to prevent shadow swimming
    const snapX = Math.round(carX / 0.5) * 0.5;
    sunLight.position.set(snapX + sunDir.x * 68, sunDir.y * 68, -16 + sunDir.z * 68);
    sunTarget.position.set(snapX, 2.5, -20);
    sunTarget.updateMatrixWorld();
  };

  update(0);
  return { skyMesh, sunLight, sunTarget, hemiLight, update };
}
