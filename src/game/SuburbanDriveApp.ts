import * as THREE from "three";
import { CAMERA, CAR_SPEED_MPS, SECTION_ID } from "../layout/suburbanLayout";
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
import type { ComboHudSnapshot, StickmanPose } from "./comboEngine";
import { ambientHud, createAmbientDirector, type AmbientSurface } from "./ambientParkour";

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
  ambient: boolean;
  surface: AmbientSurface;
  backend: string;
  voxelMetrics: VoxelSceneMetrics;
  pose: StickmanPose;
  combo: ComboHudSnapshot;
  roofs: VehicleRoofBounds[];
  events: readonly string[];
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
  const startT = Math.max(0, Number(params.get("t") ?? "0") || 0);

  const stageEl = canvas.parentElement!;
  const initialW = Math.max(1, stageEl.clientWidth || 540);
  const initialH = Math.max(1, stageEl.clientHeight || 960);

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

  const worldScene = new THREE.Scene();

  const overlayScene = new THREE.Scene();
  const overlayHemi = new THREE.HemisphereLight(0x8ec5ff, 0x7c7a70, 1.15);
  overlayScene.add(overlayHemi);
  const overlaySun = new THREE.DirectionalLight(0xfff2d8, 2.35);
  overlaySun.position.set(18, 22, 16);
  overlayScene.add(overlaySun);

  const camera = new THREE.PerspectiveCamera(CAMERA.fov, initialW / initialH, CAMERA.near, CAMERA.far);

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

  const director = createAmbientDirector();

  const motionBlur = createDepthMotionBlurPass(
    Math.floor(initialW * renderer.getPixelRatio()),
    Math.floor(initialH * renderer.getPixelRatio())
  );

  let simTime = 0;
  let currentPose: StickmanPose = director.getPose();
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

  const roofsAt = (t: number): readonly VehicleRoofBounds[] => {
    traffic.update(t, t * CAR_SPEED_MPS);
    return traffic.getVehicleRoofs();
  };

  /** Simulate world + autonomous stickman at time t, then render. */
  const simulate = (t: number) => {
    simTime = Math.max(0, t);
    const carX = simTime * CAR_SPEED_MPS;

    sky.update(carX);
    highway.update(carX);
    powerlines.update(carX, simTime);
    suburbs.update(carX, simTime);
    landmarks.update(carX, simTime);
    foliage.update(carX);

    currentPose = director.advanceTo(simTime, roofsAt, (id, strength) => traffic.triggerVehicleBounce(id, strength));
    // Make sure traffic (and suspension dips) reflect exactly simTime
    traffic.update(simTime, carX);
    return carX;
  };

  const renderFrame = (carX: number) => {
    // Gentle cabin life: slow suspension bob + faint lateral sway, never dizzying
    const bobY =
      Math.sin(simTime * Math.PI * 2 * CAMERA.suspensionFreqHz) * CAMERA.suspensionAmpY +
      Math.sin(simTime * Math.PI * 2 * 6.3) * (CAMERA.suspensionAmpY * 0.35);
    const swayX = Math.sin(simTime * Math.PI * 2 * 0.23) * 0.05 + Math.sin(simTime * Math.PI * 2 * 0.61) * 0.02;
    const swayY = Math.sin(simTime * Math.PI * 2 * 0.17 + 1.3) * 0.025;

    camera.position.set(carX + CAMERA.pos[0] + swayX, CAMERA.pos[1] + bobY + swayY, CAMERA.pos[2]);
    camera.lookAt(carX + CAMERA.lookAt[0] + swayX * 0.4, CAMERA.lookAt[1] + bobY * 0.5, CAMERA.lookAt[2]);
    camera.rotateZ(Math.sin(simTime * Math.PI * 2 * 0.19) * 0.0025);
    camera.updateMatrixWorld();

    carInterior.position.copy(camera.position);
    carInterior.quaternion.copy(camera.quaternion);

    stickman.update(simTime, currentPose);
    trickVfx.update(1 / 60, simTime, currentPose);

    overlaySun.position.set(carX + 20, 24, 18);
    overlaySun.target.position.set(carX, 2, -12);
    overlaySun.target.updateMatrixWorld();

    renderer.info.reset();
    motionBlur.render(renderer, worldScene, overlayScene, camera, 0.115, traffic.scene);
    lastDrawCalls = renderer.info.render.calls;
    lastTriangles = renderer.info.render.triangles;
  };

  const snapshot = (): GameDebugState => ({
    section: SECTION_ID,
    t: simTime,
    carX: simTime * CAR_SPEED_MPS,
    speedMps: CAR_SPEED_MPS,
    autopilot: true,
    ambient: true,
    surface: director.getSurface(),
    backend,
    voxelMetrics: getMetrics(),
    pose: currentPose,
    combo: ambientHud(currentPose, director.getSurface()),
    roofs: traffic.getVehicleRoofs(),
    events: director.getEvents()
  });

  const updateAndRender = (t: number, doRender = true): GameDebugState => {
    const carX = simulate(t);
    if (doRender) renderFrame(carX);
    return snapshot();
  };

  const applySize = () => {
    const w = Math.max(1, stageEl.clientWidth || 540);
    const h = Math.max(1, stageEl.clientHeight || 960);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    const pr = renderer.getPixelRatio();
    motionBlur.resize(Math.floor(w * pr), Math.floor(h * pr));
    carInterior.setAspect(camera.aspect, camera.fov);
  };

  const onResize = () => {
    applySize();
    updateAndRender(simTime);
  };
  window.addEventListener("resize", onResize);
  applySize();

  const handle: GameHandle = {
    advanceTo(t: number) {
      return updateAndRender(t);
    },
    step(n = 1, dt = 1 / 60) {
      const steps = Math.max(1, Math.floor(n));
      let state = updateAndRender(simTime + dt, steps === 1);
      for (let i = 1; i < steps; i++) {
        state = updateAndRender(simTime + dt, i === steps - 1);
      }
      return state;
    },
    getState() {
      return snapshot();
    },
    setAutopilot() {
      /* Ambient simulator is always autonomous. */
    },
    restartRun() {
      director.reset();
      simTime = 0;
      return updateAndRender(0);
    }
  };

  window.__game = handle;
  window.G = {
    step: (n = 1, dt = 1 / 60) => handle.step(n, dt),
    upd: (dt = 1 / 60) => handle.step(1, dt),
    state: () => handle.getState()
  };

  updateAndRender(startT);

  if (!captureMode) {
    let lastPerf = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastPerf) / 1000, 0.05);
      lastPerf = now;
      updateAndRender(simTime + dt);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  return handle;
}
