/**
 * Zero-input ambient parkour director.
 *
 * Drives the stickman autonomously and deterministically (fixed 1/120 s internal
 * steps keyed to the simulation clock) across the 1280 m four-zone loop:
 *   - sprints along the powerline while wires exist, with occasional rooftop detours
 *     and light vaults over the utility poles,
 *   - reads upcoming wire breaks (POWERLINE_GAPS) and the River Bridge, then drops
 *     gracefully onto a passing car roof, hops car-to-car, or steps onto a rooftop /
 *     guardrail when no car is in reach,
 *   - launches cleanly back onto the wire once the power lines resume.
 * It never wipes out, never freezes, and never teleports.
 */
import {
  CAR_SPEED_MPS,
  TRACKS,
  WORLD_RHYTHM,
  getPowerlineY,
  type AutopilotPose,
  type TrackId
} from "../layout/suburbanLayout";
import {
  ROUTE_CYCLE_M,
  getTrackGapWarning,
  getZoneAt,
  hasPowerlineAt,
  hasRooftopAt,
  wrapRouteX
} from "../layout/routeZones";
import type { CarRoofKind, VehicleRoofBounds } from "../world/buildTraffic";
import type { ComboHudSnapshot, SparkKind, StickmanPose, TrickAnim } from "./comboEngine";

export type AmbientSurface = "wire" | "roof" | "rail" | "car";

export interface AmbientDirector {
  /** Advance deterministically to simulation time t (replays from 0 if t is earlier). */
  advanceTo(
    t: number,
    roofsAt: (t: number) => readonly VehicleRoofBounds[],
    onLand?: (id: string, strength: number) => void
  ): StickmanPose;
  getPose(): StickmanPose;
  getSurface(): AmbientSurface;
  getEvents(): readonly string[];
  reset(): void;
}

const FIXED_DT = 1 / 120;
const GRAVITY = 24;
const BAND_BACK = 2.5;
const BAND_FRONT = 2.5;
const WIRE_DROP_LEAD_M = 15;
const ROOF_VISIT_EVERY_M = 78;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (u: number) => u * u * (3 - 2 * u);

interface Transfer {
  target: AmbientSurface;
  targetId: string | null;
  age: number;
  dur: number;
  fromX: number;
  fromOff: number;
  fromY: number;
  fromZ: number;
  arc: number;
  flip: boolean;
  label: string;
}

export function createAmbientDirector(): AmbientDirector {
  let simT = 0;
  let surface: AmbientSurface = "wire";
  let x = -0.3; // world X of the stickman
  let y = TRACKS.powerline.surfaceY;
  let z = TRACKS.powerline.z;
  let ridingId: string | null = null;
  let ridingKind: CarRoofKind | null = null;
  let transfer: Transfer | null = null;
  let roofs: readonly VehicleRoofBounds[] = [];
  let landCb: ((id: string, strength: number) => void) | null = null;

  // cosmetic hops (pole vaults) while grounded on a surface
  let hopAge = 0;
  let hopDur = 0;
  let hopHeight = 0;
  let lastPoleIdx = -1;

  let roofVisitUntilX = -1;
  let nextRoofVisitX = ROOF_VISIT_EVERY_M;
  let flourishCount = 0;
  let animTimer = 0;
  let lastAnim: TrickAnim = "run";
  let spinPitch = 0;
  let events: string[] = [];
  let pose: StickmanPose;

  const carX = () => simT * CAR_SPEED_MPS;

  const roofById = (id: string | null) => (id ? roofs.find((r) => r.id === id) ?? null : null);

  const surfaceYOf = (s: AmbientSurface, wx: number): number => {
    if (s === "wire") return getPowerlineY(wx);
    if (s === "roof") return TRACKS.rooftop.surfaceY + 0.12 * Math.sin(wx * 0.22);
    if (s === "rail") return TRACKS.guardrail.surfaceY;
    const r = roofById(ridingId);
    return r ? r.roofY : y;
  };

  const surfaceZOf = (s: AmbientSurface): number => {
    if (s === "wire") return TRACKS.powerline.z;
    if (s === "roof") return TRACKS.rooftop.z;
    if (s === "rail") return TRACKS.guardrail.z;
    const r = roofById(ridingId);
    return r ? r.z : z;
  };

  const trackOf = (s: AmbientSurface): TrackId =>
    s === "wire" ? "powerline" : s === "roof" ? "rooftop" : "guardrail";

  /** Seconds until this roof stops overlapping the visible ride band. */
  const dwellOf = (r: VehicleRoofBounds): number => {
    const rel = r.speedMps - CAR_SPEED_MPS;
    const cx = carX();
    if (rel > 0.05) return (cx + BAND_FRONT + 0.2 - r.xMin) / rel;
    if (rel < -0.05) return (r.xMax - (cx - BAND_BACK - 0.2)) / -rel;
    return 99;
  };

  const overlapsBand = (r: VehicleRoofBounds, margin = 0.0): boolean => {
    const cx = carX();
    return r.xMax >= cx - BAND_BACK - margin && r.xMin <= cx + BAND_FRONT + margin;
  };

  /** Best car roof to land on now: inside the band, staying a while, prefer longer roofs. */
  const pickCar = (excludeId: string | null, minDwell: number, margin = 0.0): VehicleRoofBounds | null => {
    let best: VehicleRoofBounds | null = null;
    let bestScore = -Infinity;
    for (const r of roofs) {
      if (excludeId && r.id === excludeId) continue;
      if (!overlapsBand(r, margin)) continue;
      const dwell = dwellOf(r);
      if (dwell < minDwell) continue;
      const len = r.xMax - r.xMin;
      const mid = (r.xMin + r.xMax) * 0.5;
      const score = Math.min(dwell, 3.0) * 1.2 + len * 0.35 - Math.abs(mid - carX()) * 0.25 + (r.lane === "cruise" ? 0.3 : 0);
      if (score > bestScore) {
        bestScore = score;
        best = r;
      }
    }
    return best;
  };

  const followXOnRoof = (r: VehicleRoofBounds): number => {
    const cx = carX();
    const mid = (r.xMin + r.xMax) * 0.5;
    const lo = Math.max(r.xMin + 0.1, cx - BAND_BACK);
    const hi = Math.min(r.xMax - 0.1, cx + BAND_FRONT);
    if (lo <= hi) return clamp(mid, lo, hi);
    return clamp(mid, r.xMin, r.xMax);
  };

  const targetPoint = (tr: Transfer): { x: number; y: number; z: number } | null => {
    if (tr.target === "car") {
      const r = roofById(tr.targetId);
      if (!r) return null;
      return { x: followXOnRoof(r), y: r.roofY, z: r.z };
    }
    const tx = carX() - 0.3;
    return { x: tx, y: surfaceYOf(tr.target, tx), z: surfaceZOf(tr.target) };
  };

  const beginTransfer = (target: AmbientSurface, targetId: string | null, label: string, arc: number, flip: boolean) => {
    if (surface === "car" && ridingId && landCb) landCb(ridingId, 0.7);
    const dist = Math.abs(surfaceZOf(target === "car" ? surface : target) - z);
    const dur = clamp(0.46 + dist * 0.012 + Math.abs(y - surfaceYOf(target, x)) * 0.05, 0.48, 0.78);
    transfer = { target, targetId, age: 0, dur, fromX: x, fromOff: x - carX(), fromY: y, fromZ: z, arc, flip, label };
    ridingId = target === "car" ? ridingId : null;
    hopDur = 0;
    animTimer = 0;
    events.push(`${simT.toFixed(2)}s x=${x.toFixed(1)} ${surface}->${target} ${label}`);
  };

  const land = (tr: Transfer) => {
    transfer = null;
    surface = tr.target;
    animTimer = 0;
    if (surface === "car") {
      ridingId = tr.targetId;
      const r = roofById(ridingId);
      ridingKind = r ? r.kind : null;
      if (r) {
        x = followXOnRoof(r);
        y = r.roofY;
        z = r.z;
        if (landCb) landCb(r.id, 1.1);
      }
    } else {
      ridingId = null;
      ridingKind = null;
      x = carX() - 0.3;
      y = surfaceYOf(surface, x);
      z = surfaceZOf(surface);
    }
  };

  const wireAhead = (wx: number) => {
    const w = getTrackGapWarning(wx, "powerline");
    return w.gapActive ? 0 : w.metersLeft;
  };

  const wireSafeHere = (wx: number) => hasPowerlineAt(wx) && hasPowerlineAt(wx + 6) && wireAhead(wx) > 14;

  const decide = () => {
    const ahead = wireAhead(x);
    const inGap = !hasPowerlineAt(x);

    if (surface === "wire") {
      if (ahead <= WIRE_DROP_LEAD_M || inGap) {
        const car = pickCar(null, 0.7, 1.2);
        if (car) {
          beginTransfer("car", car.id, "wire-to-car drop", 1.0, false);
        } else if (hasRooftopAt(x) && hasRooftopAt(x + 10)) {
          beginTransfer("roof", null, "wire-to-roof step", 1.1, flourishCount++ % 2 === 0);
        } else {
          beginTransfer("rail", null, "wire-to-rail drop", 0.7, false);
        }
        return;
      }
      // Occasional rooftop detour for variety
      if (x >= nextRoofVisitX && ahead > 60 && hasRooftopAt(x) && hasRooftopAt(x + 50)) {
        nextRoofVisitX = x + ROOF_VISIT_EVERY_M + 30;
        roofVisitUntilX = x + 34;
        beginTransfer("roof", null, "wire-to-roof vault", 1.6, flourishCount++ % 3 === 0);
      }
      return;
    }

    if (surface === "roof") {
      const roofEndsSoon = !hasRooftopAt(x + 12);
      if (roofEndsSoon) {
        const car = pickCar(null, 0.7, 1.5);
        if (car) beginTransfer("car", car.id, "roof-to-car drop", 1.2, true);
        else beginTransfer("rail", null, "roof-to-rail drop", 0.9, false);
        return;
      }
      if (wireSafeHere(x) && (roofVisitUntilX < 0 || x >= roofVisitUntilX) && !inGap) {
        roofVisitUntilX = -1;
        beginTransfer("wire", null, "roof-to-wire leap", 1.5, flourishCount++ % 3 === 1);
      }
      return;
    }

    if (surface === "rail") {
      if (wireSafeHere(x)) {
        beginTransfer("wire", null, "rail-to-wire launch", 1.6, flourishCount++ % 2 === 1);
        return;
      }
      if (inGap || ahead <= WIRE_DROP_LEAD_M + 6) {
        const car = pickCar(null, 0.8, 0.6);
        if (car) {
          beginTransfer("car", car.id, "rail-to-car hop", 1.3, false);
          return;
        }
        if (hasRooftopAt(x) && hasRooftopAt(x + 14) && inGap) {
          beginTransfer("roof", null, "rail-to-roof climb", 1.2, false);
        }
      }
      return;
    }

    // surface === "car"
    const ridden = roofById(ridingId);
    const dwell = ridden ? dwellOf(ridden) : 0;
    if (wireSafeHere(x) && dwell > 0.25) {
      beginTransfer("wire", null, "car-to-wire launch", 1.7, flourishCount++ % 2 === 0);
      return;
    }
    if (!ridden || dwell < 0.42) {
      const next = pickCar(ridingId, 0.75, 1.0);
      if (next && (!wireSafeHere(x) || dwell < 0.2)) {
        beginTransfer("car", next.id, "car-to-car hop", 1.35, next.kind === "bus" || next.kind === "truck" ? flourishCount++ % 3 === 0 : false);
        return;
      }
      if (!ridden || dwell <= 0.05) {
        if (wireSafeHere(x)) beginTransfer("wire", null, "car-to-wire launch", 1.7, false);
        else if (hasRooftopAt(x) && hasRooftopAt(x + 10)) beginTransfer("roof", null, "car-to-roof step", 1.2, false);
        else beginTransfer("rail", null, "car-to-rail step", 0.6, false);
      }
    }
  };

  const stepFixed = (dt: number) => {
    simT += dt;
    const cx = carX();

    if (transfer) {
      const tr = transfer;
      tr.age += dt;
      const u = clamp(tr.age / tr.dur, 0, 1);
      const e = smooth(u);
      const tp = targetPoint(tr);
      if (!tp) {
        // Target car vanished (wrapped far away): settle onto the guardrail instead
        tr.target = "rail";
        tr.targetId = null;
      }
      const tgt = targetPoint(tr)!;
      // Interpolate in camera-relative space so a leap never slides out of the window
      // while the world streams past at 28 m/s.
      const cxNow = carX();
      const fromNow = cxNow + tr.fromOff;
      x = fromNow + (tgt.x - fromNow) * e;
      z = tr.fromZ + (tgt.z - tr.fromZ) * e;
      y = tr.fromY + (tgt.y - tr.fromY) * e + Math.sin(Math.PI * u) * tr.arc;
      if (u >= 1) land(tr);
    } else {
      decide();
      if (!transfer) {
        if (surface === "car") {
          const r = roofById(ridingId);
          if (r) {
            const fx = followXOnRoof(r);
            x = fx;
            y = r.roofY;
            z += (r.z - z) * Math.min(1, dt * 9);
            ridingKind = r.kind;
          }
        } else {
          const tx = cx - 0.3;
          x += (tx - x) * Math.min(1, dt * 6) + CAR_SPEED_MPS * dt;
          y = surfaceYOf(surface, x);
          z += (surfaceZOf(surface) - z) * Math.min(1, dt * 9);

          // Light vaults over utility poles while sprinting the wire
          if (surface === "wire") {
            const span = WORLD_RHYTHM.utilityPoleSpacingM;
            const idx = Math.floor((x + 1.2) / span);
            if (idx !== lastPoleIdx) {
              if (lastPoleIdx >= 0 && hopDur <= 0 && wireAhead(x) > 24) {
                hopDur = 0.52;
                hopAge = 0;
                hopHeight = 0.85;
              }
              lastPoleIdx = idx;
            }
          }
        }
        if (hopDur > 0) {
          hopAge += dt;
          if (hopAge >= hopDur) hopDur = 0;
          else y += Math.sin(Math.PI * (hopAge / hopDur)) * hopHeight;
        }
      }
    }
    animTimer += dt;
    buildPose();
  };

  const buildPose = () => {
    let trickAnim: TrickAnim = "run";
    let airborne = false;
    let phase = 0;
    spinPitch = 0;
    if (transfer) {
      const u = clamp(transfer.age / transfer.dur, 0, 1);
      airborne = true;
      phase = u;
      if (transfer.flip && u > 0.12 && u < 0.9) {
        trickAnim = "flip_back";
        spinPitch = -smooth((u - 0.12) / 0.78) * Math.PI * 2;
      } else {
        trickAnim = u < 0.5 ? (transfer.target === "car" && transfer.fromY > y ? "vault" : "launch") : "dive";
        if (transfer.label.includes("drop") && u < 0.5) trickAnim = "vault";
      }
    } else if (hopDur > 0) {
      airborne = true;
      trickAnim = hopAge / hopDur < 0.5 ? "vault" : "dive";
      phase = hopAge / hopDur;
    } else if (surface === "car") {
      trickAnim = "car_surf";
    } else if (surface === "wire") {
      trickAnim = "grind_wire";
    } else if (surface === "rail") {
      trickAnim = "run";
    } else {
      trickAnim = "run";
    }
    lastAnim = trickAnim;

    let sparkKind: SparkKind = "none";
    if (!airborne) {
      if (surface === "wire") sparkKind = "electric";
      else if (surface === "car") sparkKind = "gold";
    }

    const cx = carX();
    pose = {
      worldX: x,
      xOffset: x - cx,
      y,
      z,
      track: trackOf(surface),
      action: airborne ? "vault" : surface === "car" || surface === "wire" ? "skim" : "run",
      airborne,
      phase,
      trickAnim,
      trickPhase: phase,
      spinPitch,
      spinRoll: 0,
      spinYaw: 0,
      sparkKind,
      auraIntensity: 0,
      auraColor: 0xdfefff,
      burstCount: 0,
      burstColor: 0xffffff,
      onVehicleRoof: surface === "car" && !transfer,
      ridingVehicleId: surface === "car" && !transfer ? ridingId : null,
      ridingCarKind: surface === "car" && !transfer ? ridingKind : null
    };
  };

  const reset = () => {
    simT = 0;
    surface = "wire";
    x = -0.3;
    y = getPowerlineY(x);
    z = TRACKS.powerline.z;
    ridingId = null;
    ridingKind = null;
    transfer = null;
    hopDur = 0;
    lastPoleIdx = -1;
    roofVisitUntilX = -1;
    nextRoofVisitX = ROOF_VISIT_EVERY_M;
    flourishCount = 0;
    animTimer = 0;
    events = [];
    buildPose();
  };
  reset();

  return {
    advanceTo(t, roofsAt, onLand) {
      const target = Math.max(0, t);
      if (target < simT - 1e-6) reset();
      landCb = onLand ?? null;
      // Fixed-step integration keeps ?t= / advanceTo() fully deterministic.
      while (simT + FIXED_DT <= target + 1e-9) {
        roofs = roofsAt(simT + FIXED_DT);
        stepFixed(FIXED_DT);
      }
      const rem = target - simT;
      if (rem > 1e-6) {
        roofs = roofsAt(target);
        stepFixed(rem);
      } else {
        roofs = roofsAt(simT);
        buildPose();
      }
      landCb = null;
      return pose;
    },
    getPose: () => pose,
    getSurface: () => surface,
    getEvents: () => events,
    reset
  };
}

/** Debug HUD snapshot kept for tooling compatibility (no HUD is rendered). */
export function ambientHud(pose: StickmanPose, surface: AmbientSurface): ComboHudSnapshot {
  const zone = getZoneAt(pose.worldX);
  const wire = getTrackGapWarning(pose.worldX, "powerline");
  const roof = getTrackGapWarning(pose.worldX, "rooftop");
  const pill = (w: { gapActive: boolean; endingSoon: boolean }) => (w.gapActive ? "gap" : w.endingSoon ? "warning" : "active");
  return {
    activeTricks: [],
    basePoints: 0,
    multiplier: 0,
    currentTotal: 0,
    score: 0,
    bestCombo: 0,
    specialMeter: 0,
    specialReady: false,
    specialActive: false,
    graceRatio: 0,
    manualActive: false,
    manualRatio: 0,
    bankedBanner: null,
    nearbyVehicleLabel: null,
    trackLabel: surface === "car" ? "CAR ROOF" : pose.track.toUpperCase(),
    zoneId: zone.id,
    zoneLabel: zone.label,
    zoneColor: zone.accentColor,
    distanceM: Math.max(0, Math.floor(pose.worldX)),
    trackStatus: { powerline: pill(wire), rooftop: pill(roof), guardrail: "active" },
    hazardBanner: null,
    wipedOut: false,
    wipeoutReason: null,
    wipeoutFlashAlpha: 0,
    comboLostOnWipeout: false,
    carStatus: surface === "car" ? "riding" : "none",
    carStatusLabel: null,
    ridingVehicleId: pose.ridingVehicleId
  };
}

export function ambientLoopInfo(worldX: number) {
  return { wrapped: wrapRouteX(worldX), cycle: ROUTE_CYCLE_M, lastAnimHack: null as AutopilotPose | null };
}
