/**
 * Single source of truth for Section 01: Suburban Drive (01-suburban-drive).
 * Read by world builders, camera setup, autopilot controller, and capture tooling.
 * Units: metres (m) and seconds (s). Right-handed Y-up; car moves along +X,
 * looking out the side window toward -Z.
 */

export type TrackId = "guardrail" | "powerline" | "rooftop";

export interface TrackSpec {
  readonly id: TrackId;
  readonly label: string;
  readonly z: number; // Distance from car camera plane (negative Z = outside window)
  readonly surfaceY: number; // Nominal runnable height in metres above road datum (Y=0)
  readonly width: number; // Nominal collision/surface width
}

export interface AutopilotBeat {
  readonly tStart: number;
  readonly tEnd: number;
  readonly fromTrack: TrackId;
  readonly toTrack: TrackId;
  readonly action: "run" | "vault" | "dive" | "skim" | "launch";
  readonly arcHeight: number;
  readonly xOffsetStart: number;
  readonly xOffsetEnd: number;
}

export const SECTION_ID = "01-suburban-drive" as const;
export const SECTION_SEED = 19930407;

/** Real-world physical scale */
export const CAR_SPEED_MPS = 28.0; // 100.8 km/h
export const STICKMAN_HEIGHT_M = 1.75;
export const ROAD_DATUM_Y = 0.0;

/** 9:16 portrait viewport split: top 66% 3D car window, bottom 34% dark car interior console */
export const VIEWPORT = {
  width: 540,
  height: 960,
  windowRatio: 0.66,
  consoleRatio: 0.34
} as const;

/**
 * Rear-seat side-window camera framing (metres & degrees).
 * Wide 64° vertical FOV shows asphalt road + near concrete barrier at bottom,
 * sunlit rooftops & blue-hazed mountains in mid-band, and sweeping powerlines
 * + tall steel lattice towers against rich cerulean sky above.
 */
export const CAMERA = {
  pos: [0.0, 1.58, 0.0] as readonly [number, number, number],
  lookAt: [0.0, 3.65, -24.0] as readonly [number, number, number],
  fov: 64,
  near: 0.2,
  far: 550,
  suspensionAmpY: 0.011,
  suspensionFreqHz: 2.8
} as const;

/** Three traversable 3D depth planes */
export const TRACKS: Record<TrackId, TrackSpec> = {
  guardrail: {
    id: "guardrail",
    label: "GUARDRAIL",
    z: -4.2,
    surfaceY: 1.05,
    width: 0.42
  },
  powerline: {
    id: "powerline",
    label: "POWERLINE",
    z: -12.0,
    surfaceY: 5.2,
    width: 0.14
  },
  rooftop: {
    id: "rooftop",
    label: "ROOFTOP",
    z: -28.0,
    surfaceY: 4.9,
    width: 5.6
  }
} as const;

/** World rhythm & modular spacing (metres along X) */
export const WORLD_RHYTHM = {
  visibleHalfSpanX: 190,
  barrierSegmentM: 8.0,
  delineatorSpacingM: 12.0,
  utilityPoleSpacingM: 32.0,
  utilityPoleHeightM: 7.5,
  powerlineSagM: 0.58,
  /** Hero steel lattice transmission towers behind utility poles */
  latticeTowerZ: -18.5,
  latticeTowerSpacingM: 72.0,
  latticeTowerHeightM: 18.0,
  /** Suburban rooftop block rhythm along Track 3 */
  houseBlockSpacingM: 16.0,
  /** Distant mountain ridge */
  mountainZ: -255.0,
  mountainLengthX: 960.0
} as const;

/** Exact catenary curve height on Track 2 at world X */
export function getPowerlineY(worldX: number, wireOffsetY = 0): number {
  const span = WORLD_RHYTHM.utilityPoleSpacingM;
  const local = ((worldX % span) + span) % span;
  const u = local / span;
  const sag = 4.0 * u * (1.0 - u) * WORLD_RHYTHM.powerlineSagM;
  return TRACKS.powerline.surfaceY - sag + wireOffsetY;
}

/** Deterministic autopilot showcase choreography (0.0s .. 4.5s) */
export const AUTOPILOT_BEATS: readonly AutopilotBeat[] = [
  {
    tStart: 0.0,
    tEnd: 0.55,
    fromTrack: "powerline",
    toTrack: "powerline",
    action: "run",
    arcHeight: 0.0,
    xOffsetStart: -1.1,
    xOffsetEnd: -0.4
  },
  {
    tStart: 0.55,
    tEnd: 1.15,
    fromTrack: "powerline",
    toTrack: "rooftop",
    action: "vault",
    arcHeight: 1.5,
    xOffsetStart: -0.4,
    xOffsetEnd: 0.6
  },
  {
    tStart: 1.15,
    tEnd: 2.05,
    fromTrack: "rooftop",
    toTrack: "rooftop",
    action: "run",
    arcHeight: 0.0,
    xOffsetStart: 0.6,
    xOffsetEnd: 0.2
  },
  {
    tStart: 2.05,
    tEnd: 2.65,
    fromTrack: "rooftop",
    toTrack: "guardrail",
    action: "dive",
    arcHeight: 0.9,
    xOffsetStart: 0.2,
    xOffsetEnd: -0.45
  },
  {
    tStart: 2.65,
    tEnd: 3.55,
    fromTrack: "guardrail",
    toTrack: "guardrail",
    action: "skim",
    arcHeight: 0.0,
    xOffsetStart: -0.45,
    xOffsetEnd: -0.05
  },
  {
    tStart: 3.55,
    tEnd: 4.5,
    fromTrack: "guardrail",
    toTrack: "powerline",
    action: "launch",
    arcHeight: 1.35,
    xOffsetStart: -0.05,
    xOffsetEnd: -0.8
  }
] as const;

export interface AutopilotPose {
  readonly worldX: number;
  readonly xOffset: number;
  readonly y: number;
  readonly z: number;
  readonly track: TrackId;
  readonly action: AutopilotBeat["action"];
  readonly airborne: boolean;
  readonly phase: number;
}

export function sampleAutopilotPose(t: number): AutopilotPose {
  const clampedT = Math.max(0, t);
  const loopDuration = AUTOPILOT_BEATS[AUTOPILOT_BEATS.length - 1].tEnd;
  const beatT = clampedT % loopDuration;
  const carX = clampedT * CAR_SPEED_MPS;

  let beat = AUTOPILOT_BEATS[AUTOPILOT_BEATS.length - 1];
  for (const b of AUTOPILOT_BEATS) {
    if (beatT >= b.tStart && beatT <= b.tEnd) {
      beat = b;
      break;
    }
  }

  const dur = Math.max(0.001, beat.tEnd - beat.tStart);
  const u = Math.min(1, Math.max(0, (beatT - beat.tStart) / dur));
  const s = u * u * (3 - 2 * u);

  const from = TRACKS[beat.fromTrack];
  const to = TRACKS[beat.toTrack];

  const xOffset = beat.xOffsetStart + (beat.xOffsetEnd - beat.xOffsetStart) * s;
  const worldX = carX + xOffset;
  const z = from.z + (to.z - from.z) * s;

  const yFrom = beat.fromTrack === "powerline" ? getPowerlineY(worldX) : from.surfaceY;
  const yTo = beat.toTrack === "powerline" ? getPowerlineY(worldX) : to.surfaceY;

  const parabolicArc = 4.0 * u * (1.0 - u) * beat.arcHeight;
  const y = yFrom + (yTo - yFrom) * s + parabolicArc;

  const airborne = beat.action === "vault" || beat.action === "dive" || beat.action === "launch";
  const track: TrackId = u < 0.5 ? beat.fromTrack : beat.toTrack;

  return {
    worldX,
    xOffset,
    y,
    z,
    track,
    action: beat.action,
    airborne,
    phase: u
  };
}

/** Deterministic PRNG (Mulberry32) */
export function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
