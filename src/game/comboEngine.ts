import {
  CAR_SPEED_MPS,
  TRACKS,
  getPowerlineY,
  type AutopilotPose,
  type TrackId
} from "../layout/suburbanLayout";
import {
  getTrackGapWarning,
  getZoneAt,
  hasPowerlineAt,
  hasRooftopAt,
  hasTrackSurfaceAt,
  type ZoneId
} from "../layout/routeZones";
import type { TallVehicleHit } from "../world/buildTraffic";

export type InputDir = "neutral" | "up" | "down" | "left" | "right";
export type ActionButton = "jump" | "grind" | "flip" | "style";

export type TrickAnim =
  | "run"
  | "vault"
  | "dive"
  | "skim"
  | "launch"
  | "grind_wire"
  | "grind_rail"
  | "grind_vehicle"
  | "flip_kick"
  | "flip_back"
  | "flip_front"
  | "flip_corkscrew"
  | "superman"
  | "manual"
  | "grab"
  | "special"
  | "tuck_roll"
  | "wipeout";

export type SparkKind = "none" | "electric" | "fire" | "gold";
export type TrackPillState = "active" | "warning" | "gap";

export interface StickmanPose extends AutopilotPose {
  readonly trickAnim: TrickAnim;
  readonly trickPhase: number;
  readonly spinPitch: number;
  readonly spinRoll: number;
  readonly spinYaw: number;
  readonly sparkKind: SparkKind;
  readonly auraIntensity: number;
  readonly auraColor: number;
  readonly burstCount: number;
  readonly burstColor: number;
  readonly onVehicleRoof: boolean;
}

export interface ComboHudSnapshot {
  readonly activeTricks: readonly string[];
  readonly basePoints: number;
  readonly multiplier: number;
  readonly currentTotal: number;
  readonly score: number;
  readonly bestCombo: number;
  readonly specialMeter: number; // 0 .. 100
  readonly specialReady: boolean;
  readonly specialActive: boolean;
  readonly graceRatio: number; // 0 .. 1
  readonly manualActive: boolean;
  readonly manualRatio: number; // 0 .. 1
  readonly bankedBanner: { text: string; points: number; alpha: number } | null;
  readonly nearbyVehicleLabel: string | null;
  readonly trackLabel: string;
  // Stage 4: Multi-Zone Route, Track-Gap Warnings & Wipeout
  readonly zoneId: ZoneId;
  readonly zoneLabel: string;
  readonly zoneColor: string;
  readonly distanceM: number;
  readonly trackStatus: {
    readonly powerline: TrackPillState;
    readonly rooftop: TrackPillState;
    readonly guardrail: TrackPillState;
  };
  readonly hazardBanner: { text: string; metersLeft: number; urgent: boolean } | null;
  readonly wipedOut: boolean;
  readonly wipeoutReason: string | null;
  readonly wipeoutFlashAlpha: number;
  readonly comboLostOnWipeout: boolean;
}

export interface ComboEngine {
  pressButton(btn: ActionButton): void;
  releaseButton(btn: ActionButton): void;
  setDirection(dir: InputDir): void;
  tapDirection(dir: Exclude<InputDir, "neutral">): void;
  step(dt: number, simTime: number, carX: number, nearbyVehicle: TallVehicleHit | null): StickmanPose;
  fromAutopilot(pose: AutopilotPose, nearbyVehicle: TallVehicleHit | null): StickmanPose;
  getHud(): ComboHudSnapshot;
  getFovKick(): number;
  isWipedOut(): boolean;
  reset(): void;
}

const TRACK_ORDER: readonly TrackId[] = ["guardrail", "powerline", "rooftop"];
const GRAVITY = -26.5;
const INPUT_BUFFER_S = 0.25;
const COMBO_GRACE_S = 1.4;
const MANUAL_WINDOW_S = 1.8;
const REVERT_WINDOW_S = 0.25;
const COYOTE_WINDOW_S = 0.28; // Fair 280ms coyote window off the end of a wire or roof!
const HAZARD_BANNER_DIST_M = 58.0;

export function createComboEngine(): ComboEngine {
  let track: TrackId = "powerline";
  let z = TRACKS.powerline.z;
  let targetZ = TRACKS.powerline.z;
  let y = TRACKS.powerline.surfaceY;
  let vy = 0;
  let xOffset = -0.35;
  let targetXOffset = -0.35;

  let grounded = true;
  let airJumpUsed = false;
  let grinding = false;
  let grindKind: "wire" | "rail" | "roof" | "vehicle" = "wire";
  let grindStyleIdx = 0;
  let grindPointAccum = 0;
  let vehicleLockTimer = 0;
  let lockedVehicle: TallVehicleHit | null = null;

  let manualTimer = 0;
  let justLandedTimer = 0;
  let graceTimer = 0;
  let tuckRollTimer = 0;
  let coyoteTimer = COYOTE_WINDOW_S;

  let trickAnim: TrickAnim = "run";
  let trickTimer = 0;
  let trickDuration = 0.45;
  let activeSpecialTimer = 0;
  let hitStopTimer = 0;
  let fovKick = 0;

  let spinPitch = 0;
  let spinRoll = 0;
  let spinYaw = 0;

  let burstCount = 0;
  let burstColor = 0xffd15c;

  // Wipeout & route telemetry state
  let wipedOut = false;
  let wipeoutTimer = 0;
  let wipeoutReason: string | null = null;
  let wipeoutFlashAlpha = 0;
  let comboLostOnWipeout = false;
  let lastWorldX = 0;
  let frozenDistanceM = 0;

  // Input state & 250ms buffers
  let heldDir: InputDir = "neutral";
  let lastTappedDir: InputDir = "neutral";
  let lastTappedDirTimer = 0;
  const heldButtons = new Set<ActionButton>();
  const buffers: Record<ActionButton, number> = {
    jump: 0,
    grind: 0,
    flip: 0,
    style: 0
  };

  // Combo & score state
  let activeTricks: string[] = [];
  let basePoints = 0;
  let multiplier = 0;
  let score = 0;
  let bestCombo = 0;
  let specialMeter = 0;
  let grabPointsAccum = 0;
  let bankedBanner: { text: string; points: number; timer: number } | null = null;
  let nearbyVehicleLabel: string | null = null;

  const getDir = (): InputDir => {
    if (heldDir !== "neutral") return heldDir;
    if (lastTappedDirTimer > 0) return lastTappedDir;
    return "neutral";
  };

  const getSurfaceY = (tr: TrackId, worldX: number): number => {
    if (tr === "powerline") return getPowerlineY(worldX);
    if (tr === "rooftop") return TRACKS.rooftop.surfaceY + 0.12 * Math.sin(worldX * 0.22);
    return TRACKS.guardrail.surfaceY;
  };

  const addTrick = (name: string, pts: number, multDelta = 1, specialGain = 14, burstHex = 0x7ef3ff) => {
    activeTricks.push(name);
    if (activeTricks.length > 6) activeTricks.shift();
    basePoints += pts;
    multiplier = Math.max(1, multiplier + multDelta);
    graceTimer = COMBO_GRACE_S;
    specialMeter = Math.min(100, specialMeter + specialGain);
    burstCount++;
    burstColor = burstHex;
  };

  const bankCombo = () => {
    if (multiplier <= 0 || basePoints <= 0) {
      activeTricks = [];
      basePoints = 0;
      multiplier = 0;
      return;
    }
    const total = Math.round(basePoints * multiplier);
    score += total;
    if (total > bestCombo) bestCombo = total;
    bankedBanner = {
      text: multiplier >= 4 ? "SICK COMBO BANKED!" : "COMBO BANKED!",
      points: total,
      timer: 1.55
    };
    activeTricks = [];
    basePoints = 0;
    multiplier = 0;
    graceTimer = 0;
  };

  const triggerWipeout = (reasonTrack: TrackId, carX: number) => {
    if (wipedOut) return;
    wipedOut = true;
    wipeoutTimer = 0;
    wipeoutFlashAlpha = 1.0;
    frozenDistanceM = Math.max(0, Math.floor(carX));
    wipeoutReason =
      reasonTrack === "powerline" ? "WIRE ENDED — FELL OFF!" : "ROOF GAP — FELL OFF!";
    comboLostOnWipeout = multiplier > 0 && basePoints > 0;

    // Shatter unbanked combo!
    activeTricks = [];
    basePoints = 0;
    multiplier = 0;
    graceTimer = 0;
    manualTimer = 0;
    bankedBanner = null;

    // Dramatic fall & camera jolt
    grounded = false;
    grinding = false;
    lockedVehicle = null;
    vehicleLockTimer = 0;
    vy = Math.min(vy, -3.5);
    fovKick = -2.8;
    trickAnim = "wipeout";
    trickTimer = 0;
    trickDuration = 1.2;
    burstCount++;
    burstColor = 0xff4433;
  };

  const shiftTrack = (delta: 1 | -1) => {
    if (wipedOut) return;
    const idx = TRACK_ORDER.indexOf(track);
    const nextIdx = Math.max(0, Math.min(TRACK_ORDER.length - 1, idx + delta));
    if (nextIdx !== idx) {
      track = TRACK_ORDER[nextIdx];
      targetZ = TRACKS[track].z;
      lockedVehicle = null;
      vehicleLockTimer = 0;
      coyoteTimer = COYOTE_WINDOW_S;
      if (grounded) {
        grounded = false;
        grinding = false;
        manualTimer = 0;
        vy = Math.max(vy, 7.6);
        trickAnim = "vault";
        trickTimer = 0;
        trickDuration = 0.42;
      }
    }
  };

  const triggerJump = (worldX: number, nearbyVehicle: TallVehicleHit | null) => {
    buffers.jump = 0;
    if (wipedOut) return;
    const wasRevert = justLandedTimer > 0 && multiplier > 0;

    // Bonus tall-vehicle roof vault if near a truck or coach bus!
    if (nearbyVehicle && (grounded || grinding || y <= nearbyVehicle.roofY + 2.4)) {
      const isBus = nearbyVehicle.kind === "coachBus";
      grounded = false;
      grinding = false;
      manualTimer = 0;
      lockedVehicle = null;
      vehicleLockTimer = 0;
      airJumpUsed = false;
      y = Math.max(y, nearbyVehicle.roofY + 0.15);
      targetZ = nearbyVehicle.z;
      vy = 12.6;
      trickAnim = "launch";
      trickTimer = 0;
      trickDuration = 0.55;
      addTrick(isBus ? "BUS ROOF VAULT" : "TRUCK ROOF VAULT", isBus ? 800 : 600, 1, 20, 0xffaa3b);
      return;
    }

    if (grounded || grinding || manualTimer > 0) {
      grounded = false;
      grinding = false;
      manualTimer = 0;
      lockedVehicle = null;
      vehicleLockTimer = 0;
      airJumpUsed = false;
      vy = wasRevert ? 12.0 : 11.2;
      trickAnim = wasRevert ? "launch" : "vault";
      trickTimer = 0;
      trickDuration = 0.48;
      if (wasRevert) {
        addTrick("REVERT HOP", 250, 1, 12, 0x6ef7b2);
      } else {
        addTrick("OLLIE VAULT", 150, 1, 8, 0x9ce8ff);
      }
      justLandedTimer = 0;
      return;
    }

    // Mid-air double vault boost (once per airtime)
    if (!airJumpUsed) {
      airJumpUsed = true;
      vy = Math.max(vy + 4.5, 9.2);
      trickAnim = "launch";
      trickTimer = 0;
      trickDuration = 0.42;
      addTrick("DOUBLE VAULT", 200, 1, 10, 0x7ef3ff);
    }
    void worldX;
  };

  const triggerGrind = (worldX: number, nearbyVehicle: TallVehicleHit | null) => {
    buffers.grind = 0;
    if (wipedOut) return;

    // 1. Priority generous magnet snap onto passing Box Truck or Coach Bus roof!
    if (nearbyVehicle) {
      const isBus = nearbyVehicle.kind === "coachBus";
      lockedVehicle = nearbyVehicle;
      vehicleLockTimer = 1.05;
      targetZ = nearbyVehicle.z;
      y = nearbyVehicle.roofY;
      vy = 0;
      grounded = true;
      grinding = true;
      grindKind = "vehicle";
      manualTimer = 0;
      airJumpUsed = false;
      coyoteTimer = COYOTE_WINDOW_S;
      trickAnim = "grind_vehicle";
      trickTimer = 0;
      trickDuration = 0.9;
      addTrick(isBus ? "BUS SURF" : "TRUCK ROOF GRIND", isBus ? 800 : 600, 1, 22, 0xff9a2e);
      return;
    }

    // 2. Magnetic snap ONLY onto valid active tracks at worldX (never snap onto an empty wire/roof gap!)
    let bestTrack: TrackId = "guardrail";
    let bestScore = Infinity;
    for (const tr of TRACK_ORDER) {
      if (!hasTrackSurfaceAt(worldX, tr)) continue;
      const sy = getSurfaceY(tr, worldX);
      const dz = Math.abs(TRACKS[tr].z - z);
      const dy = Math.abs(sy - y);
      const scoreDist = dz * 0.45 + dy * 1.1;
      if (scoreDist < bestScore) {
        bestScore = scoreDist;
        bestTrack = tr;
      }
    }

    track = bestTrack;
    targetZ = TRACKS[track].z;
    y = getSurfaceY(track, worldX);
    vy = 0;
    grounded = true;
    grinding = true;
    manualTimer = 0;
    airJumpUsed = false;
    lockedVehicle = null;
    vehicleLockTimer = 0;
    coyoteTimer = COYOTE_WINDOW_S;

    if (track === "powerline") {
      grindKind = "wire";
      trickAnim = "grind_wire";
      addTrick("WIRE SURF", 350, 1, 15, 0x6ef3ff);
    } else if (track === "guardrail") {
      grindKind = "rail";
      trickAnim = "grind_rail";
      addTrick("50-50 RAIL", 300, 1, 14, 0xffae3d);
    } else {
      grindKind = "roof";
      trickAnim = "grind_rail";
      addTrick("ROOF RIDGE GRIND", 300, 1, 14, 0xffc857);
    }
    trickTimer = 0;
    trickDuration = 0.9;
  };

  const triggerFlip = () => {
    buffers.flip = 0;
    if (wipedOut) return;
    const dir = getDir();

    if (!grounded && !grinding) {
      vy = Math.max(vy, 3.8);
      trickTimer = 0;
      trickDuration = 0.52;
      if (dir === "up") {
        trickAnim = "flip_back";
        addTrick("SKY BACKFLIP", 450, 1, 16, 0xe07eff);
      } else if (dir === "down") {
        trickAnim = "flip_front";
        addTrick("FRONT SOMERSAULT", 450, 1, 16, 0xff7eb6);
      } else if (dir === "left") {
        trickAnim = "flip_corkscrew";
        addTrick("360 CORKSCREW", 500, 1, 18, 0x7ef3ff);
      } else if (dir === "right") {
        trickAnim = "superman";
        addTrick("SUPERMAN DIVE", 500, 1, 18, 0xffb84d);
      } else {
        trickAnim = "flip_kick";
        addTrick("KICKFLIP SPIN", 350, 1, 14, 0xc78bff);
      }
      return;
    }

    grinding = false;
    manualTimer = MANUAL_WINDOW_S;
    trickAnim = "manual";
    trickTimer = 0;
    trickDuration = MANUAL_WINDOW_S;
    addTrick("MANUAL SLIDE", 250, 1, 12, 0x9cf7c4);
  };

  const triggerStyle = (nearbyVehicle: TallVehicleHit | null) => {
    buffers.style = 0;
    if (wipedOut) return;

    if (specialMeter >= 100) {
      specialMeter = 0;
      activeSpecialTimer = 0.95;
      hitStopTimer = 0.045;
      fovKick = 3.2;
      trickAnim = "special";
      trickTimer = 0;
      trickDuration = 0.95;
      if (grounded) {
        grounded = false;
        grinding = false;
        manualTimer = 0;
        vy = 11.8;
      } else {
        vy = Math.max(vy, 6.2);
      }
      if (track === "powerline") {
        addTrick("⚡ LIGHTNING WIRE-SURF", 2000, 3, 0, 0xffe45e);
      } else if (nearbyVehicle || track === "guardrail") {
        addTrick("🔥 CONVOY SUPER-VAULT", 2200, 3, 0, 0xff9438);
      } else {
        addTrick("✨ HORIZON CORKSCREW", 2500, 3, 0, 0xffe45e);
      }
      return;
    }

    if (!grounded && !grinding) {
      trickAnim = "grab";
      trickTimer = 0;
      trickDuration = 0.65;
      addTrick("SCARF GRAB", 300, 1, 14, 0xffd559);
      return;
    }

    manualTimer = Math.max(manualTimer, 1.2);
    trickAnim = "manual";
    trickTimer = 0;
    trickDuration = 0.7;
    addTrick("TAILWHIP POSE", 250, 1, 12, 0xffd559);
  };

  const pressButton = (btn: ActionButton) => {
    heldButtons.add(btn);
    buffers[btn] = INPUT_BUFFER_S;
  };

  const releaseButton = (btn: ActionButton) => {
    heldButtons.delete(btn);
  };

  const setDirection = (dir: InputDir) => {
    heldDir = dir;
    if (dir !== "neutral") {
      lastTappedDir = dir;
      lastTappedDirTimer = 0.22;
    }
  };

  const tapDirection = (dir: Exclude<InputDir, "neutral">) => {
    if (wipedOut) return;
    lastTappedDir = dir;
    lastTappedDirTimer = 0.22;

    if (dir === "up") {
      shiftTrack(1);
    } else if (dir === "down") {
      shiftTrack(-1);
    } else if (dir === "left" || dir === "right") {
      if (grinding) {
        grindStyleIdx = (grindStyleIdx + 1) % 3;
        const styleNames = ["WIRE SURF", "50-50 RAIL", "SPARK SKIM"];
        addTrick(styleNames[grindStyleIdx], 200, 1, 10, grindKind === "wire" ? 0x6ef3ff : 0xffb84d);
      } else {
        targetXOffset = dir === "left" ? -1.15 : 0.85;
      }
    }
  };

  const step = (
    rawDt: number,
    _simTime: number,
    carX: number,
    nearbyVehicle: TallVehicleHit | null
  ): StickmanPose => {
    const clampedDt = Math.min(Math.max(rawDt, 0.001), 0.05);
    lastWorldX = carX + xOffset;

    // Dramatic Wipeout tumble fall animation
    if (wipedOut) {
      wipeoutTimer += clampedDt;
      wipeoutFlashAlpha = Math.max(0, wipeoutFlashAlpha - clampedDt * 2.1);
      fovKick = Math.min(0, fovKick + clampedDt * 4.5);
      vy += GRAVITY * 1.15 * clampedDt;
      y = Math.max(-7.5, y + vy * clampedDt);
      spinPitch += clampedDt * 13.5;
      spinRoll += clampedDt * 9.8;
      spinYaw += clampedDt * 7.2;

      return {
        worldX: carX + xOffset,
        xOffset,
        y,
        z,
        track,
        action: "dive",
        airborne: true,
        phase: Math.min(1, wipeoutTimer / 0.9),
        trickAnim: "wipeout",
        trickPhase: Math.min(1, wipeoutTimer / 0.9),
        spinPitch,
        spinRoll,
        spinYaw,
        sparkKind: "none",
        auraIntensity: 0,
        auraColor: 0xff4433,
        burstCount,
        burstColor,
        onVehicleRoof: false
      };
    }

    nearbyVehicleLabel = nearbyVehicle
      ? nearbyVehicle.kind === "coachBus"
        ? "BUS ROOF READY [J / SPACE]"
        : "TRUCK ROOF READY [J / SPACE]"
      : null;

    if (hitStopTimer > 0) {
      hitStopTimer = Math.max(0, hitStopTimer - clampedDt);
    }
    const grabSlowMo = trickAnim === "grab" && heldButtons.has("style") && !grounded ? 0.78 : 1.0;
    const dt = hitStopTimer > 0 ? clampedDt * 0.15 : clampedDt * grabSlowMo;

    // Decay input buffers
    for (const k of ["jump", "grind", "flip", "style"] as const) {
      if (buffers[k] > 0) buffers[k] = Math.max(0, buffers[k] - clampedDt);
    }
    if (lastTappedDirTimer > 0) lastTappedDirTimer = Math.max(0, lastTappedDirTimer - clampedDt);
    if (justLandedTimer > 0) justLandedTimer = Math.max(0, justLandedTimer - clampedDt);
    if (tuckRollTimer > 0) tuckRollTimer = Math.max(0, tuckRollTimer - clampedDt);
    if (activeSpecialTimer > 0) activeSpecialTimer = Math.max(0, activeSpecialTimer - clampedDt);
    if (fovKick > 0) fovKick = Math.max(0, fovKick - clampedDt * 4.5);
    if (fovKick < 0) fovKick = Math.min(0, fovKick + clampedDt * 4.5);
    if (bankedBanner) {
      bankedBanner.timer -= clampedDt;
      if (bankedBanner.timer <= 0) bankedBanner = null;
    }

    // Horizontal lean/offset inside window frame
    if (heldDir === "left") targetXOffset = -1.1;
    else if (heldDir === "right") targetXOffset = 0.85;
    else targetXOffset += (-0.3 - targetXOffset) * Math.min(1, clampedDt * 2.5);
    xOffset += (targetXOffset - xOffset) * Math.min(1, clampedDt * 7.5);

    const worldX = carX + xOffset;
    lastWorldX = worldX;

    // Consume buffered action buttons
    if (buffers.style > 0) triggerStyle(nearbyVehicle);
    if (buffers.grind > 0) triggerGrind(worldX, nearbyVehicle);
    if (buffers.jump > 0) triggerJump(worldX, nearbyVehicle);
    if (buffers.flip > 0) triggerFlip();

    // Hold STYLE in mid-air for continuous Scarf Grab bonus points
    if (trickAnim === "grab" && heldButtons.has("style") && !grounded) {
      grabPointsAccum += 260 * clampedDt;
      if (grabPointsAccum >= 30) {
        basePoints += Math.floor(grabPointsAccum);
        grabPointsAccum %= 30;
        specialMeter = Math.min(100, specialMeter + 1.8);
      }
      graceTimer = COMBO_GRACE_S;
    }

    // Update vehicle roof grind lock
    if (grinding && grindKind === "vehicle") {
      vehicleLockTimer -= clampedDt;
      if (nearbyVehicle && vehicleLockTimer > 0) {
        lockedVehicle = nearbyVehicle;
        targetZ = nearbyVehicle.z;
        y = nearbyVehicle.roofY;
      } else {
        grinding = false;
        grounded = false;
        lockedVehicle = null;
        vy = 8.4;
        targetZ = TRACKS[track].z;
        trickAnim = "vault";
        trickTimer = 0;
        trickDuration = 0.45;
      }
    }

    // Continuous grind points trickle
    if (grinding) {
      grindPointAccum += 190 * clampedDt;
      if (grindPointAccum >= 25) {
        basePoints += Math.floor(grindPointAccum);
        grindPointAccum %= 25;
        specialMeter = Math.min(100, specialMeter + 1.4);
      }
      graceTimer = COMBO_GRACE_S;
    }

    // Manual balance timer
    if (manualTimer > 0) {
      manualTimer -= clampedDt;
      graceTimer = Math.max(graceTimer, 0.9);
      if (manualTimer <= 0) {
        manualTimer = 0;
        if (grounded && !grinding) trickAnim = "run";
      }
    }

    // Smooth depth Z interpolation
    z += (targetZ - z) * Math.min(1, clampedDt * 11.5);

    // Track surface existence check (Single Source of Truth: routeZones.ts!)
    const surfaceExists = lockedVehicle !== null || hasTrackSurfaceAt(worldX, track);
    const surfaceY = lockedVehicle ? lockedVehicle.roofY : getSurfaceY(track, worldX);

    if (grounded) {
      if (surfaceExists) {
        coyoteTimer = COYOTE_WINDOW_S;
        y = surfaceY;
        vy = 0;
      } else {
        // Player crossed off the end of an active wire or rooftop into an empty gap!
        // Fair 280ms coyote window allows last-second jumps or track shifts.
        coyoteTimer -= clampedDt;
        y = surfaceY;
        vy = 0;
        if (coyoteTimer <= 0) {
          triggerWipeout(track, carX);
        }
      }
    } else {
      vy += GRAVITY * dt;
      if (y > 6.8 && vy > 0) vy *= Math.max(0.25, 1 - (y - 6.8) * 0.45);
      y = Math.min(8.1, y + vy * dt);

      if (y <= surfaceY && vy <= 0) {
        if (surfaceExists) {
          y = surfaceY;
          const wasFastFlip =
            trickAnim === "flip_back" ||
            trickAnim === "flip_front" ||
            trickAnim === "flip_corkscrew" ||
            trickAnim === "superman";
          const unfinished = wasFastFlip && trickTimer < trickDuration * 0.6;
          vy = 0;
          grounded = true;
          airJumpUsed = false;
          coyoteTimer = COYOTE_WINDOW_S;
          justLandedTimer = REVERT_WINDOW_S;

          if (unfinished) {
            tuckRollTimer = 0.28;
            trickAnim = "tuck_roll";
            trickTimer = 0;
            trickDuration = 0.28;
          } else if (!grinding && manualTimer <= 0) {
            trickAnim = "run";
          }
        } else if (y <= surfaceY - 1.15 || y <= 0.25) {
          // Fell straight through an empty wire or roof gap without shifting to a valid surface!
          triggerWipeout(track, carX);
        }
      }
    }

    // Combo grace window: banks combo when running normally without bridging
    if (!wipedOut && multiplier > 0) {
      const activelyBridging = !grounded || grinding || manualTimer > 0 || justLandedTimer > 0;
      if (activelyBridging) {
        graceTimer = COMBO_GRACE_S;
      } else {
        graceTimer -= clampedDt;
        if (graceTimer <= 0) {
          bankCombo();
        }
      }
    }

    // Trick timer & 3D spin angles
    trickTimer += dt;
    const phase = Math.min(1, trickDuration > 0 ? trickTimer / trickDuration : 1);
    spinPitch = 0;
    spinRoll = 0;
    spinYaw = 0;

    if (trickAnim === "flip_back") {
      spinPitch = -phase * Math.PI * 2;
    } else if (trickAnim === "flip_front") {
      spinPitch = phase * Math.PI * 2;
    } else if (trickAnim === "flip_kick") {
      spinYaw = phase * Math.PI * 2;
      spinRoll = Math.sin(phase * Math.PI) * 0.55;
    } else if (trickAnim === "flip_corkscrew") {
      spinPitch = -phase * Math.PI * 2;
      spinYaw = phase * Math.PI * 2;
    } else if (trickAnim === "special") {
      spinPitch = -phase * Math.PI * 4;
      spinYaw = phase * Math.PI * 2;
    } else if (trickAnim === "tuck_roll") {
      spinPitch = phase * Math.PI * 2;
    }

    if (
      !grounded &&
      trickTimer >= trickDuration &&
      trickAnim !== "grab" &&
      trickAnim !== "special" &&
      trickAnim !== "wipeout"
    ) {
      trickAnim = vy > 0 ? "vault" : "dive";
    }
    if (grounded && tuckRollTimer <= 0 && !grinding && manualTimer <= 0 && trickAnim === "tuck_roll") {
      trickAnim = "run";
    }

    let sparkKind: SparkKind = "none";
    if (activeSpecialTimer > 0) {
      sparkKind = "gold";
    } else if (grinding) {
      sparkKind = grindKind === "wire" ? "electric" : "fire";
    } else if (grounded && track === "powerline" && hasPowerlineAt(worldX)) {
      sparkKind = "electric";
    } else if (grounded && track === "guardrail" && manualTimer > 0) {
      sparkKind = "fire";
    }

    const auraIntensity =
      activeSpecialTimer > 0
        ? 1.0
        : trickAnim === "grab"
          ? 0.65
          : specialMeter >= 100
            ? 0.55
            : multiplier >= 3
              ? 0.35
              : 0.0;
    const auraColor =
      activeSpecialTimer > 0 || specialMeter >= 100
        ? 0xffe04a
        : sparkKind === "electric"
          ? 0x62ecff
          : 0xff8b3d;

    const baseAction: AutopilotPose["action"] = grounded
      ? grinding
        ? "skim"
        : "run"
      : vy >= 0
        ? "vault"
        : "dive";

    return {
      worldX,
      xOffset,
      y,
      z,
      track,
      action: baseAction,
      airborne: !grounded,
      phase,
      trickAnim,
      trickPhase: phase,
      spinPitch,
      spinRoll,
      spinYaw,
      sparkKind,
      auraIntensity,
      auraColor,
      burstCount,
      burstColor,
      onVehicleRoof: lockedVehicle !== null
    };
  };

  /** Gap-aware autopilot adapter so ?autopilot=1 survives all 4 zones cleanly with 0 errors */
  const fromAutopilot = (
    pose: AutopilotPose,
    nearbyVehicle: TallVehicleHit | null
  ): StickmanPose => {
    lastWorldX = pose.worldX;
    nearbyVehicleLabel = nearbyVehicle
      ? nearbyVehicle.kind === "coachBus"
        ? "BUS ROOF READY [J / SPACE]"
        : "TRUCK ROOF READY [J / SPACE]"
      : null;

    let safeTrack = pose.track;
    let safeY = pose.y;
    let safeZ = pose.z;
    let safeAction = pose.action;

    if (!hasTrackSurfaceAt(pose.worldX, safeTrack)) {
      // Shift cleanly to an active surface during wire/rooftop gaps
      safeTrack = hasRooftopAt(pose.worldX) ? "rooftop" : "guardrail";
      safeZ = TRACKS[safeTrack].z;
      safeY = getSurfaceY(safeTrack, pose.worldX);
      safeAction = safeTrack === "guardrail" ? "skim" : "run";
    }

    track = safeTrack;
    const sparkKind: SparkKind =
      safeAction === "skim"
        ? "fire"
        : safeTrack === "powerline" && safeAction === "run"
          ? "electric"
          : "none";

    return {
      ...pose,
      track: safeTrack,
      y: safeY,
      z: safeZ,
      action: safeAction,
      trickAnim: safeAction,
      trickPhase: 0,
      spinPitch: 0,
      spinRoll: 0,
      spinYaw: 0,
      sparkKind,
      auraIntensity: safeAction === "launch" ? 0.45 : 0,
      auraColor: 0xffe04a,
      burstCount,
      burstColor,
      onVehicleRoof: false
    };
  };

  const getHud = (): ComboHudSnapshot => {
    const zone = getZoneAt(lastWorldX);
    const wireWarn = getTrackGapWarning(lastWorldX, "powerline");
    const roofWarn = getTrackGapWarning(lastWorldX, "rooftop");

    const toPill = (w: ReturnType<typeof getTrackGapWarning>): TrackPillState =>
      w.gapActive ? "gap" : w.endingSoon ? "warning" : "active";

    // High-contrast top hazard banner when player's CURRENT track is ending within 58m
    let hazardBanner: ComboHudSnapshot["hazardBanner"] = null;
    if (!wipedOut && !lockedVehicle && (track === "powerline" || track === "rooftop")) {
      const curWarn = track === "powerline" ? wireWarn : roofWarn;
      if (curWarn.endingSoon && curWarn.metersLeft <= HAZARD_BANNER_DIST_M) {
        const m = Math.max(1, Math.ceil(curWarn.metersLeft));
        const label = track === "powerline" ? "WIRE" : "ROOF";
        hazardBanner = {
          text: `⚠ ${label} ENDS IN ${m}m — SHIFT TRACK!`,
          metersLeft: m,
          urgent: m <= 25
        };
      } else if (curWarn.gapActive) {
        const label = track === "powerline" ? "NO WIRE" : "NO ROOF";
        hazardBanner = {
          text: `⚠ ${label} — SHIFT NOW!`,
          metersLeft: 0,
          urgent: true
        };
      }
    }

    return {
      activeTricks: [...activeTricks],
      basePoints,
      multiplier,
      currentTotal: Math.round(basePoints * Math.max(1, multiplier)),
      score,
      bestCombo,
      specialMeter,
      specialReady: specialMeter >= 100,
      specialActive: activeSpecialTimer > 0,
      graceRatio: multiplier > 0 ? Math.max(0, Math.min(1, graceTimer / COMBO_GRACE_S)) : 0,
      manualActive: manualTimer > 0,
      manualRatio: Math.max(0, Math.min(1, manualTimer / MANUAL_WINDOW_S)),
      bankedBanner: bankedBanner
        ? {
            text: bankedBanner.text,
            points: bankedBanner.points,
            alpha: Math.min(1, bankedBanner.timer / 0.45)
          }
        : null,
      nearbyVehicleLabel,
      trackLabel: grinding && grindKind === "vehicle" ? "VEHICLE ROOF" : TRACKS[track].label,
      zoneId: zone.id,
      zoneLabel: zone.label,
      zoneColor: zone.accentColor,
      distanceM: wipedOut ? frozenDistanceM : Math.max(0, Math.floor(lastWorldX)),
      trackStatus: {
        powerline: toPill(wireWarn),
        rooftop: toPill(roofWarn),
        guardrail: "active"
      },
      hazardBanner,
      wipedOut,
      wipeoutReason,
      wipeoutFlashAlpha,
      comboLostOnWipeout
    };
  };

  const reset = () => {
    track = "powerline";
    z = TRACKS.powerline.z;
    targetZ = TRACKS.powerline.z;
    y = TRACKS.powerline.surfaceY;
    vy = 0;
    xOffset = -0.35;
    targetXOffset = -0.35;
    grounded = true;
    airJumpUsed = false;
    grinding = false;
    lockedVehicle = null;
    vehicleLockTimer = 0;
    manualTimer = 0;
    justLandedTimer = 0;
    graceTimer = 0;
    tuckRollTimer = 0;
    coyoteTimer = COYOTE_WINDOW_S;
    trickAnim = "run";
    trickTimer = 0;
    activeSpecialTimer = 0;
    hitStopTimer = 0;
    spinPitch = 0;
    spinRoll = 0;
    spinYaw = 0;
    activeTricks = [];
    basePoints = 0;
    multiplier = 0;
    score = 0;
    bestCombo = 0;
    specialMeter = 0;
    bankedBanner = null;
    fovKick = 0;
    wipedOut = false;
    wipeoutTimer = 0;
    wipeoutReason = null;
    wipeoutFlashAlpha = 0;
    comboLostOnWipeout = false;
    lastWorldX = 0;
    frozenDistanceM = 0;
    for (const k of ["jump", "grind", "flip", "style"] as const) buffers[k] = 0;
  };

  void CAR_SPEED_MPS;

  return {
    pressButton,
    releaseButton,
    setDirection,
    tapDirection,
    step,
    fromAutopilot,
    getHud,
    getFovKick: () => fovKick,
    isWipedOut: () => wipedOut,
    reset
  };
}
