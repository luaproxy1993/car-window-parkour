import * as THREE from "three";
import {
  CAR_SPEED_MPS,
  ROAD_DATUM_Y,
  SECTION_SEED,
  TRACKS,
  createSeededRng
} from "../layout/suburbanLayout";
import { VoxelGrid, jitterColor, shadeColor } from "../voxels/VoxelGrid";
import {
  buildGreedyVoxelMesh,
  createVoxelMaterial,
  type VoxelMeshStats
} from "../voxels/greedyMesher";

/**
 * Pure-code micro-voxel highway traffic passing outside the car window.
 *
 * Local vehicle axes: +X = direction of travel (same direction as our car),
 * +Z = side facing the camera, Y = up. Voxel size 0.10 m.
 *
 * Traffic lives in its own scene that is composited AFTER the depth-aware
 * shutter blur pass: a vehicle travelling with us at 22–34 m/s has only
 * ~4–6 m/s relative speed, so it stays crisp while the stationary barrier and
 * road keep their strong 28 m/s streak.
 */

export type VehicleKind =
  | "boxTruck"
  | "sedanSilver"
  | "sedanNavy"
  | "sedanRed"
  | "sedanTeal"
  | "suv"
  | "van"
  | "coachBus";

export interface TallVehicleHit {
  readonly kind: "boxTruck" | "coachBus";
  readonly worldX: number;
  readonly roofY: number;
  readonly z: number;
  readonly halfLength: number;
  readonly speedMps: number;
}

/** Stage 5: every passing vehicle is a real landable roof platform. */
export type CarRoofKind = "sedan" | "suv" | "van" | "truck" | "bus";

export interface VehicleRoofBounds {
  readonly id: string;
  readonly kind: CarRoofKind;
  /** Live world-X extents of the landable roof (cabin roof / cargo box / bus roof). */
  readonly xMin: number;
  readonly xMax: number;
  /** Live world-Y of the rendered roof top, including the current suspension dip. */
  readonly roofY: number;
  readonly centerX: number;
  readonly z: number;
  readonly speedMps: number;
  readonly lane: "overtake" | "cruise";
  /** Current suspension dip (<= 0 while compressed). */
  readonly dipY: number;
}

export interface TrafficAssetSummary {
  readonly kind: VehicleKind;
  readonly voxelSize: number;
  readonly voxels: number;
  readonly triangles: number;
  readonly vertices: number;
  readonly instances: number;
  readonly speedMps: number;
  readonly laneZ: number;
}

export interface TrafficSystem {
  readonly scene: THREE.Scene;
  readonly stats: Record<VehicleKind, TrafficAssetSummary>;
  update(t: number, carX: number): void;
  getNearbyTallVehicle(worldX: number, maxDistX?: number): TallVehicleHit | null;
  /** Live roof bounds for every active vehicle (sorted by centerX). */
  getVehicleRoofs(): VehicleRoofBounds[];
  getVehicleRoofById(id: string): VehicleRoofBounds | null;
  /** Subtle suspension dip when the stickman lands on / jumps off a roof. */
  triggerVehicleBounce(id: string, strength?: number): void;
}

const VS = 0.1;

const C = {
  tire: 0x1b1c1f,
  tireSide: 0x26282c,
  rim: 0xb9c0c7,
  rimDark: 0x5d646c,
  glass: 0x1d2b3c,
  glassSheen: 0x6f9cc4,
  glassMid: 0x34506c,
  headlight: 0xfff4d2,
  tail: 0xd8261e,
  tailDark: 0x8e1a15,
  bumper: 0x2c2f34,
  trim: 0x23262b,
  mirror: 0x2a2d32,
  plate: 0xf1f1ea,
  marker: 0xffb13b
} as const;

interface Built {
  geometry: THREE.BufferGeometry;
  stats: VoxelMeshStats;
}

/** Wheel: tyre disc in the X/Y plane, thickness along Z, alloy rim + hub. */
function addWheel(g: VoxelGrid, cx: number, cz0: number, cz1: number, r: number, cy: number): void {
  for (let z = cz0; z < cz1; z++) {
    const outer = z === cz0 || z === cz1 - 1;
    for (let y = 0; y < cy + r + 1; y++) {
      for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) {
        const dx = x + 0.5 - cx;
        const dy = y + 0.5 - cy;
        const d = Math.hypot(dx, dy);
        if (d > r) continue;
        let col: number = outer ? C.tireSide : C.tire;
        if (d < r * 0.58) {
          // alloy rim with darker spokes
          const ang = Math.atan2(dy, dx);
          const spoke = Math.abs(Math.sin(ang * 2.5)) < 0.35;
          col = d < r * 0.18 ? C.rimDark : spoke ? C.rimDark : C.rim;
        }
        if (y === 0) col = shadeColor(C.tire, 0.8);
        g.set(x, y, z, col);
      }
    }
  }
}

/** Carve a wheel arch opening above a wheel on the outer side faces. */
function carveArch(g: VoxelGrid, cx: number, r: number, cy: number, zSide0: number, zSide1: number, bodyBottom: number): void {
  for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) {
    for (let y = bodyBottom; y < cy + r + 2; y++) {
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - cy;
      if (Math.hypot(dx, dy) < r + 1.0 && y >= bodyBottom) {
        g.clear(x, y, zSide0);
        g.clear(x, y, zSide1);
      }
    }
  }
}

function paintGlass(g: VoxelGrid, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number): void {
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      for (let z = z0; z < z1; z++) {
        if (!g.has(x, y, z)) continue;
        const top = y >= y1 - 1;
        g.set(x, y, z, top ? C.glassSheen : y >= y1 - 2 ? C.glassMid : C.glass);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Sedan
// ---------------------------------------------------------------------------
function makeSedan(paint: number, seed: number): Built {
  const rng = createSeededRng(seed);
  // 46 x 16 x 20 voxels = 4.6 x 1.6 x 2.0 m
  const g = new VoxelGrid(46, 16, 20);
  const z0 = 1;
  const z1 = 19; // body sides at z=1 and z=18
  const dark = shadeColor(paint, 0.78);

  // Lower body with rounded nose / tail
  for (let x = 1; x < 45; x++) {
    let inset = 0;
    if (x <= 2 || x >= 43) inset = 1;
    g.fillBox(x, 3, z0 + inset, x + 1, 9, z1 - inset, paint, rng, 0.02);
  }
  // Hood (front, +X) slightly lower, trunk (rear) deck
  g.fillBox(34, 9, z0 + 1, 44, 10, z1 - 1, paint, rng, 0.02);
  g.fillBox(2, 9, z0 + 1, 11, 10, z1 - 1, paint, rng, 0.02);

  // Cabin: sloped windshield at front, sloped rear window
  for (let y = 9; y < 15; y++) {
    const k = y - 9;
    const front = 33 - k * 2; // windshield rakes back
    const rear = 11 + k * 2; // rear window rakes forward
    if (front - rear < 4) continue;
    g.fillBox(rear, y, z0 + 2, front, y + 1, z1 - 2, paint, rng, 0.015);
  }
  // Roof
  g.fillBox(15, 14, z0 + 3, 29, 15, z1 - 3, shadeColor(paint, 1.04), rng, 0.015);

  // Side glass on both flanks (camera side is +Z => z = z1-3)
  const sideZ: [number, number][] = [
    [z1 - 3, z1 - 2],
    [z0 + 2, z0 + 3]
  ];
  for (const [za, zb] of sideZ) {
    for (let y = 10; y < 14; y++) {
      const k = y - 9;
      const front = 33 - k * 2;
      const rear = 11 + k * 2;
      for (let x = rear; x < front; x++) {
        const pillar = x === 22 || x === 23; // B pillar
        g.set(x, y, za, pillar ? paint : y === 13 ? C.glassSheen : y === 12 ? C.glassMid : C.glass);
        void zb;
      }
    }
  }
  // Windshield & rear window glass
  for (let y = 10; y < 14; y++) {
    const k = y - 9;
    const fx = 33 - k * 2;
    for (let z = z0 + 3; z < z1 - 3; z++) {
      g.set(fx - 1, y, z, y >= 12 ? C.glassSheen : C.glass);
      const rx = 11 + k * 2;
      g.set(rx, y, z, y >= 12 ? C.glassSheen : C.glass);
    }
  }

  // Beltline trim + door seams on camera side
  g.fillBox(4, 8, z1 - 1, 42, 9, z1, dark);
  for (const sx of [14, 23, 32]) {
    for (let y = 4; y < 9; y++) g.set(sx, y, z1 - 1, dark);
  }
  // Door handles
  g.fillBox(18, 7, z1 - 1, 20, 8, z1, C.trim);
  g.fillBox(27, 7, z1 - 1, 29, 8, z1, C.trim);

  // Bumpers
  g.fillBox(0, 3, z0 + 1, 2, 6, z1 - 1, C.bumper);
  g.fillBox(44, 3, z0 + 1, 46, 6, z1 - 1, C.bumper);
  // Headlights (front +X) & tail lights (rear)
  g.fillBox(44, 6, z0 + 2, 45, 8, z0 + 6, C.headlight);
  g.fillBox(44, 6, z1 - 6, 45, 8, z1 - 2, C.headlight);
  g.fillBox(1, 6, z0 + 2, 2, 8, z0 + 6, C.tail);
  g.fillBox(1, 6, z1 - 6, 2, 8, z1 - 2, C.tail);
  // Plate
  g.fillBox(0, 4, 8, 1, 6, 12, C.plate);

  // Side mirrors on front doors
  g.fillBox(31, 9, z1 - 1, 33, 11, z1 + 1, paint);
  g.fillBox(31, 9, 0, 33, 11, z0 + 1, paint);

  // Wheels
  const r = 3.1;
  for (const wx of [10.5, 35.5]) {
    addWheel(g, wx, z1 - 3, z1, r, 3.1);
    addWheel(g, wx, z0, z0 + 3, r, 3.1);
    carveArch(g, wx, r, 3.1, z1 - 1, z0, 3);
  }

  g.scatterWeathering(rng, { jitter: 0.012, grimeHeight: 4, grimeStrength: 0.08, topHighlight: 0.03 });
  return buildGreedyVoxelMesh(g, { voxelSize: VS, origin: [23, 0, 10] });
}

// ---------------------------------------------------------------------------
// SUV / Crossover
// ---------------------------------------------------------------------------
function makeSuv(): Built {
  const rng = createSeededRng(SECTION_SEED + 812);
  // 48 x 19 x 21 = 4.8 x 1.9 x 2.1 m
  const g = new VoxelGrid(48, 19, 21);
  const paint = 0xc9cdd2; // bright silver-grey so the SUV reads apart from roadside foliage
  const z0 = 1;
  const z1 = 20;
  const dark = shadeColor(paint, 0.75);

  for (let x = 1; x < 47; x++) {
    const inset = x <= 2 || x >= 45 ? 1 : 0;
    g.fillBox(x, 4, z0 + inset, x + 1, 11, z1 - inset, paint, rng, 0.02);
  }
  // Lower cladding
  g.fillBox(2, 4, z0, 46, 6, z1, 0x2b2e31);
  g.fillBox(3, 6, z0, 45, 7, z1, 0x2b2e31);

  // Tall cabin, steep rear hatch, raked windshield
  for (let y = 11; y < 18; y++) {
    const k = y - 11;
    const front = 35 - Math.floor(k * 1.4);
    const rear = 4 + Math.floor(k * 0.5);
    g.fillBox(rear, y, z0 + 1, front, y + 1, z1 - 1, paint, rng, 0.015);
  }
  g.fillBox(6, 17, z0 + 2, 31, 18, z1 - 2, shadeColor(paint, 1.04));

  // Side windows: long glass band with pillars
  for (const zs of [z1 - 2, z0 + 1]) {
    for (let y = 12; y < 17; y++) {
      const k = y - 11;
      const front = 35 - Math.floor(k * 1.4);
      const rear = 4 + Math.floor(k * 0.5);
      for (let x = rear + 1; x < front - 1; x++) {
        const pillar = x === 15 || x === 16 || x === 25 || x === 26;
        const tintedRear = x < 15;
        let col: number = y === 16 ? C.glassSheen : y === 15 ? C.glassMid : C.glass;
        if (tintedRear) col = shadeColor(col, 0.72);
        g.set(x, y, zs, pillar ? paint : col);
      }
    }
  }
  // Windshield
  for (let y = 12; y < 17; y++) {
    const fx = 35 - Math.floor((y - 11) * 1.4);
    for (let z = z0 + 2; z < z1 - 2; z++) g.set(fx - 1, y, z, y >= 15 ? C.glassSheen : C.glass);
  }
  // Rear hatch glass
  for (let y = 12; y < 17; y++) {
    const rx = 4 + Math.floor((y - 11) * 0.5);
    for (let z = z0 + 2; z < z1 - 2; z++) g.set(rx, y, z, shadeColor(C.glass, 0.8));
  }

  // Roof rails
  g.fillBox(7, 18, z0 + 2, 30, 19, z0 + 3, 0x3a3f45);
  g.fillBox(7, 18, z1 - 3, 30, 19, z1 - 2, 0x3a3f45);

  // Body crease + door seams
  g.fillBox(4, 9, z1 - 1, 44, 10, z1, dark);
  for (const sx of [17, 27]) for (let y = 6; y < 11; y++) g.set(sx, y, z1 - 1, dark);

  // Bumpers, lights
  g.fillBox(0, 4, z0 + 1, 2, 8, z1 - 1, 0x3a3d42);
  g.fillBox(46, 4, z0 + 1, 48, 8, z1 - 1, 0x3a3d42);
  g.fillBox(46, 8, z0 + 2, 47, 10, z0 + 7, C.headlight);
  g.fillBox(46, 8, z1 - 7, 47, 10, z1 - 2, C.headlight);
  g.fillBox(1, 8, z0 + 2, 2, 11, z0 + 5, C.tail);
  g.fillBox(1, 8, z1 - 5, 2, 11, z1 - 2, C.tail);

  // Mirrors
  g.fillBox(32, 11, z1 - 1, 34, 13, z1 + 1, paint);
  g.fillBox(32, 11, 0, 34, 13, z0 + 1, paint);

  const r = 3.8;
  for (const wx of [11, 37]) {
    addWheel(g, wx, z1 - 3, z1, r, 3.8);
    addWheel(g, wx, z0, z0 + 3, r, 3.8);
    carveArch(g, wx, r, 3.8, z1 - 1, z0, 4);
  }
  g.scatterWeathering(rng, { jitter: 0.012, grimeHeight: 5, grimeStrength: 0.1, topHighlight: 0.03 });
  return buildGreedyVoxelMesh(g, { voxelSize: VS, origin: [24, 0, 10.5] });
}

// ---------------------------------------------------------------------------
// Van
// ---------------------------------------------------------------------------
function makeVan(): Built {
  const rng = createSeededRng(SECTION_SEED + 813);
  // 54 x 24 x 21 = 5.4 x 2.4 x 2.1 m
  const g = new VoxelGrid(54, 24, 21);
  const paint = 0xe9e4d6; // cream white
  const z0 = 1;
  const z1 = 20;

  // Boxy body with short sloped nose
  for (let x = 1; x < 53; x++) {
    const inset = x <= 2 ? 1 : 0;
    g.fillBox(x, 4, z0 + inset, x + 1, 21, z1 - inset, paint, rng, 0.018);
  }
  // Nose slope
  for (let y = 12; y < 21; y++) {
    const cut = Math.floor((y - 12) * 0.6);
    if (cut > 0) g.fillBox(53 - cut, y, z0, 53, y + 1, z1, 0);
  }
  // Roof cap
  g.fillBox(2, 21, z0 + 1, 48, 22, z1 - 1, shadeColor(paint, 1.03));

  // Windshield
  for (let y = 13; y < 20; y++) {
    const cut = Math.floor((y - 12) * 0.6);
    const fx = 52 - cut;
    for (let z = z0 + 2; z < z1 - 2; z++) g.set(fx, y, z, y >= 18 ? C.glassSheen : C.glass);
  }
  // Cab side windows + sliding door window
  for (const zs of [z1 - 1, z0]) {
    for (let y = 14; y < 20; y++) {
      for (let x = 38; x < 49; x++) {
        const cut = Math.floor((y - 12) * 0.6);
        if (x >= 52 - cut) continue;
        g.set(x, y, zs, y >= 18 ? C.glassSheen : y === 17 ? C.glassMid : C.glass);
      }
      for (let x = 24; x < 33; x++) {
        g.set(x, y, zs, y >= 18 ? C.glassSheen : C.glass);
      }
    }
    // Sliding door seam
    for (let y = 5; y < 20; y++) {
      g.set(35, y, zs, 0xb9b4a6);
      g.set(20, y, zs, 0xb9b4a6);
    }
    for (let x = 20; x < 36; x++) g.set(x, 20, zs, 0xb9b4a6);
    // Side stripe
    g.fillBox(3, 10, zs, 50, 12, zs + 1, 0x3d6f9c);
    // Door handle
    g.fillBox(32, 12, zs, 34, 13, zs + 1, C.trim);
  }

  // Roof rack
  g.fillBox(6, 22, z0 + 2, 40, 23, z0 + 3, 0x4a4f55);
  g.fillBox(6, 22, z1 - 3, 40, 23, z1 - 2, 0x4a4f55);
  for (let x = 8; x < 40; x += 7) g.fillBox(x, 22, z0 + 2, x + 1, 23, z1 - 2, 0x4a4f55);

  // Bumpers + lights
  g.fillBox(0, 4, z0 + 1, 2, 7, z1 - 1, 0x3a3d42);
  g.fillBox(52, 3, z0 + 1, 54, 7, z1 - 1, 0x3a3d42);
  g.fillBox(52, 8, z0 + 2, 53, 11, z0 + 6, C.headlight);
  g.fillBox(52, 8, z1 - 6, 53, 11, z1 - 2, C.headlight);
  g.fillBox(1, 9, z0 + 1, 2, 15, z0 + 3, C.tail);
  g.fillBox(1, 9, z1 - 3, 2, 15, z1 - 1, C.tail);
  // Rear doors seam
  for (let y = 5; y < 20; y++) g.set(1, y, 10, 0xb9b4a6);

  // Mirrors
  g.fillBox(46, 13, z1 - 1, 48, 16, z1 + 1, 0x2a2d32);
  g.fillBox(46, 13, 0, 48, 16, z0 + 1, 0x2a2d32);

  const r = 3.4;
  for (const wx of [11, 42]) {
    addWheel(g, wx, z1 - 3, z1, r, 3.4);
    addWheel(g, wx, z0, z0 + 3, r, 3.4);
    carveArch(g, wx, r, 3.4, z1 - 1, z0, 4);
  }
  g.scatterWeathering(rng, { jitter: 0.014, grimeHeight: 5, grimeStrength: 0.1, topHighlight: 0.03 });
  return buildGreedyVoxelMesh(g, { voxelSize: VS, origin: [27, 0, 10.5] });
}

// ---------------------------------------------------------------------------
// Box delivery truck
// ---------------------------------------------------------------------------
function makeBoxTruck(): Built {
  const rng = createSeededRng(SECTION_SEED + 814);
  // 74 x 34 x 25 = 7.4 x 3.4 x 2.5 m
  const g = new VoxelGrid(74, 34, 25);
  const cab = 0xe8eaec;
  const box = 0xdfe3e6;
  const z0 = 1;
  const z1 = 24;

  // Chassis frame
  g.fillBox(3, 5, z0 + 4, 71, 8, z1 - 4, 0x2e3136);

  // Cab-over cab at front (+X)
  for (let x = 54; x < 73; x++) {
    g.fillBox(x, 7, z0 + 1, x + 1, 27, z1 - 1, cab, rng, 0.015);
  }
  // Cab roof
  g.fillBox(55, 27, z0 + 2, 72, 28, z1 - 2, shadeColor(cab, 1.03));
  // Windshield
  for (let y = 17; y < 26; y++) {
    for (let z = z0 + 2; z < z1 - 2; z++) g.set(72, y, z, y >= 24 ? C.glassSheen : C.glass);
  }
  for (const zs of [z1 - 2, z0 + 1]) {
    for (let y = 17; y < 26; y++) {
      for (let x = 60; x < 72; x++) {
        const pillar = x === 65;
        g.set(x, y, zs, pillar ? cab : y >= 24 ? C.glassSheen : y === 23 ? C.glassMid : C.glass);
      }
    }
    // Cab door seam
    for (let y = 8; y < 17; y++) g.set(60, y, zs, 0xb4b8bc);
    g.fillBox(62, 14, zs, 64, 15, zs + 1, C.trim);
  }
  // Front bumper, grille, headlights
  g.fillBox(72, 6, z0 + 1, 74, 10, z1 - 1, 0x3a3d42);
  g.fillBox(73, 11, z0 + 5, 74, 15, z1 - 5, 0x4a4f55);
  g.fillBox(73, 10, z0 + 2, 74, 13, z0 + 5, C.headlight);
  g.fillBox(73, 10, z1 - 5, 74, 13, z1 - 2, C.headlight);
  // Cab mirrors on arms
  g.fillBox(70, 18, z1 - 1, 72, 24, z1 + 1, 0x2a2d32);
  g.fillBox(70, 18, 0, 72, 24, z0 + 1, 0x2a2d32);

  // Cargo box with corrugated vertical ribs
  for (let x = 1; x < 53; x++) {
    const rib = x % 3 === 0;
    const col = rib ? shadeColor(box, 0.93) : box;
    g.fillBox(x, 9, z0, x + 1, 33, z1, col, rng, 0.012);
  }
  g.fillBox(1, 33, z0, 53, 34, z1, shadeColor(box, 1.03));
  // Logistics stripes (blue + orange) on both sides
  for (const zs of [z1 - 1, z0]) {
    for (let x = 2; x < 52; x++) {
      const rib = x % 3 === 0;
      g.fillBox(x, 20, zs, x + 1, 23, zs + 1, rib ? shadeColor(0x2b66ad, 0.92) : 0x2b66ad);
      g.fillBox(x, 18, zs, x + 1, 20, zs + 1, rib ? shadeColor(0xe5812f, 0.92) : 0xe5812f);
    }
    // Side marker lights
    for (const mx of [6, 26, 46]) g.fillBox(mx, 10, zs, mx + 1, 11, zs + 1, C.marker);
  }
  // Rear roll-up door seams + tail lights + mudflaps
  for (let y = 11; y < 32; y += 3) g.fillBox(0, y, z0 + 1, 1, y + 1, z1 - 1, 0xb9bec2);
  g.fillBox(0, 9, z0 + 1, 1, 32, z0 + 2, 0x8d9399);
  g.fillBox(0, 9, z1 - 2, 1, 32, z1 - 1, 0x8d9399);
  g.fillBox(0, 6, z0 + 2, 1, 8, z0 + 6, C.tail);
  g.fillBox(0, 6, z1 - 6, 1, 8, z1 - 2, C.tail);
  g.fillBox(0, 5, 10, 1, 7, 15, C.plate);
  // Mudflaps behind rear wheels
  g.fillBox(3, 1, z0, 4, 6, z0 + 4, 0x1d1f22);
  g.fillBox(3, 1, z1 - 4, 4, 6, z1, 0x1d1f22);
  // Rear underrun bar
  g.fillBox(1, 4, z0 + 3, 3, 5, z1 - 3, 0x6b7178);

  // Wheels: front single, rear dual
  const r = 4.4;
  addWheel(g, 63, z1 - 3, z1, r, 4.4);
  addWheel(g, 63, z0, z0 + 3, r, 4.4);
  addWheel(g, 14, z1 - 5, z1, r, 4.4);
  addWheel(g, 14, z0, z0 + 5, r, 4.4);
  // Wheel arches on cargo underside aren't visible; darken cab wheel well
  carveArch(g, 63, r, 4.4, z1 - 2, z0 + 1, 7);

  g.scatterWeathering(rng, { jitter: 0.012, grimeHeight: 8, grimeStrength: 0.1, topHighlight: 0.025 });
  return buildGreedyVoxelMesh(g, { voxelSize: VS, origin: [37, 0, 12.5] });
}

// ---------------------------------------------------------------------------
// Coach bus
// ---------------------------------------------------------------------------
function makeCoachBus(): Built {
  const rng = createSeededRng(SECTION_SEED + 815);
  // 112 x 34 x 26 = 11.2 x 3.4 x 2.6 m
  const g = new VoxelGrid(112, 34, 26);
  const body = 0xe4e8ea;
  const z0 = 1;
  const z1 = 25;

  for (let x = 1; x < 111; x++) {
    const inset = x <= 2 || x >= 109 ? 1 : 0;
    g.fillBox(x, 5, z0 + inset, x + 1, 32, z1 - inset, body, rng, 0.012);
  }
  // Rounded roof edges
  g.fillBox(3, 32, z0 + 1, 109, 33, z1 - 1, shadeColor(body, 1.03));
  g.fillBox(5, 33, z0 + 3, 107, 34, z1 - 3, shadeColor(body, 1.05));

  // Panoramic dark side windows
  for (const zs of [z1 - 1, z0]) {
    for (let y = 20; y < 30; y++) {
      for (let x = 6; x < 104; x++) {
        const pillar = (x - 6) % 12 === 0 || (x - 6) % 12 === 1;
        let col: number = y >= 28 ? C.glassSheen : y >= 26 ? C.glassMid : C.glass;
        if (pillar) col = 0x2a2e33;
        g.set(x, y, zs, col);
      }
    }
    // Lower skirt dark band + stripe
    g.fillBox(2, 5, zs, 110, 9, zs + 1, 0x343a42);
    g.fillBox(2, 13, zs, 110, 15, zs + 1, 0x2f6ea8);
    g.fillBox(2, 15, zs, 110, 16, zs + 1, 0xd8a23a);
    // Luggage bay seams
    for (const sx of [22, 40, 58, 76]) for (let y = 9; y < 13; y++) g.set(sx, y, zs, 0xa9aeb2);
  }
  // Passenger door near front on camera side
  for (let y = 6; y < 29; y++) {
    g.set(92, y, z1 - 1, 0x8e959b);
    g.set(101, y, z1 - 1, 0x8e959b);
  }
  for (let y = 12; y < 28; y++) for (let x = 93; x < 101; x++) g.set(x, y, z1 - 1, y >= 27 ? C.glassSheen : C.glass);

  // Front windshield (large, slightly raked)
  for (let y = 15; y < 30; y++) {
    for (let z = z0 + 2; z < z1 - 2; z++) g.set(110, y, z, y >= 28 ? C.glassSheen : C.glass);
  }
  // Destination display
  g.fillBox(110, 30, z0 + 5, 111, 32, z1 - 5, 0x1a1d22);
  g.fillBox(110, 30, z0 + 7, 111, 31, z1 - 7, 0xf0b44a);
  // Rear window
  for (let y = 21; y < 29; y++) for (let z = z0 + 3; z < z1 - 3; z++) g.set(1, y, z, C.glass);

  // Bumpers + lights
  g.fillBox(110, 5, z0 + 1, 112, 9, z1 - 1, 0x3a3d42);
  g.fillBox(0, 5, z0 + 1, 2, 9, z1 - 1, 0x3a3d42);
  g.fillBox(110, 10, z0 + 2, 112, 13, z0 + 6, C.headlight);
  g.fillBox(110, 10, z1 - 6, 112, 13, z1 - 2, C.headlight);
  g.fillBox(0, 10, z0 + 2, 1, 14, z0 + 5, C.tail);
  g.fillBox(0, 10, z1 - 5, 1, 14, z1 - 2, C.tail);

  // Mirrors
  g.fillBox(107, 20, z1 - 1, 109, 27, z1 + 1, 0x2a2d32);
  g.fillBox(107, 20, 0, 109, 27, z0 + 1, 0x2a2d32);

  // Rooftop AC pods
  for (const ax of [28, 70]) {
    g.fillBox(ax, 33, z0 + 5, ax + 16, 34, z1 - 5, 0xc9ced2, rng, 0.02);
    for (let x = ax + 3; x < ax + 13; x += 3) g.fillBox(x, 33, z0 + 7, x + 1, 34, z1 - 7, 0x8b9299);
  }

  const r = 4.6;
  addWheel(g, 92, z1 - 3, z1, r, 4.6);
  addWheel(g, 92, z0, z0 + 3, r, 4.6);
  addWheel(g, 22, z1 - 5, z1, r, 4.6);
  addWheel(g, 22, z0, z0 + 5, r, 4.6);
  carveArch(g, 92, r, 4.6, z1 - 1, z0, 5);
  carveArch(g, 22, r, 4.6, z1 - 1, z0, 5);

  g.scatterWeathering(rng, { jitter: 0.01, grimeHeight: 7, grimeStrength: 0.1, topHighlight: 0.025 });
  return buildGreedyVoxelMesh(g, { voxelSize: VS, origin: [56, 0, 13] });
}

// ---------------------------------------------------------------------------
// Traffic choreography (22 active micro-voxel vehicles on a tight 132m cycle)
// ---------------------------------------------------------------------------
interface TrafficEntry {
  id?: string;
  kind: VehicleKind;
  /** Relative X (vehicle centre minus car X) at t = 0 */
  relAtZero: number;
  speedMps: number;
  laneZ: number;
  lengthM: number;
  roofY?: number;
}

/**
 * Two frontage lanes beyond the Jersey barrier / W-beam / delineators:
 * - overtaking lane (34.5 m/s, relative +6.5 m/s) nearer the barrier
 * - cruising lane (22.0 m/s, relative -6.0 m/s) farther out with box trucks & coach buses
 * Depth-composited in motionBlurPass so the near Jersey barrier cleanly occludes lower tires.
 */
const LANE_OVERTAKE_Z = -9.4;
const LANE_CRUISE_Z = -11.1;

const SCHEDULE: readonly TrafficEntry[] = [
  // Overtaking lane — 11 vehicles @ 34.5 m/s (rel +6.5 m/s)
  { kind: "sedanSilver", relAtZero: -60.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.6 },
  { kind: "sedanRed",    relAtZero: -48.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.6 },
  { kind: "suv",         relAtZero: -36.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.8 },
  { kind: "sedanNavy",   relAtZero: -24.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.6 },
  { kind: "sedanTeal",   relAtZero: -12.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.6 },
  { kind: "sedanSilver", relAtZero:  -1.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.6 },
  { kind: "van",         relAtZero:  11.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 5.4 },
  { kind: "sedanRed",    relAtZero:  23.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.6 },
  { kind: "sedanNavy",   relAtZero:  35.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.6 },
  { kind: "suv",         relAtZero:  47.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.8 },
  { kind: "sedanTeal",   relAtZero:  59.0, speedMps: 34.5, laneZ: LANE_OVERTAKE_Z, lengthM: 4.6 },

  // Cruising lane — 11 vehicles @ 22.0 m/s (rel -6.0 m/s) with interactive tall roofs
  { kind: "boxTruck",    relAtZero: -60.0, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 7.4,  roofY: 3.42 },
  { kind: "suv",         relAtZero: -48.0, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 4.8 },
  { kind: "van",         relAtZero: -36.0, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 5.4 },
  { kind: "coachBus",    relAtZero: -21.0, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 11.2, roofY: 3.45 },
  { kind: "sedanSilver", relAtZero:  -8.0, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 4.6 },
  { kind: "boxTruck",    relAtZero:   3.5, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 7.4,  roofY: 3.42 },
  { kind: "van",         relAtZero:  15.5, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 5.4 },
  { kind: "coachBus",    relAtZero:  28.5, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 11.2, roofY: 3.45 },
  { kind: "sedanTeal",   relAtZero:  41.5, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 4.6 },
  { kind: "boxTruck",    relAtZero:  52.5, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 7.4,  roofY: 3.42 },
  { kind: "suv",         relAtZero:  62.5, speedMps: 22.0, laneZ: LANE_CRUISE_Z, lengthM: 4.8 }
];

const WRAP_SPAN = 132;

/**
 * Landable roof geometry per vehicle kind, measured from the voxel models
 * (voxel size 0.10m, local origin at vehicle centre). localMinX/localMaxX are the
 * flat roof extents; roofTopY is the rendered top surface of that roof.
 */
const ROOF_GEOMETRY: Record<VehicleKind, { kind: CarRoofKind; localMinX: number; localMaxX: number; roofTopY: number }> = {
  sedanSilver: { kind: "sedan", localMinX: -0.8, localMaxX: 0.6, roofTopY: 1.5 },
  sedanNavy: { kind: "sedan", localMinX: -0.8, localMaxX: 0.6, roofTopY: 1.5 },
  sedanRed: { kind: "sedan", localMinX: -0.8, localMaxX: 0.6, roofTopY: 1.5 },
  sedanTeal: { kind: "sedan", localMinX: -0.8, localMaxX: 0.6, roofTopY: 1.5 },
  suv: { kind: "suv", localMinX: -1.8, localMaxX: 0.7, roofTopY: 1.8 },
  van: { kind: "van", localMinX: -2.5, localMaxX: 2.1, roofTopY: 2.2 },
  boxTruck: { kind: "truck", localMinX: -3.6, localMaxX: 1.6, roofTopY: 3.4 },
  coachBus: { kind: "bus", localMinX: -5.1, localMaxX: 5.1, roofTopY: 3.4 }
};

SCHEDULE.forEach((e, i) => {
  e.id = "veh-" + i;
});

interface BounceState {
  amp: number;
  age: number;
}

export function buildTraffic(): TrafficSystem {
  const scene = new THREE.Scene();
  scene.name = "MicroVoxelTraffic";

  // Match world lighting so vehicles share the Teardown afternoon sun response
  const hemi = new THREE.HemisphereLight(0x9ad0ff, 0x8f8878, 1.24);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff3da, 3.15);
  scene.add(sun);
  scene.add(sun.target);
  const bounce = new THREE.DirectionalLight(0xb5dcff, 0.52);
  bounce.position.set(-28, 16, -24);
  scene.add(bounce);

  const built: Record<VehicleKind, Built> = {
    boxTruck: makeBoxTruck(),
    sedanSilver: makeSedan(0xbcc2c9, SECTION_SEED + 821),
    sedanNavy: makeSedan(0x223a66, SECTION_SEED + 822),
    sedanRed: makeSedan(0xa8342c, SECTION_SEED + 823),
    sedanTeal: makeSedan(0x247a7c, SECTION_SEED + 824),
    suv: makeSuv(),
    van: makeVan(),
    coachBus: makeCoachBus()
  };

  const paintMat = createVoxelMaterial({ roughness: 0.42, metalness: 0.18 });
  const utilMat = createVoxelMaterial({ roughness: 0.62, metalness: 0.06 });

  const byKind = new Map<VehicleKind, TrafficEntry[]>();
  for (const e of SCHEDULE) {
    const list = byKind.get(e.kind) ?? [];
    list.push(e);
    byKind.set(e.kind, list);
  }

  const meshes = new Map<VehicleKind, THREE.InstancedMesh>();
  const shadows = new Map<VehicleKind, THREE.InstancedMesh>();
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x05070a,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });

  for (const [kind, list] of byKind) {
    const mat = kind === "boxTruck" || kind === "van" ? utilMat : paintMat;
    const mesh = new THREE.InstancedMesh(built[kind].geometry, mat, list.length);
    mesh.frustumCulled = false;
    scene.add(mesh);
    meshes.set(kind, mesh);

    const len = list[0].lengthM;
    const sg = new THREE.PlaneGeometry(len * 0.96, 1.9);
    sg.rotateX(-Math.PI / 2);
    const sm = new THREE.InstancedMesh(sg, shadowMat, list.length);
    sm.frustumCulled = false;
    sm.renderOrder = -1;
    scene.add(sm);
    shadows.set(kind, sm);
  }

  const dummy = new THREE.Object3D();
  let lastT = 0;
  let lastCarX = 0;
  const bounces = new Map<string, BounceState>();

  const bounceDip = (id: string): number => {
    const b = bounces.get(id);
    if (!b) return 0;
    // Damped suspension: quick compression, soft rebound, settled within ~0.6s
    return -b.amp * Math.exp(-b.age * 6.2) * Math.cos(b.age * 15.0);
  };

  const computeRelX = (e: TrafficEntry, t: number, carX: number): number => {
    let rel = e.relAtZero + e.speedMps * t - carX;
    rel = ((((rel + WRAP_SPAN / 2) % WRAP_SPAN) + WRAP_SPAN) % WRAP_SPAN) - WRAP_SPAN / 2;
    return rel;
  };

  const update = (t: number, carX: number) => {
    const dtSim = Math.max(0, Math.min(0.1, t - lastT));
    lastT = t;
    lastCarX = carX;
    for (const [id, b] of bounces) {
      b.age += dtSim;
      if (b.age > 0.9) bounces.delete(id);
    }

    const sunDir = new THREE.Vector3(0.58, 0.54, 0.61).normalize();
    sun.position.set(carX + sunDir.x * 68, sunDir.y * 68, -16 + sunDir.z * 68);
    sun.target.position.set(carX, 2.5, -20);
    sun.target.updateMatrixWorld();

    for (const [kind, list] of byKind) {
      const mesh = meshes.get(kind)!;
      const sm = shadows.get(kind)!;
      list.forEach((e, i) => {
        const rel = computeRelX(e, t, carX);
        const wx = carX + rel;
        dummy.position.set(wx, ROAD_DATUM_Y + bounceDip(e.id!), e.laneZ);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);

        dummy.position.set(wx, ROAD_DATUM_Y + 0.015, e.laneZ);
        dummy.updateMatrix();
        sm.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      sm.instanceMatrix.needsUpdate = true;
    }
  };

  const getNearbyTallVehicle = (worldX: number, maxDistX = 5.6): TallVehicleHit | null => {
    let best: TallVehicleHit | null = null;
    let bestDist = Infinity;
    for (const e of SCHEDULE) {
      if (e.kind !== "boxTruck" && e.kind !== "coachBus") continue;
      const wx = lastCarX + computeRelX(e, lastT, lastCarX);
      const halfLen = e.lengthM * 0.5;
      const dist = Math.max(0, Math.abs(wx - worldX) - halfLen * 0.65);
      if (dist <= maxDistX && dist < bestDist) {
        bestDist = dist;
        best = {
          kind: e.kind,
          worldX: wx,
          roofY: e.roofY ?? 3.42,
          z: e.laneZ,
          halfLength: halfLen,
          speedMps: e.speedMps
        };
      }
    }
    return best;
  };

  const roofFor = (e: TrafficEntry): VehicleRoofBounds => {
    const geo = ROOF_GEOMETRY[e.kind];
    const wx = lastCarX + computeRelX(e, lastT, lastCarX);
    const dip = bounceDip(e.id!);
    return {
      id: e.id!,
      kind: geo.kind,
      xMin: wx + geo.localMinX,
      xMax: wx + geo.localMaxX,
      roofY: ROAD_DATUM_Y + geo.roofTopY + dip,
      centerX: wx,
      z: e.laneZ,
      speedMps: e.speedMps,
      lane: e.laneZ === LANE_OVERTAKE_Z ? "overtake" : "cruise",
      dipY: dip
    };
  };

  const getVehicleRoofs = (): VehicleRoofBounds[] =>
    SCHEDULE.map(roofFor).sort((a, b) => a.centerX - b.centerX);

  const getVehicleRoofById = (id: string): VehicleRoofBounds | null => {
    const e = SCHEDULE.find((v) => v.id === id);
    return e ? roofFor(e) : null;
  };

  const triggerVehicleBounce = (id: string, strength = 1) => {
    const amp = 0.085 * Math.max(0.3, Math.min(1.6, strength));
    const prev = bounces.get(id);
    bounces.set(id, { amp: Math.max(amp, prev ? prev.amp * 0.6 : 0), age: 0 });
  };

  update(0, 0);

  const stats = {} as Record<VehicleKind, TrafficAssetSummary>;
  (Object.keys(built) as VehicleKind[]).forEach((kind) => {
    const list = byKind.get(kind) ?? [];
    const b = built[kind];
    stats[kind] = {
      kind,
      voxelSize: b.stats.voxelSize,
      voxels: b.stats.voxels,
      triangles: b.stats.triangles,
      vertices: b.stats.vertices,
      instances: list.length,
      speedMps: list[0]?.speedMps ?? 0,
      laneZ: list[0]?.laneZ ?? LANE_CRUISE_Z
    };
  });

  void TRACKS;
  void CAR_SPEED_MPS;
  return { scene, stats, update, getNearbyTallVehicle, getVehicleRoofs, getVehicleRoofById, triggerVehicleBounce };
}
