import * as THREE from "three";
import {
  CAMERA,
  CAR_SPEED_MPS,
  SECTION_ID,
  sampleAutopilotPose,
  type AutopilotPose
} from "../layout/suburbanLayout";
import { buildSky } from "../world/buildSky";
import { buildHighway, type HighwayAssetSummary } from "../world/buildHighway";
import { buildPowerlines, type PowerlineAssetSummary } from "../world/buildPowerlines";
import { buildSuburbs, type SuburbAssetSummary } from "../world/buildSuburbs";
import { buildFoliage, type FoliageAssetSummary } from "../world/buildFoliage";
import { buildTraffic, type TrafficAssetSummary, type VehicleKind } from "../world/buildTraffic";
import { buildCarInterior } from "../world/buildCarInterior";
import { buildStickman } from "../world/buildStickman";
import { createDepthMotionBlurPass } from "../render/motionBlurPass";

export interface VoxelSceneMetrics {
  readonly highway: HighwayAssetSummary;
  readonly powerlines: PowerlineAssetSummary;
  readonly suburbs: SuburbAssetSummary;
  readonly foliage: FoliageAssetSummary;
  readonly traffic: Record<VehicleKind, TrafficAssetSummary>;
  readonly drawCalls: number;
  readonly trianglesRendered: number;
}

export interface GameDebugState {
  section: string;
  t: number;
  carX: number;
  speedMps: number;
  autopilot: boolean;
  backend: string;
  voxelMetrics: VoxelSceneMetrics;
  pose: AutopilotPose;
}

export interface GameHandle {
  advanceTo(t: number): GameDebugState;
  step(n?: number, dt?: number): GameDebugState;
  getState(): GameDebugState;
  setAutopilot(enabled: boolean): void;
}

declare global {
  interface Window {
    __game?: GameHandle;
    G?: {
      step: (n?: number, dt?: number) => GameDebugState;
      upd: (dt?: number) => GameDebugState;
      state: () => GameDebugState;
    };
  }
}

export async function startSuburbanDrive(canvas: HTMLCanvasElement): Promise<GameHandle> {
  const params = new URLSearchParams(window.location.search);
  const captureMode = params.get("capture") === "1";
  let autopilot = params.get("autopilot") !== "0";

  const stageEl = canvas.parentElement!;
  const initialW = Math.max(1, stageEl.clientWidth || 540);
  const initialH = Math.max(1, stageEl.clientHeight || 634);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
    preserveDrawingBuffer: captureMode
  });
  renderer.setPixelRatio(captureMode ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(initialW, initialH, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const gl = renderer.getContext();
  const isWebGL2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
  const backend = isWebGL2 ? "webgl2" : "webgl1";
  console.log(`[render] backend=${backend}`);

  // World scene (pure-code micro-voxel geometry + Teardown sunlight + depth-aware motion blur)
  const worldScene = new THREE.Scene();

  // Crisp overlay scene (stickman + car interior window frame, rendered sharp on top)
  const overlayScene = new THREE.Scene();
  const overlayHemi = new THREE.HemisphereLight(0x8ec5ff, 0x7c7a70, 1.15);
  overlayScene.add(overlayHemi);
  const overlaySun = new THREE.DirectionalLight(0xfff2d8, 2.35);
  overlaySun.position.set(18, 22, 16);
  overlayScene.add(overlaySun);

  const camera = new THREE.PerspectiveCamera(
    CAMERA.fov,
    initialW / initialH,
    CAMERA.near,
    CAMERA.far
  );

  // Build pure-code micro-voxel world modules synchronously
  const sky = buildSky(worldScene);
  const highway = buildHighway(worldScene);
  const powerlines = buildPowerlines(worldScene);
  const suburbs = buildSuburbs(worldScene);
  const foliage = buildFoliage(worldScene);
  const traffic = buildTraffic();
  const stickman = buildStickman(overlayScene);
  const carInterior = buildCarInterior(overlayScene, camera);

  // Depth-aware horizontal motion blur post-process
  const motionBlur = createDepthMotionBlurPass(
    Math.floor(initialW * renderer.getPixelRatio()),
    Math.floor(initialH * renderer.getPixelRatio())
  );

  // HUD refs
  const hudTrack = document.getElementById("hud-track");
  const hudTime = document.getElementById("hud-time");
  const hudSpeed = document.getElementById("hud-speed");
  if (hudSpeed) hudSpeed.textContent = `${Math.round(CAR_SPEED_MPS * 3.6)} km/h`;

  let simTime = 0;
  let currentPose = sampleAutopilotPose(0);
  let lastDrawCalls = 0;
  let lastTriangles = 0;

  const getMetrics = (): VoxelSceneMetrics => ({
    highway: highway.stats,
    powerlines: powerlines.stats,
    suburbs: suburbs.stats,
    foliage: foliage.stats,
    traffic: traffic.stats,
    drawCalls: lastDrawCalls,
    trianglesRendered: lastTriangles
  });

  const updateAndRender = (t: number): GameDebugState => {
    simTime = Math.max(0, t);
    const carX = simTime * CAR_SPEED_MPS;

    // Subtle car suspension vertical micro-bob driven by simulation clock
    const bobY =
      Math.sin(simTime * Math.PI * 2 * CAMERA.suspensionFreqHz) * CAMERA.suspensionAmpY +
      Math.sin(simTime * Math.PI * 2 * 6.3) * (CAMERA.suspensionAmpY * 0.35);

    camera.position.set(carX + CAMERA.pos[0], CAMERA.pos[1] + bobY, CAMERA.pos[2]);
    camera.lookAt(carX + CAMERA.lookAt[0], CAMERA.lookAt[1] + bobY * 0.5, CAMERA.lookAt[2]);
    camera.updateMatrixWorld();

    // Keep car interior locked to camera pose
    carInterior.position.copy(camera.position);
    carInterior.quaternion.copy(camera.quaternion);

    // Update scrolling 3D micro-voxel world chunks
    sky.update(carX);
    highway.update(carX);
    powerlines.update(carX);
    suburbs.update(carX);
    foliage.update(carX);
    traffic.update(simTime, carX);

    // Update stickman pose
    currentPose = sampleAutopilotPose(autopilot ? simTime : 0);
    stickman.update(simTime, currentPose);

    // Keep overlay sun tracking carX
    overlaySun.position.set(carX + 20, 24, 18);
    overlaySun.target.position.set(carX, 2, -12);
    overlaySun.target.updateMatrixWorld();

    // Update minimal telemetry pill
    if (hudTrack) hudTrack.textContent = currentPose.track.toUpperCase();
    if (hudTime) hudTime.textContent = `${simTime.toFixed(2)}s`;

    // Render with depth-aware horizontal motion blur
    renderer.info.reset();
    motionBlur.render(renderer, worldScene, overlayScene, camera, 0.115, traffic.scene);
    lastDrawCalls = renderer.info.render.calls;
    lastTriangles = renderer.info.render.triangles;

    return {
      section: SECTION_ID,
      t: simTime,
      carX,
      speedMps: CAR_SPEED_MPS,
      autopilot,
      backend,
      voxelMetrics: getMetrics(),
      pose: currentPose
    };
  };

  // Resize handler
  const onResize = () => {
    const w = Math.max(1, stageEl.clientWidth || 540);
    const h = Math.max(1, stageEl.clientHeight || 634);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    const pr = renderer.getPixelRatio();
    motionBlur.resize(Math.floor(w * pr), Math.floor(h * pr));
    updateAndRender(simTime);
  };
  window.addEventListener("resize", onResize);

  const handle: GameHandle = {
    advanceTo(t: number) {
      return updateAndRender(t);
    },
    step(n = 1, dt = 1 / 60) {
      let state = updateAndRender(simTime);
      for (let i = 0; i < n; i++) {
        state = updateAndRender(simTime + dt);
      }
      return state;
    },
    getState() {
      return {
        section: SECTION_ID,
        t: simTime,
        carX: simTime * CAR_SPEED_MPS,
        speedMps: CAR_SPEED_MPS,
        autopilot,
        backend,
        voxelMetrics: getMetrics(),
        pose: currentPose
      };
    },
    setAutopilot(enabled: boolean) {
      autopilot = enabled;
    }
  };

  // Initial render at t=0
  updateAndRender(0);

  // Expose deterministic handle
  window.__game = handle;
  window.G = {
    step: (n = 1, dt = 1 / 60) => handle.step(n, dt),
    upd: (dt = 1 / 60) => handle.step(1, dt),
    state: () => handle.getState()
  };

  // Live RAF loop only when NOT in deterministic capture mode
  if (!captureMode) {
    let lastNow = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;
      updateAndRender(simTime + dt);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  return handle;
}
