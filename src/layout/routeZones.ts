/**
 * Single source of truth for the 1280m repeating multi-zone macro-route & track gaps.
 * Drives BOTH 3D world geometry (powerlines, buildings, foliage, terrain/river, sparse landmarks)
 * AND gameplay collision / lookahead warnings / wipeout detection.
 *
 * Units: metres (m) along +X. At CAR_SPEED_MPS = 28 m/s, one 1280m loop takes ~45.7s.
 */
import type { TrackId } from "./suburbanLayout";

export const ROUTE_CYCLE_M = 1280.0;

export type ZoneId = "suburbs" | "commercial" | "countryside" | "bridge";

export interface RouteZoneInfo {
  readonly id: ZoneId;
  readonly label: string;
  readonly accentColor: string;
  readonly startM: number;
  readonly endM: number;
}

export interface TrackInterval {
  readonly startM: number;
  readonly endM: number;
}

export interface TrackGapWarning {
  readonly endingSoon: boolean;
  readonly metersLeft: number;
  readonly gapActive: boolean;
}

export interface WireEndpoint {
  readonly x: number;
  readonly kind: "end" | "start";
}

export interface WireActiveSegment {
  readonly startX: number;
  readonly endX: number;
}

export const ROUTE_ZONES: readonly RouteZoneInfo[] = [
  {
    id: "suburbs",
    label: "SUBURBS",
    accentColor: "#4ade80",
    startM: 0,
    endM: 360
  },
  {
    id: "commercial",
    label: "COMMERCIAL",
    accentColor: "#fbbf24",
    startM: 360,
    endM: 660
  },
  {
    id: "countryside",
    label: "COUNTRYSIDE",
    accentColor: "#a3e635",
    startM: 660,
    endM: 960
  },
  {
    id: "bridge",
    label: "RIVER BRIDGE",
    accentColor: "#38bdf8",
    startM: 960,
    endM: 1280
  }
] as const;

/** Powerline gap intervals in [0, ROUTE_CYCLE_M): real empty sky, no wires! */
export const POWERLINE_GAPS: readonly TrackInterval[] = [
  { startM: 210, endM: 295 }, // Zone 1 first thrilling wire-break (~7.5s from start)
  { startM: 450, endM: 560 }, // Zone 2 underground commercial strip & overpass break
  { startM: 900, endM: 1210 } // Zone 3->4 countryside approach & entire River Bridge
] as const;

/** Active contiguous powerline segments within one 1280m cycle */
export const POWERLINE_ACTIVE_SEGMENTS: readonly TrackInterval[] = [
  { startM: 0, endM: 210 },
  { startM: 295, endM: 450 },
  { startM: 560, endM: 900 },
  { startM: 1210, endM: 1280 }
] as const;

/** Rooftop gap intervals in [0, ROUTE_CYCLE_M): open countryside + river bridge */
export const ROOFTOP_GAPS: readonly TrackInterval[] = [
  { startM: 665, endM: 1220 } // Zone 3 countryside (665-955m) + Zone 4 river bridge (955-1220m)
] as const;

/** River water & steel truss bridge span */
export const RIVER_BRIDGE_SPAN: TrackInterval = {
  startM: 960,
  endM: 1220
};

/** Wrap any worldX cleanly into [0, ROUTE_CYCLE_M) */
export function wrapRouteX(worldX: number): number {
  const m = worldX % ROUTE_CYCLE_M;
  return m < 0 ? m + ROUTE_CYCLE_M : m;
}

/** Active biome zone at worldX */
export function getZoneAt(worldX: number): RouteZoneInfo {
  const x = wrapRouteX(worldX);
  for (const z of ROUTE_ZONES) {
    if (x >= z.startM && x < z.endM) return z;
  }
  return ROUTE_ZONES[0];
}

function isInAnyInterval(xWrapped: number, intervals: readonly TrackInterval[]): boolean {
  for (const iv of intervals) {
    if (xWrapped >= iv.startM && xWrapped < iv.endM) return true;
  }
  return false;
}

/** True when catenary powerlines exist overhead at worldX */
export function hasPowerlineAt(worldX: number): boolean {
  return !isInAnyInterval(wrapRouteX(worldX), POWERLINE_GAPS);
}

/** True when runnable suburban/commercial rooftops exist at worldX */
export function hasRooftopAt(worldX: number): boolean {
  return !isInAnyInterval(wrapRouteX(worldX), ROOFTOP_GAPS);
}

/** True when a given track has a solid runnable surface at worldX */
export function hasTrackSurfaceAt(worldX: number, track: TrackId): boolean {
  if (track === "guardrail") return true;
  if (track === "powerline") return hasPowerlineAt(worldX);
  return hasRooftopAt(worldX);
}

/** True when worldX is over the shimmering river channel */
export function isRiverAt(worldX: number): boolean {
  const x = wrapRouteX(worldX);
  return x >= RIVER_BRIDGE_SPAN.startM && x < RIVER_BRIDGE_SPAN.endM;
}

/**
 * Forward lookahead warning for a track at worldX.
 * - gapActive: track is currently absent right here
 * - metersLeft: forward distance in metres until the next gap starts (0 if gapActive, Infinity for guardrail)
 * - endingSoon: true when within 60m of a gap start
 */
export function getTrackGapWarning(worldX: number, track: TrackId): TrackGapWarning {
  if (track === "guardrail") {
    return { endingSoon: false, metersLeft: Infinity, gapActive: false };
  }
  const gaps = track === "powerline" ? POWERLINE_GAPS : ROOFTOP_GAPS;
  const x = wrapRouteX(worldX);

  if (isInAnyInterval(x, gaps)) {
    return { endingSoon: false, metersLeft: 0, gapActive: true };
  }

  let bestDist = Infinity;
  for (const iv of gaps) {
    const d = iv.startM >= x ? iv.startM - x : ROUTE_CYCLE_M - x + iv.startM;
    if (d < bestDist) bestDist = d;
  }

  return {
    endingSoon: bestDist <= 60.0,
    metersLeft: bestDist,
    gapActive: false
  };
}

/**
 * Returns exact worldX positions of red-and-white terminal pylons (wire gap starts & ends)
 * inside [minX, maxX].
 */
export function getWireEndpointsInRange(minX: number, maxX: number): WireEndpoint[] {
  const out: WireEndpoint[] = [];
  const firstCycle = Math.floor(minX / ROUTE_CYCLE_M);
  const lastCycle = Math.floor(maxX / ROUTE_CYCLE_M);

  for (let c = firstCycle; c <= lastCycle; c++) {
    const base = c * ROUTE_CYCLE_M;
    for (const gap of POWERLINE_GAPS) {
      const endX = base + gap.startM;
      if (endX >= minX && endX <= maxX) {
        out.push({ x: endX, kind: "end" });
      }
      const startX = base + gap.endM;
      if (startX >= minX && startX <= maxX) {
        out.push({ x: startX, kind: "start" });
      }
    }
  }
  return out;
}

/**
 * Returns exact contiguous active wire segments overlapping [minX, maxX]
 * (merging the 1210..1280 + 0..210 wrap boundary into a single smooth 1210..1490 segment).
 */
export function getWireActiveSegmentsInRange(minX: number, maxX: number): WireActiveSegment[] {
  // Merged canonical segments relative to cycle base (each starts at a wire "start" and ends at a wire "end"):
  //   [-70, 210]  (which is 1210 of prev cycle .. 210 of this cycle -> 280m)
  //   [295, 450]  (155m)
  //   [560, 900]  (340m)
  const canonical: readonly [number, number][] = [
    [-70, 210],
    [295, 450],
    [560, 900]
  ];
  const out: WireActiveSegment[] = [];
  const firstCycle = Math.floor(minX / ROUTE_CYCLE_M) - 1;
  const lastCycle = Math.floor(maxX / ROUTE_CYCLE_M) + 1;

  for (let c = firstCycle; c <= lastCycle; c++) {
    const base = c * ROUTE_CYCLE_M;
    for (const [s, e] of canonical) {
      const segStart = base + s;
      const segEnd = base + e;
      if (segEnd >= minX && segStart <= maxX) {
        out.push({ startX: segStart, endX: segEnd });
      }
    }
  }
  return out;
}
