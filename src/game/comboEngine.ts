import {
  CAR_SPEED_MPS,
  TRACKS,
  getPowerlineY,
  type AutopilotPose,
  type TrackId
} from "../layout/suburbanLayout";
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
  | "tuck_roll";

export type SparkKind = "none" | "electric" | "fire" | "gold";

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
  reset(): void;
}

const TRACK_ORDER: readonly TrackId[] = ["guardrail", "powerline", "rooftop"];
const GRAVITY = -26.5;
const INPUT_BUFFER_S = 0.25;
const COMBO_GRACE_S = 1.4;
const MANUAL_WINDOW_S = 1.8;
const REVERT_WINDOW_S = 0.25;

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

  const shiftTrack = (delta: 1 | -1) => {
    const idx = TRACK_ORDER.indexOf(track);
    const nextIdx = Math.max(0, Math.min(TRACK_ORDER.length - 1, idx + delta));
    if (nextIdx !== idx) {
      track = TRACK_ORDER[nextIdx];
      targetZ = TRACKS[track].z;
      lockedVehicle = null;
      vehicleLockTimer = 0;
      if (grounded) {
        // Auto-vault smoothly when switching depth track on ground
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
        addTrick("OLLIE VAULT", 150, multiplier === 0 ? 1 : 1, 8, 0x9ce8ff);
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
      trickAnim = "grind_vehicle";
      trickTimer = 0;
      trickDuration = 0.9;
      addTrick(isBus ? "BUS SURF" : "TRUCK ROOF GRIND", isBus ? 800 : 600, 1, 22, 0xff9a2e);
      return;
    }

    // 2. Magnetic snap onto nearest of the 3 tracks (Powerline, Guardrail, Rooftop)
    let bestTrack: TrackId = track;
    let bestScore = Infinity;
    for (const tr of TRACK_ORDER) {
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
    const dir = getDir();

    if (!grounded && !grinding) {
      // Mid-air directional flip trick + tiny hang-time pop so players can chain effortlessly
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

    // Grounded / rail / roof: trigger MANUAL / SLIDE combo bridge (1.8s balance window)
    grinding = false;
    manualTimer = MANUAL_WINDOW_S;
    trickAnim = "manual";
    trickTimer = 0;
    trickDuration = MANUAL_WINDOW_S;
    addTrick("MANUAL SLIDE", 250, 1, 12, 0x9cf7c4);
  };

  const triggerStyle = (nearbyVehicle: TallVehicleHit | null) => {
    buffers.style = 0;

    // 1. SPECIAL COMBO when meter is full!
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

    // 2. Mid-air Scarf Grab start
    if (!grounded && !grinding) {
      trickAnim = "grab";
      trickTimer = 0;
      trickDuration = 0.65;
      addTrick("SCARF GRAB", 300, 1, 14, 0xffd559);
      return;
    }

    // 3. Ground stylish pose bridge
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
    lastTappedDir = dir;
    lastTappedDirTimer = 0.22;

    if (dir === "up") {
      shiftTrack(1);
    } else if (dir === "down") {
      shiftTrack(-1);
    } else if (dir === "left" || dir === "right") {
      // While grinding, tapping left/right swaps grind styles for instant extra points!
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
    nearbyVehicleLabel = nearbyVehicle
      ? nearbyVehicle.kind === "coachBus"
        ? "BUS ROOF READY [J / SPACE]"
        : "TRUCK ROOF READY [J / SPACE]"
      : null;

    // Micro hit-stop on Special trigger (keeps world moving slightly, freezes pose briefly for punch)
    if (hitStopTimer > 0) {
      hitStopTimer = Math.max(0, hitStopTimer - clampedDt);
    }
    const grabSlowMo = trickAnim === "grab" && heldButtons.has("style") && !grounded ? 0.78 : 1.0;
    const dt = hitStopTimer > 0 ? clampedDt * 0.15 : clampedDt * grabSlowMo;

    // Decay timers & FOV kick
    fovKick = Math.max(0, fovKick - clampedDt * 6.5);
    if (lastTappedDirTimer > 0) lastTappedDirTimer = Math.max(0, lastTappedDirTimer - clampedDt);
    if (justLandedTimer > 0) justLandedTimer = Math.max(0, justLandedTimer - clampedDt);
    if (activeSpecialTimer > 0) activeSpecialTimer = Math.max(0, activeSpecialTimer - clampedDt);
    if (tuckRollTimer > 0) tuckRollTimer = Math.max(0, tuckRollTimer - clampedDt);
    if (bankedBanner) {
      bankedBanner.timer -= clampedDt;
      if (bankedBanner.timer <= 0) bankedBanner = null;
    }

    for (const k of ["jump", "grind", "flip", "style"] as const) {
      if (buffers[k] > 0) buffers[k] = Math.max(0, buffers[k] - clampedDt);
    }

    // Horizontal screen-space drift gently centers back unless left/right held
    if (heldDir === "left") targetXOffset = -1.25;
    else if (heldDir === "right") targetXOffset = 0.95;
    else targetXOffset += (-0.25 - targetXOffset) * Math.min(1, clampedDt * 1.4);
    xOffset += (targetXOffset - xOffset) * Math.min(1, clampedDt * 6.0);

    const worldX = carX + xOffset;

    // Process buffered inputs (high-forgiveness THPS feel!)
    if (buffers.style > 0) triggerStyle(nearbyVehicle);
    if (buffers.grind > 0) triggerGrind(worldX, nearbyVehicle);
    if (buffers.jump > 0) triggerJump(worldX, nearbyVehicle);
    if (buffers.flip > 0) triggerFlip();

    // Continuous Scarf Grab hold bonus in mid-air
    if (!grounded && !grinding && heldButtons.has("style") && activeSpecialTimer <= 0) {
      trickAnim = "grab";
      grabPointsAccum += 420 * clampedDt;
      if (grabPointsAccum >= 50) {
        basePoints += Math.floor(grabPointsAccum);
        grabPointsAccum %= 50;
        specialMeter = Math.min(100, specialMeter + 2.5);
        graceTimer = COMBO_GRACE_S;
      }
    }

    // Vehicle roof grind follow & auto-release when vehicle passes
    if (grinding && grindKind === "vehicle") {
      vehicleLockTimer -= clampedDt;
      if (nearbyVehicle && vehicleLockTimer > 0) {
        lockedVehicle = nearbyVehicle;
        targetZ = nearbyVehicle.z;
        y = nearbyVehicle.roofY;
      } else {
        // Launch smoothly off the end of the truck/bus!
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

    // Vertical physics & landing
    const surfaceY = lockedVehicle ? lockedVehicle.roofY : getSurfaceY(track, worldX);

    if (grounded) {
      y = surfaceY;
      vy = 0;
    } else {
      vy += GRAVITY * dt;
      // Soft upper-window ceiling so even chained double-vaults + Specials stay framed
      if (y > 6.8 && vy > 0) vy *= Math.max(0.25, 1 - (y - 6.8) * 0.45);
      y = Math.min(8.1, y + vy * dt);

      if (y <= surfaceY && vy <= 0) {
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
        justLandedTimer = REVERT_WINDOW_S;

        // Zero harsh game-over: awkward landing smoothly auto-tuck-rolls!
        if (unfinished) {
          tuckRollTimer = 0.28;
          trickAnim = "tuck_roll";
          trickTimer = 0;
          trickDuration = 0.28;
        } else if (manualTimer <= 0 && activeSpecialTimer <= 0) {
          trickAnim = track === "guardrail" ? "skim" : "run";
        }
      }
    }

    // Combo grace countdown when running on ground (not grinding, not in manual, not airborne)
    if (grounded && !grinding && manualTimer <= 0 && multiplier > 0) {
      graceTimer -= clampedDt;
      if (graceTimer <= 0) {
        bankCombo();
      }
    }

    // Advance trick animation phase & procedural 3D spin angles
    trickTimer += dt;
    const phase = Math.min(1, trickDuration > 0 ? trickTimer / trickDuration : 1);

    if (trickAnim === "flip_back") {
      spinPitch = 0;
      spinRoll = phase * Math.PI * 2;
      spinYaw = 0;
    } else if (trickAnim === "flip_front" || trickAnim === "tuck_roll") {
      spinPitch = 0;
      spinRoll = -phase * Math.PI * 2;
      spinYaw = 0;
    } else if (trickAnim === "flip_corkscrew") {
      spinPitch = Math.sin(phase * Math.PI) * 0.45;
      spinRoll = phase * Math.PI * 2;
      spinYaw = phase * Math.PI * 2;
    } else if (trickAnim === "flip_kick") {
      spinPitch = 0;
      spinRoll = Math.sin(phase * Math.PI) * 0.55;
      spinYaw = phase * Math.PI * 2;
    } else if (trickAnim === "special") {
      spinPitch = Math.sin(phase * Math.PI * 2) * 0.35;
      spinRoll = phase * Math.PI * 4;
      spinYaw = phase * Math.PI * 2;
    } else if (trickAnim === "superman") {
      spinPitch = 0;
      spinRoll = -0.85 * Math.sin(phase * Math.PI);
      spinYaw = 0;
    } else {
      spinPitch *= Math.max(0, 1 - clampedDt * 12);
      spinRoll *= Math.max(0, 1 - clampedDt * 12);
      spinYaw *= Math.max(0, 1 - clampedDt * 12);
    }

    if (
      !grounded &&
      phase >= 1 &&
      trickAnim !== "grab" &&
      trickAnim !== "vault" &&
      trickAnim !== "launch" &&
      activeSpecialTimer <= 0
    ) {
      trickAnim = "vault";
    }
    if (grounded && tuckRollTimer <= 0 && !grinding && manualTimer <= 0 && activeSpecialTimer <= 0) {
      trickAnim = track === "guardrail" ? "skim" : "run";
    }

    // Determine spark kind & aura glow
    let sparkKind: SparkKind = "none";
    if (activeSpecialTimer > 0) sparkKind = "gold";
    else if (grinding && grindKind === "wire") sparkKind = "electric";
    else if (grinding || (grounded && track === "guardrail")) sparkKind = "fire";
    else if (manualTimer > 0) sparkKind = "fire";

    const auraIntensity =
      activeSpecialTimer > 0
        ? 1.0
        : trickAnim === "grab"
          ? 0.7
          : grinding
            ? 0.45
            : 0.0;
    const auraColor =
      activeSpecialTimer > 0
        ? 0xffe04a
        : grindKind === "wire" && grinding
          ? 0x62f4ff
          : 0xffa73b;

    const mappedAction: AutopilotPose["action"] =
      trickAnim === "skim" || grinding
        ? "skim"
        : trickAnim === "dive" || trickAnim === "superman"
          ? "dive"
          : trickAnim === "launch" || trickAnim === "special"
            ? "launch"
            : !grounded
              ? "vault"
              : "run";

    return {
      worldX,
      xOffset,
      y,
      z,
      track,
      action: mappedAction,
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
      onVehicleRoof: grinding && grindKind === "vehicle"
    };
  };

  const fromAutopilot = (
    pose: AutopilotPose,
    nearbyVehicle: TallVehicleHit | null
  ): StickmanPose => {
    nearbyVehicleLabel = nearbyVehicle
      ? nearbyVehicle.kind === "coachBus"
        ? "BUS ROOF READY [J / SPACE]"
        : "TRUCK ROOF READY [J / SPACE]"
      : null;

    const sparkKind: SparkKind =
      pose.action === "skim"
        ? "fire"
        : pose.track === "powerline" && pose.action === "run"
          ? "electric"
          : "none";

    return {
      ...pose,
      trickAnim: pose.action,
      trickPhase: 0,
      spinPitch: 0,
      spinRoll: 0,
      spinYaw: 0,
      sparkKind,
      auraIntensity: pose.action === "launch" ? 0.45 : 0,
      auraColor: 0xffe04a,
      burstCount,
      burstColor,
      onVehicleRoof: false
    };
  };

  const getHud = (): ComboHudSnapshot => ({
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
    trackLabel: grinding && grindKind === "vehicle" ? "VEHICLE ROOF" : TRACKS[track].label
  });

  const reset = () => {
    track = "powerline";
    z = TRACKS.powerline.z;
    targetZ = TRACKS.powerline.z;
    y = TRACKS.powerline.surfaceY;
    vy = 0;
    xOffset = -0.35;
    targetXOffset = -0.35;
    grounded = true;
    grinding = false;
    manualTimer = 0;
    justLandedTimer = 0;
    graceTimer = 0;
    activeTricks = [];
    basePoints = 0;
    multiplier = 0;
    score = 0;
    bestCombo = 0;
    specialMeter = 0;
    bankedBanner = null;
    fovKick = 0;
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
    reset
  };
}
