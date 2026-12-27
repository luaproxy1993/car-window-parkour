import * as THREE from "three";
import {
  CAMERA,
  CAR_SPEED_MPS,
  SECTION_ID,
  sampleAutopilotPose
} from "../layout/suburbanLayout";
import { buildSky } from "../world/buildSky";
import { buildHighway, type HighwayAssetSummary } from "../world/buildHighway";
import { buildPowerlines, type PowerlineAssetSummary } from "../world/buildPowerlines";
import { buildSuburbs, type SuburbAssetSummary } from "../world/buildSuburbs";
import { buildLandmarks, type LandmarkAssetSummary } from "../world/buildLandmarks";
import { buildFoliage, type FoliageAssetSummary } from "../world/buildFoliage";
import {
  buildTraffic,
  type TrafficAssetSummary,
  type VehicleKind,
  type VehicleRoofBounds
} from "../world/buildTraffic";
import { buildCarInterior } from "../world/buildCarInterior";
import { buildStickman } from "../world/buildStickman";
import { buildTrickVfx } from "../world/buildTrickVfx";
import { createDepthMotionBlurPass } from "../render/motionBlurPass";
import {
  createComboEngine,
  type ComboHudSnapshot,
  type StickmanPose
} from "./comboEngine";
import { mountControlDeck } from "../ui/ControlDeck";

export interface VoxelSceneMetrics {
  readonly highway: HighwayAssetSummary;
  readonly powerlines: PowerlineAssetSummary;
  readonly suburbs: SuburbAssetSummary;
  readonly landmarks: LandmarkAssetSummary;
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
  pose: StickmanPose;
  combo: ComboHudSnapshot;
  roofs: VehicleRoofBounds[];
}

export interface GameHandle {
  advanceTo(t: number): GameDebugState;
  step(n?: number, dt?: number): GameDebugState;
  getState(): GameDebugState;
  setAutopilot(enabled: boolean): void;
  restartRun(): GameDebugState;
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
  // Playable by default when opened normally; ?autopilot=1 stays 100% deterministic for ./dev gate & capture
  let autopilot = params.get("autopilot") === "1";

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

  // Crisp overlay scene (stickman + 3D trick VFX + car interior window frame, rendered sharp on top)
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
  const landmarks = buildLandmarks(worldScene);
  const foliage = buildFoliage(worldScene);
  const traffic = buildTraffic();
  const stickman = buildStickman(overlayScene);
  const trickVfx = buildTrickVfx(overlayScene);
  const carInterior = buildCarInterior(overlayScene, camera);

  // THPS Combo Engine + Tactile Control Deck
  const comboEngine = createComboEngine();
  let restartFn: () => GameDebugState = () => updateAndRender(0, 1 / 60);
  const controlDeck = mountControlDeck({
    engine: comboEngine,
    isAutopilot: () => autopilot,
    setAutopilot: (enabled: boolean) => {
      autopilot = enabled;
      controlDeck.updateHud(comboEngine.getHud(), autopilot);
    },
    onRetry: () => {
      restartFn();
    }
  });

  // Depth-aware horizontal motion blur + depth-occluded crisp traffic composite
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
  let currentPose: StickmanPose = comboEngine.fromAutopilot(sampleAutopilotPose(0), null);
  let lastDrawCalls = 0;
  let lastTriangles = 0;

  const getMetrics = (): VoxelSceneMetrics => ({
    highway: highway.stats,
    powerlines: powerlines.stats,
    suburbs: suburbs.stats,
    landmarks: landmarks.stats,
    foliage: foliage.stats,
    traffic: traffic.stats,
    drawCalls: lastDrawCalls,
    trianglesRendered: lastTriangles
  });

  const updateAndRender = (t: number, dt = 1 / 60, doRender = true): GameDebugState => {
    simTime = Math.max(0, t);
    const carX = simTime * CAR_SPEED_MPS;

    // Subtle car suspension vertical micro-bob driven by simulation clock
    const bobY =
      Math.sin(simTime * Math.PI * 2 * CAMERA.suspensionFreqHz) * CAMERA.suspensionAmpY +
      Math.sin(simTime * Math.PI * 2 * 6.3) * (CAMERA.suspensionAmpY * 0.35);

    // Update scrolling 3D micro-voxel world chunks & dense traffic
    sky.update(carX);
    highway.update(carX);
    powerlines.update(carX, simTime);
    suburbs.update(carX, simTime);
    landmarks.update(carX, simTime);
    foliage.update(carX);
    traffic.update(simTime, carX);

    const nearbyVehicle = traffic.getNearbyTallVehicle(carX);
    const roofs = traffic.getVehicleRoofs();

    // Update stickman pose (PLAY combo engine or deterministic autopilot)
    currentPose = autopilot
      ? comboEngine.fromAutopilot(sampleAutopilotPose(simTime), nearbyVehicle, roofs)
      : comboEngine.step(dt, simTime, carX, nearbyVehicle, roofs);

    for (const b of comboEngine.consumeVehicleBounces()) {
      traffic.triggerVehicleBounce(b.id, b.strength);
    }

    // Apply subtle FOV kick on Special trigger
    const targetFov = CAMERA.fov + comboEngine.getFovKick();
    if (Math.abs(camera.fov - targetFov) > 0.01) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }

    camera.position.set(carX + CAMERA.pos[0], CAMERA.pos[1] + bobY, CAMERA.pos[2]);
    camera.lookAt(carX + CAMERA.lookAt[0], CAMERA.lookAt[1] + bobY * 0.5, CAMERA.lookAt[2]);
    camera.updateMatrixWorld();

    // Keep car interior locked to camera pose
    carInterior.position.copy(camera.position);
    carInterior.quaternion.copy(camera.quaternion);

    stickman.update(simTime, currentPose);
    trickVfx.update(dt, simTime, currentPose);

    // Keep overlay sun tracking carX
    overlaySun.position.set(carX + 20, 24, 18);
    overlaySun.target.position.set(carX, 2, -12);
    overlaySun.target.updateMatrixWorld();

    // Update HUD & THPS Arcade Console Deck
    const hud = comboEngine.getHud();
    if (hudTrack) hudTrack.textContent = autopilot ? currentPose.track.toUpperCase() : hud.trackLabel;
    if (hudTime) hudTime.textContent = `${simTime.toFixed(2)}s`;
    controlDeck.updateHud(hud, autopilot);

    if (doRender) {
      // Render with depth-aware horizontal motion blur + depth-occluded crisp traffic
      renderer.info.reset();
      motionBlur.render(renderer, worldScene, overlayScene, camera, 0.115, traffic.scene);
      lastDrawCalls = renderer.info.render.calls;
      lastTriangles = renderer.info.render.triangles;
    }

    return {
      section: SECTION_ID,
      t: simTime,
      carX,
      speedMps: CAR_SPEED_MPS,
      autopilot,
      backend,
      voxelMetrics: getMetrics(),
      pose: currentPose,
      combo: hud,
      roofs: traffic.getVehicleRoofs()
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
    updateAndRender(simTime, 1 / 60);
  };
  window.addEventListener("resize", onResize);

  const handle: GameHandle = {
    advanceTo(t: number) {
      return updateAndRender(t, 1 / 60);
    },
    step(n = 1, dt = 1 / 60) {
      const steps = Math.max(1, Math.floor(n));
      let state = updateAndRender(simTime + dt, dt, steps === 1);
      for (let i = 1; i < steps; i++) {
        state = updateAndRender(simTime + dt, dt, i === steps - 1);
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
        pose: currentPose,
        combo: comboEngine.getHud(),
        roofs: traffic.getVehicleRoofs()
      };
    },
    setAutopilot(enabled: boolean) {
      autopilot = enabled;
      controlDeck.updateHud(comboEngine.getHud(), autopilot);
    },
    restartRun() {
      comboEngine.reset();
      simTime = 0;
      return updateAndRender(0, 1 / 60);
    }
  };
  restartFn = () => handle.restartRun();

  window.__game = handle;
  window.G = {
    step: (n = 1, dt = 1 / 60) => handle.step(n, dt),
    upd: (dt = 1 / 60) => handle.step(1, dt),
    state: () => handle.getState()
  };

  // Initial render at t = 0
  updateAndRender(0, 1 / 60);

  // Live animation loop when not in deterministic capture mode
  if (!captureMode) {
    let lastPerf = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastPerf) / 1000, 0.05);
      lastPerf = now;
      updateAndRender(simTime + dt, dt);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  return handle;
}
