import * as THREE from "three";
import { ROUTE_CYCLE_M, RIVER_BRIDGE_SPAN } from "../layout/routeZones";
import {
  ROAD_DATUM_Y,
  SECTION_SEED,
  createSeededRng
} from "../layout/suburbanLayout";
import { VoxelGrid, jitterColor, shadeColor } from "../voxels/VoxelGrid";
import {
  buildGreedyVoxelMesh,
  createVoxelMaterial,
  type VoxelMeshStats
} from "../voxels/greedyMesher";

export interface LandmarkAssetSummary {
  readonly greenhouse: VoxelMeshStats & { instances: number };
  readonly farmSilo: VoxelMeshStats & { instances: number };
  readonly windTurbine: VoxelMeshStats & { instances: number };
  readonly bridgeTrussBay: VoxelMeshStats & { instances: number };
  readonly bridgePier: VoxelMeshStats & { instances: number };
  readonly pedestrianOverpass: VoxelMeshStats & { instances: number };
  readonly gasStation: VoxelMeshStats & { instances: number };
  readonly roadsideBillboardA: VoxelMeshStats & { instances: number };
  readonly roadsideBillboardB: VoxelMeshStats & { instances: number };
  readonly waterTower: VoxelMeshStats & { instances: number };
  readonly radioMast: VoxelMeshStats & { instances: number };
  readonly constructionCrane: VoxelMeshStats & { instances: number };
}

export interface LandmarkSystem {
  readonly group: THREE.Group;
  readonly stats: LandmarkAssetSummary;
  update(carX: number, simTime?: number): void;
}

/**
 * 1. Pedestrian Overpass Footbridge (voxelSize = 0.25m)
 * Concrete stairwell towers + blue painted steel safety cage spanning across the side road.
 */
function makePedestrianOverpass() {
  const rng = createSeededRng(SECTION_SEED + 901);
  // 28 x 32 x 44 @ 0.25m => 7.0m wide along X, 8.0m tall, 11.0m span along Z
  const g = new VoxelGrid(28, 32, 44);
  const concrete = 0xc9c5bc;
  const steelBlue = 0x2b6ca8;
  const steelDark = 0x234c75;
  const safetyYellow = 0xe8b52d;

  // Two concrete support piers + stairwells at z = 2..8 and z = 36..42
  for (const zBase of [2, 36]) {
    g.fillBox(10, 0, zBase, 18, 22, zBase + 6, concrete, rng, 0.03);
    // Recessed concrete stair steps climbing from x = 2..10
    for (let s = 0; s < 10; s++) {
      const sy = s * 2;
      g.fillBox(2 + s, sy, zBase + 1, 10, sy + 2, zBase + 5, shadeColor(concrete, 0.92), rng, 0.025);
      // Blue stair handrail
      g.fillBox(2 + s, sy + 2, zBase + 1, 3 + s, sy + 5, zBase + 2, steelBlue);
      g.fillBox(2 + s, sy + 2, zBase + 4, 3 + s, sy + 5, zBase + 5, steelBlue);
    }
    // Concrete landing canopy
    g.fillBox(9, 28, zBase, 19, 30, zBase + 6, shadeColor(steelBlue, 1.08));
  }

  // Main pedestrian deck spanning z = 4..40 at y = 21..23 (5.25m..5.75m clearance!)
  g.fillBox(10, 21, 4, 18, 23, 40, shadeColor(concrete, 0.96), rng, 0.02);
  // Blue steel fascia girder beams on both X sides
  g.fillBox(9, 20, 4, 11, 24, 40, steelBlue, rng, 0.02);
  g.fillBox(17, 20, 4, 19, 24, 40, steelBlue, rng, 0.02);
  // Yellow clearance warning stripe on lower lip
  g.fillBox(9, 20, 14, 10, 21, 30, safetyYellow);
  g.fillBox(18, 20, 14, 19, 21, 30, safetyYellow);

  // Steel safety cage arches & top roof framing along the span
  for (let z = 6; z <= 38; z += 4) {
    g.fillBox(10, 23, z, 11, 30, z + 1, steelDark);
    g.fillBox(17, 23, z, 18, 30, z + 1, steelDark);
    g.fillBox(10, 29, z, 18, 30, z + 1, steelBlue);
  }
  // Longitudinal roof purlins & translucent corrugated roof rib look
  g.fillBox(10, 30, 5, 18, 31, 39, 0xb8d4e8, rng, 0.03);
  g.fillBox(10, 26, 5, 11, 27, 39, steelBlue);
  g.fillBox(17, 26, 5, 18, 27, 39, steelBlue);

  g.scatterWeathering(rng, { jitter: 0.015, grimeHeight: 6, grimeStrength: 0.12, topHighlight: 0.03 });
  return buildGreedyVoxelMesh(g, { voxelSize: 0.25, origin: [14, 0, 22] });
}

/**
 * 2. Roadside Gas Station (voxelSize = 0.25m)
 * Bright teal/orange cantilevered canopy, 3 fuel pump islands, price totem, and glazed mini-mart.
 */
function makeGasStation() {
  const rng = createSeededRng(SECTION_SEED + 902);
  // 52 x 26 x 34 @ 0.25m => 13.0m x 6.5m x 8.5m
  const g = new VoxelGrid(52, 26, 34);
  const teal = 0x1b8f8c;
  const orange = 0xe86c2c;
  const cream = 0xede8dc;
  const concrete = 0xc5c2ba;
  const glass = 0x3b6e8c;
  const glassHi = 0x7cb8d6;

  // Forecourt concrete pad
  g.fillBox(2, 0, 2, 50, 1, 32, concrete, rng, 0.02);

  // Rear mini-mart kiosk (z = 2..14)
  g.fillBox(6, 1, 2, 40, 15, 13, cream, rng, 0.02);
  g.fillBox(5, 14, 1, 41, 17, 14, teal, rng, 0.015);
  g.fillBox(5, 16, 1, 41, 17, 14, orange);
  // Mini-mart front glass windows & entrance
  for (let x = 9; x < 37; x++) {
    if (x === 18 || x === 28) continue;
    for (let y = 3; y < 12; y++) {
      g.set(x, y, 12, y >= 10 ? glassHi : glass);
    }
  }
  // Rooftop AC unit on mini-mart
  g.fillBox(12, 17, 4, 18, 20, 9, 0x9aa2aa, rng, 0.02);

  // Large cantilevered canopy over pump islands (z = 16..30)
  g.fillBox(4, 18, 16, 44, 21, 31, 0xf2f4f5, rng, 0.012);
  // Iconic teal + bright orange fascia band around canopy perimeter
  g.fillBox(3, 18, 15, 45, 21, 17, teal);
  g.fillBox(3, 18, 30, 45, 21, 32, teal);
  g.fillBox(3, 18, 15, 5, 21, 32, teal);
  g.fillBox(43, 18, 15, 45, 21, 32, teal);
  g.fillBox(3, 20, 15, 45, 21, 32, orange);

  // 4 structural canopy pillars + 3 fuel pump islands
  for (const px of [12, 24, 36]) {
    g.fillBox(px - 1, 1, 22, px + 1, 18, 24, 0xd8dce0);
    g.fillBox(px - 1, 1, 22, px + 1, 5, 24, orange);
    // Fuel pump dispensers flanking each pillar
    g.fillBox(px - 3, 1, 21, px - 1, 7, 25, 0xe8ecee);
    g.fillBox(px - 3, 5, 21, px - 1, 7, 25, teal);
    g.fillBox(px + 1, 1, 21, px + 3, 7, 25, 0xe8ecee);
    g.fillBox(px + 1, 5, 21, px + 3, 7, 25, teal);
  }

  // Tall roadside price totem sign on right corner (x = 46..50, z = 25..29)
  g.fillBox(47, 1, 26, 49, 25, 28, 0x3b424c);
  g.fillBox(45, 11, 25, 51, 25, 29, teal);
  g.fillBox(45, 21, 25, 51, 25, 29, orange);
  // Illuminated digital price bars
  g.fillBox(46, 17, 28, 50, 19, 29, 0xffe26a);
  g.fillBox(46, 13, 28, 50, 15, 29, 0x7effb2);

  g.scatterWeathering(rng, { jitter: 0.015, grimeHeight: 4, grimeStrength: 0.1, topHighlight: 0.03 });
  return buildGreedyVoxelMesh(g, { voxelSize: 0.25, origin: [26, 0, 17] });
}

/**
 * 3. Tall Roadside Billboard (voxelSize = 0.22m)
 * Steel monopole + catwalk + vibrant graphic micro-voxel signboard.
 */
function makeRoadsideBillboard(variant: "sunset" | "emerald") {
  const rng = createSeededRng(SECTION_SEED + (variant === "sunset" ? 903 : 904));
  // 38 x 44 x 10 @ 0.22m => 8.36m wide x 9.68m tall
  const g = new VoxelGrid(38, 44, 10);
  const pole = 0x5d646e;
  const frame = 0x262b33;

  // Concrete base + monopole steel column
  g.fillBox(16, 0, 3, 22, 3, 7, 0xb8b5ad, rng, 0.03);
  g.fillBox(17, 3, 4, 21, 26, 6, pole, rng, 0.02);
  // Maintenance catwalk below board
  g.fillBox(4, 23, 6, 34, 24, 9, 0x454c56);
  for (let x = 5; x < 34; x += 6) {
    g.fillBox(x, 24, 8, x + 1, 26, 9, 0x6a727d);
  }

  // Signboard frame (x = 2..36, y = 25..43, z = 4..7)
  g.fillBox(2, 25, 4, 36, 43, 6, frame);
  g.fillBox(2, 25, 6, 36, 26, 7, frame);
  g.fillBox(2, 42, 6, 36, 43, 7, frame);
  g.fillBox(2, 25, 6, 3, 43, 7, frame);
  g.fillBox(35, 25, 6, 36, 43, 7, frame);

  // Graphic artwork face on z = 6
  const bgTop = variant === "sunset" ? 0xf27138 : 0x166b6b;
  const bgBot = variant === "sunset" ? 0x1f7ca8 : 0x25a17a;
  const accent = variant === "sunset" ? 0xffe066 : 0xf4c542;
  const textCol = 0xfaf7f0;

  for (let y = 26; y < 42; y++) {
    for (let x = 3; x < 35; x++) {
      let c = y >= 34 ? bgTop : bgBot;
      // Graphic sun/emblem on left side
      const dx = x - 10;
      const dy = y - 34;
      if (dx * dx + dy * dy <= 20) c = accent;
      // Crisp white geometric headline bars on right side
      if (x >= 17 && x <= 32 && (y === 38 || y === 37 || y === 34 || y === 31)) {
        if (x !== 22 && x !== 28) c = textCol;
      }
      g.set(x, y, 6, c);
    }
  }
  // Top spotlight arms
  for (const lx of [9, 19, 29]) {
    g.fillBox(lx, 43, 6, lx + 2, 44, 9, 0x353b44);
    g.set(lx, 42, 8, 0xfff3c4);
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.22, origin: [19, 0, 5] });
}

/**
 * 4A. Hillside Water Tower (voxelSize = 0.32m)
 * Steel braced legs + cylindrical elevated tank + conical roof & catwalk.
 */
function makeWaterTower() {
  const rng = createSeededRng(SECTION_SEED + 905);
  // 26 x 56 x 26 @ 0.32m => 8.3m x 17.9m x 8.3m
  const g = new VoxelGrid(26, 56, 26);
  const steel = 0x6b7785;
  const tank = 0xdce4eb;
  const band = 0x2d74a8;
  const roof = 0x4f6478;
  const cx = 13;
  const cz = 13;

  // 4 slanted steel legs + central riser pipe
  const legs = [
    [4, 4, 7, 7],
    [21, 4, 18, 7],
    [4, 21, 7, 18],
    [21, 21, 18, 18]
  ];
  for (const [bx, bz, tx, tz] of legs) {
    g.fillLine(bx, 0, bz, tx, 30, tz, steel);
    g.fillLine(bx + 1, 0, bz, tx + 1, 30, tz, steel);
  }
  // Central water pipe
  g.fillBox(cx - 1, 0, cz - 1, cx + 2, 31, cz + 2, shadeColor(steel, 0.85));
  // Horizontal cross-bracing rings
  for (const y of [10, 20, 29]) {
    const r = y === 10 ? 8 : y === 20 ? 7 : 6;
    g.fillBox(cx - r, y, cz - r, cx + r + 1, y + 1, cz - r + 1, steel);
    g.fillBox(cx - r, y, cz + r, cx + r + 1, y + 1, cz + r + 1, steel);
    g.fillBox(cx - r, y, cz - r, cx - r + 1, y + 1, cz + r + 1, steel);
    g.fillBox(cx + r, y, cz - r, cx + r + 1, y + 1, cz + r + 1, steel);
  }

  // Elevated cylindrical tank (y = 30..47, radius 8)
  for (let y = 30; y < 48; y++) {
    const isStripe = y >= 37 && y <= 40;
    for (let x = 2; x < 24; x++) {
      for (let z = 2; z < 24; z++) {
        const d2 = (x - cx) * (x - cx) + (z - cz) * (z - cz);
        if (d2 <= 64) {
          g.set(x, y, z, jitterColor(isStripe ? band : tank, rng, 0.02));
        }
      }
    }
  }
  // Catwalk rim
  for (let x = 1; x < 25; x++) {
    for (let z = 1; z < 25; z++) {
      const d2 = (x - cx) * (x - cx) + (z - cz) * (z - cz);
      if (d2 >= 64 && d2 <= 96) g.set(x, 30, z, 0x454e59);
    }
  }
  // Conical roof (y = 48..55)
  for (let y = 48; y < 56; y++) {
    const rad = Math.max(1, 8.5 - (y - 48) * 1.1);
    for (let x = 2; x < 24; x++) {
      for (let z = 2; z < 24; z++) {
        const d2 = (x - cx) * (x - cx) + (z - cz) * (z - cz);
        if (d2 <= rad * rad) g.set(x, y, z, roof);
      }
    }
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.32, origin: [13, 0, 13] });
}

/**
 * 4B. Red-White Radio Mast (voxelSize = 0.35m)
 * Tall aviation-painted red/white lattice tower with beacon tip.
 */
function makeRadioMast() {
  const rng = createSeededRng(SECTION_SEED + 906);
  // 14 x 92 x 14 @ 0.35m => 4.9m base x 32.2m tall
  const g = new VoxelGrid(14, 92, 14);
  const red = 0xd93829;
  const white = 0xf2f4f6;
  const cx = 7;
  const cz = 7;

  // Tapered 4-corner lattice
  for (let y = 0; y < 86; y++) {
    const t = y / 86;
    const half = Math.max(1, Math.round(5.5 * (1 - t * 0.78)));
    const bandCol = Math.floor(y / 11) % 2 === 0 ? red : white;
    const c = jitterColor(bandCol, rng, 0.02);

    g.set(cx - half, y, cz - half, c);
    g.set(cx + half, y, cz - half, c);
    g.set(cx - half, y, cz + half, c);
    g.set(cx + half, y, cz + half, c);

    // Horizontal ring & X-bracing every 7 voxels
    if (y % 7 === 0) {
      for (let k = -half; k <= half; k++) {
        g.set(cx + k, y, cz - half, c);
        g.set(cx + k, y, cz + half, c);
        g.set(cx - half, y, cz + k, c);
        g.set(cx + half, y, cz + k, c);
      }
    }
  }
  // Dish antennas near top
  g.fillBox(cx - 3, 68, cz - 1, cx - 1, 72, cz + 2, 0xe8edf2);
  g.fillBox(cx + 2, 74, cz - 1, cx + 4, 78, cz + 2, 0xe8edf2);
  // Top spire + red aviation warning beacon
  g.fillBox(cx, 85, cz, cx + 1, 90, cz + 1, white);
  g.fillBox(cx - 1, 90, cz - 1, cx + 2, 92, cz + 2, 0xff2b2b);

  return buildGreedyVoxelMesh(g, { voxelSize: 0.35, origin: [7, 0, 7] });
}

/**
 * 5. Distant Yellow Construction Crane (voxelSize = 0.40m)
 * Tall yellow lattice mast + horizontal jib + counterweight + hanging hook.
 */
function makeConstructionCrane() {
  const rng = createSeededRng(SECTION_SEED + 907);
  // 64 x 72 x 12 @ 0.40m => 25.6m jib x 28.8m tall
  const g = new VoxelGrid(64, 72, 12);
  const yellow = 0xebb624;
  const darkYellow = 0xc99616;
  const cab = 0xf2f4f7;
  const concrete = 0x8d9299;
  const steel = 0x3b4048;

  const mx = 18;
  const mz = 5;

  // Vertical lattice mast (y = 0..64)
  for (let y = 0; y < 65; y++) {
    const col = jitterColor(y % 4 === 0 ? darkYellow : yellow, rng, 0.02);
    g.set(mx - 1, y, mz - 1, col);
    g.set(mx + 2, y, mz - 1, col);
    g.set(mx - 1, y, mz + 2, col);
    g.set(mx + 2, y, mz + 2, col);
    if (y % 4 === 0) {
      g.fillBox(mx - 1, y, mz - 1, mx + 3, y + 1, mz + 3, col);
    }
  }

  // Operator cab next to mast
  g.fillBox(mx + 2, 56, mz - 1, mx + 6, 61, mz + 3, cab);
  g.fillBox(mx + 5, 57, mz, mx + 6, 60, mz + 2, 0x305875);

  // Horizontal main jib (x = 4..62, y = 61..64)
  for (let x = 4; x < 63; x++) {
    g.set(x, 61, mz - 1, yellow);
    g.set(x, 61, mz + 2, yellow);
    g.set(x, 63, mz, darkYellow);
    g.set(x, 63, mz + 1, darkYellow);
    if (x % 4 === 0) {
      g.fillBox(x, 61, mz - 1, x + 1, 64, mz + 3, yellow);
    }
  }
  // A-frame apex & stay cables
  g.fillLine(mx, 64, mz, mx + 1, 71, mz, yellow);
  g.fillLine(mx + 1, 71, mz, 56, 63, mz, steel);
  g.fillLine(mx + 1, 71, mz, 5, 63, mz, steel);

  // Counterweight blocks on rear tail (x = 4..11)
  g.fillBox(4, 60, mz - 1, 11, 64, mz + 3, concrete, rng, 0.03);

  // Trolley + hanging cable & hook block at x = 46
  g.fillBox(45, 60, mz - 1, 48, 61, mz + 3, 0xc9382b);
  g.fillBox(46, 44, mz, 47, 60, mz + 1, steel);
  g.fillBox(45, 41, mz - 1, 48, 44, mz + 2, 0xc9382b);

  return buildGreedyVoxelMesh(g, { voxelSize: 0.4, origin: [18, 0, 6] });
}

interface LandmarkPlacement {
  localX: number;
  y: number;
  z: number;
  rotY: number;
  scale: number;
}

/**
 * New Zone 3 Micro-Voxel Agricultural Greenhouse (voxelSize = 0.20m)
 * Arched translucent-look poly tunnel with galvanized aluminum hoop ribs & emerald crop beds.
 */
function makeGreenhouseGeometry() {
  const rng = createSeededRng(SECTION_SEED + 811);
  const g = new VoxelGrid(56, 22, 26);

  // Concrete low foundation curb & fertile dark soil floor
  g.fillBox(0, 0, 0, 56, 2, 26, 0xb8b5ad, rng, 0.03);
  g.fillBox(2, 1, 2, 54, 2, 24, 0x5c4738, rng, 0.04);

  // Lush emerald crop rows inside
  for (let row = 0; row < 3; row++) {
    const rz = 4 + row * 7;
    g.fillBox(4, 2, rz, 52, 5, rz + 4, 0x488a3e, rng, 0.06);
    g.fillBox(5, 5, rz + 1, 51, 6, rz + 3, 0x67ad4d, rng, 0.06);
  }

  // Arched white/icy-blue poly canopy + aluminum ribs every 8 voxels
  const cz = 13;
  const radius = 12;
  for (let x = 0; x < 56; x++) {
    const isRib = x % 8 === 0 || x === 55;
    for (let z = 0; z < 26; z++) {
      const dz = z - cz;
      const archH = Math.round(Math.sqrt(Math.max(0, radius * radius - dz * dz)) * 1.15);
      const yTop = Math.min(20, 4 + archH);
      if (z === 0 || z === 25) {
        g.fillBox(x, 2, z, x + 1, 6, z + 1, isRib ? 0x8d99a4 : 0xddebf2, rng, 0.02);
      }
      g.set(x, yTop, z, isRib ? 0x8a97a2 : jitterColor(0xe6f2f7, rng, 0.02));
      if (yTop > 5) {
        g.set(x, yTop - 1, z, isRib ? 0x9aa6b0 : jitterColor(0xd5e8f0, rng, 0.02));
      }
    }
  }
  // End gable glass panels + ventilation fan
  for (const ex of [0, 55]) {
    for (let z = 2; z < 24; z++) {
      const dz = z - cz;
      const archH = Math.round(Math.sqrt(Math.max(0, radius * radius - dz * dz)) * 1.15);
      const yTop = Math.min(19, 4 + archH);
      g.fillBox(ex, 2, z, ex + 1, yTop, z + 1, 0xd8eaf2, rng, 0.02);
    }
    g.fillBox(ex, 2, 10, ex + 1, 11, 16, 0x7c8a96);
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.20, origin: [28, 0, 13] });
}

/**
 * New Zone 3 Micro-Voxel Red-and-Cream Farm Silo + Barn Annex (voxelSize = 0.20m)
 */
function makeFarmSiloGeometry() {
  const rng = createSeededRng(SECTION_SEED + 812);
  const g = new VoxelGrid(42, 58, 30);
  const scx = 12;
  const scz = 15;

  // Cylindrical grain silo tower (classic cream-white lower + barn-red upper accent band)
  for (let y = 0; y < 44; y++) {
    for (let x = scx - 8; x <= scx + 8; x++) {
      for (let z = scz - 8; z <= scz + 8; z++) {
        const d2 = (x - scx) ** 2 + (z - scz) ** 2;
        if (d2 <= 62 && d2 >= 42) {
          const isBand = y % 7 === 0;
          const isRedZone = y >= 28 && y < 38;
          const col = isBand ? 0x7d858c : isRedZone ? 0xc23e32 : 0xeee8da;
          g.set(x, y, z, jitterColor(col, rng, 0.03));
        }
      }
    }
  }
  // Silver hemispherical dome roof
  for (let y = 44; y < 56; y++) {
    const dy = y - 44;
    const r = Math.sqrt(Math.max(0, 64 - dy * dy * 1.45));
    for (let x = scx - 8; x <= scx + 8; x++) {
      for (let z = scz - 8; z <= scz + 8; z++) {
        const d = Math.hypot(x - scx, z - scz);
        if (d <= r && d >= Math.max(0, r - 1.8)) {
          g.set(x, y, z, jitterColor(0xc4cdd4, rng, 0.03));
        }
      }
    }
  }
  // External galvanized ladder & chute facing highway (+Z)
  g.fillBox(scx - 1, 2, scz + 8, scx + 2, 44, scz + 10, 0x9aa4ad, rng, 0.03);

  // Classic red timber barn annex beside silo
  g.fillBox(19, 0, 5, 40, 18, 25, 0xb83a2e, rng, 0.04);
  // White barn door X-trim facing +Z
  g.fillBox(26, 0, 24, 34, 11, 26, 0xf2f0ea);
  g.fillBox(27, 1, 25, 33, 10, 26, 0x9c2e24);
  g.fillLine(27, 1, 25, 33, 10, 25, 0xf2f0ea, 0);
  g.fillLine(33, 1, 25, 27, 10, 25, 0xf2f0ea, 0);
  // Pitched barn roof
  g.fillPitchedRoof({
    x0: 18,
    z0: 4,
    x1: 41,
    z1: 26,
    baseY: 18,
    peakHeight: 9,
    ridgeAxis: "x",
    tileColor: 0x525b63,
    ridgeColor: 0x3b4248,
    gableWallColor: 0xb83a2e,
    eaveTrimColor: 0xf2f0ea,
    rng
  });

  return buildGreedyVoxelMesh(g, { voxelSize: 0.20, origin: [20, 0, 15] });
}

/**
 * New Zone 3 Micro-Voxel Wind Turbine Tower + Nacelle (voxelSize = 0.28m, ~24m tall!)
 * Rotor is built separately so it spins smoothly in real time.
 */
function makeWindTurbineTowerGeometry() {
  const rng = createSeededRng(SECTION_SEED + 813);
  const g = new VoxelGrid(16, 86, 20);
  const cx = 8;
  const cz = 10;

  // Concrete octagonal pad
  g.fillBox(cx - 5, 0, cz - 5, cx + 6, 3, cz + 6, 0xa8a59e, rng, 0.03);

  // Tapered matte-white tubular steel tower with red aviation warning stripe near top
  for (let y = 3; y < 80; y++) {
    const r = y < 22 ? 2.6 : y < 52 ? 2.0 : 1.5;
    const isRedStripe = y >= 68 && y <= 72;
    const col = isRedStripe ? 0xe03d2e : 0xf0f3f5;
    for (let x = cx - 3; x <= cx + 3; x++) {
      for (let z = cz - 3; z <= cz + 3; z++) {
        if (Math.hypot(x - cx, z - cz) <= r) {
          g.set(x, y, z, jitterColor(col, rng, 0.015));
        }
      }
    }
  }

  // Sleek aerodynamic nacelle housing facing +Z (toward highway)
  g.fillBox(cx - 2, 79, cz - 5, cx + 3, 84, cz + 5, 0xe8edf0, rng, 0.02);
  g.fillBox(cx - 1, 84, cz - 3, cx + 2, 85, cz + 2, 0xd4dce2);

  return buildGreedyVoxelMesh(g, { voxelSize: 0.28, origin: [cx, 0, cz] });
}

/** Separate 3-blade rotor mesh centered at hub [0,0,0] for smooth rotation */
function makeWindTurbineRotorGeometry() {
  const rng = createSeededRng(SECTION_SEED + 814);
  const g = new VoxelGrid(66, 66, 6);
  const cx = 33;
  const cy = 33;
  const cz = 3;

  // Nose cone hub
  g.fillBox(cx - 2, cy - 2, 1, cx + 3, cy + 3, 5, 0xf2f5f7);
  g.fillBox(cx - 1, cy - 1, 4, cx + 2, cy + 2, 6, 0xe03d2e);

  // 3 tapered aerodynamic blades at 0°, 120°, 240° with red warning tips
  for (let b = 0; b < 3; b++) {
    const ang = (b * Math.PI * 2) / 3;
    const dx = Math.cos(ang);
    const dy = Math.sin(ang);
    for (let r = 2; r <= 30; r++) {
      const px = Math.round(cx + dx * r);
      const py = Math.round(cy + dy * r);
      const col = r >= 25 ? 0xe03d2e : 0xf4f7f9;
      const thick = r < 14 ? 1 : 0;
      for (let ox = -thick; ox <= thick; ox++) {
        for (let oy = -thick; oy <= thick; oy++) {
          g.set(px + ox, py + oy, cz, jitterColor(col, rng, 0.015));
          g.set(px + ox, py + oy, cz - 1, jitterColor(col, rng, 0.015));
        }
      }
    }
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.28, origin: [cx, cy, cz] });
}

/**
 * New Zone 4 Micro-Voxel Steel Warren Truss River Bridge Bay (20m modular bay, voxelSize = 0.22m)
 * Stands along the outer highway edge (z = -13.2m), framing the sparkling blue river & mountains!
 */
function makeBridgeTrussBayGeometry() {
  const rng = createSeededRng(SECTION_SEED + 815);
  // 92 x 42 x 12 voxels @ 0.22m -> 20.24m wide x 9.24m tall x 2.64m deep
  const g = new VoxelGrid(92, 42, 12);
  const steelMain = 0x5c768e; // Classic blue-gray painted bridge steel
  const steelDark = 0x455a6e;
  const steelLight = 0x7a94ab;

  // Slim lower steel girder & bridge curb (keeps wide view of sparkling blue river!)
  g.fillBox(0, 0, 3, 92, 2, 9, 0x9e9b93, rng, 0.04);
  g.fillBox(0, 2, 3, 92, 5, 9, steelDark, rng, 0.03);
  g.fillBox(0, 4, 4, 92, 6, 8, steelLight, rng, 0.03);

  // Heavy top truss chord (y = 36..40)
  g.fillBox(0, 36, 3, 92, 40, 9, steelMain, rng, 0.03);
  g.fillBox(0, 40, 4, 92, 41, 8, steelLight, rng, 0.03);

  // Vertical end portal posts & center vertical stanchion
  for (const vx of [0, 45, 90]) {
    g.fillBox(vx, 6, 3, Math.min(92, vx + 3), 38, 9, steelMain, rng, 0.03);
  }

  // Classic open Warren Truss V-diagonals (huge open triangular views to the blue river!)
  const drawDiagonal = (x0: number, y0: number, x1: number, y1: number) => {
    for (let z = 4; z <= 7; z++) {
      g.fillLine(x0, y0, z, x1, y1, z, () => jitterColor(steelMain, rng, 0.03), 1);
    }
  };
  drawDiagonal(2, 7, 23, 37);
  drawDiagonal(23, 37, 45, 7);
  drawDiagonal(46, 7, 68, 37);
  drawDiagonal(68, 37, 89, 7);

  // Gusset plates at truss joints
  for (const [gx, gy] of [[2, 8], [23, 36], [46, 8], [68, 36], [89, 8]]) {
    g.fillBox(gx - 2, gy - 2, 3, Math.min(92, gx + 3), Math.min(41, gy + 3), 9, steelDark);
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.22, origin: [0, 0, 6], aoCurve: [1.0, 0.90, 0.78, 0.66] });
}

/** Heavy weathered concrete river bridge pier descending into the water */
function makeBridgePierGeometry() {
  const rng = createSeededRng(SECTION_SEED + 816);
  // 16 x 22 x 34 voxels @ 0.25m -> 4.0m x 5.5m x 8.5m
  const g = new VoxelGrid(16, 22, 34);

  // Cutwater concrete pier shaft with dark waterline staining near bottom
  for (let y = 0; y < 18; y++) {
    const col = y < 5 ? 0x6f7572 : 0xa3a098;
    g.fillBox(2, y, 2, 14, y + 1, 32, col, rng, 0.04);
  }
  // Flared pier cap beam supporting the highway & truss deck
  g.fillBox(0, 18, 0, 16, 22, 34, 0xb2afa7, rng, 0.03);

  return buildGreedyVoxelMesh(g, { voxelSize: 0.25, origin: [8, 22, 17] });
}

export function buildLandmarks(scene: THREE.Scene): LandmarkSystem {
  const group = new THREE.Group();
  group.name = "MicroVoxelLandmarks";
  scene.add(group);

  const overpassData = makePedestrianOverpass();
  const gasData = makeGasStation();
  const billAData = makeRoadsideBillboard("sunset");
  const billBData = makeRoadsideBillboard("emerald");
  const towerData = makeWaterTower();
  const mastData = makeRadioMast();
  const craneData = makeConstructionCrane();

  // New Zone 3 & Zone 4 pure-code micro-voxel archetypes
  const greenhouseData = makeGreenhouseGeometry();
  const siloData = makeFarmSiloGeometry();
  const turbineTowerData = makeWindTurbineTowerGeometry();
  const turbineRotorData = makeWindTurbineRotorGeometry();
  const bridgeTrussData = makeBridgeTrussBayGeometry();
  const bridgePierData = makeBridgePierGeometry();

  const mat = createVoxelMaterial({ roughness: 0.82, metalness: 0.08 });
  const TILE_SPAN = ROUTE_CYCLE_M; // 1280m macro-route: major landmarks appear AT MOST ONCE per 1280m!

  const bridgeTrussPlacements: LandmarkPlacement[] = [];
  for (let x = RIVER_BRIDGE_SPAN.startM; x < RIVER_BRIDGE_SPAN.endM; x += 20.0) {
    bridgeTrussPlacements.push({
      localX: x,
      y: ROAD_DATUM_Y - 0.15,
      z: -13.3,
      rotY: 0,
      scale: 1.0
    });
  }

  const bridgePierPlacements: LandmarkPlacement[] = [];
  for (let x = RIVER_BRIDGE_SPAN.startM + 20; x < RIVER_BRIDGE_SPAN.endM; x += 40.0) {
    bridgePierPlacements.push({
      localX: x,
      y: ROAD_DATUM_Y - 0.1,
      z: -12.5,
      rotY: 0,
      scale: 1.0
    });
  }

  const windTurbinePlacements: LandmarkPlacement[] = [
    { localX: 710, y: ROAD_DATUM_Y - 0.05, z: -72.0, rotY: 0.15, scale: 1.05 },
    { localX: 775, y: ROAD_DATUM_Y - 0.05, z: -60.0, rotY: -0.1, scale: 1.12 },
    { localX: 838, y: ROAD_DATUM_Y - 0.05, z: -76.0, rotY: 0.08, scale: 1.0 },
    { localX: 892, y: ROAD_DATUM_Y - 0.05, z: -64.0, rotY: -0.12, scale: 1.08 }
  ];

  const placements: Record<
    | "overpass"
    | "gas"
    | "billA"
    | "billB"
    | "tower"
    | "mast"
    | "crane"
    | "greenhouse"
    | "silo"
    | "turbine"
    | "bridgeTruss"
    | "bridgePier",
    LandmarkPlacement[]
  > = {
    // Zone 1 (0..360m Suburbs): 1 distant water tower + 1 distant radio mast
    tower: [{ localX: 150, y: ROAD_DATUM_Y - 0.05, z: -72.0, rotY: 0.0, scale: 1.05 }],
    mast: [{ localX: 315, y: ROAD_DATUM_Y - 0.05, z: -82.0, rotY: 0.0, scale: 1.05 }],
    // Zone 2 (360..660m Commercial): 1 gas station, 1 pedestrian overpass, 2 billboards
    billA: [{ localX: 405, y: ROAD_DATUM_Y - 0.04, z: -15.5, rotY: -0.12, scale: 1.0 }],
    gas: [{ localX: 468, y: ROAD_DATUM_Y - 0.04, z: -22.5, rotY: 0.0, scale: 1.02 }],
    overpass: [{ localX: 518, y: ROAD_DATUM_Y - 0.04, z: -8.5, rotY: 0.0, scale: 1.0 }],
    billB: [{ localX: 595, y: ROAD_DATUM_Y - 0.04, z: -16.0, rotY: 0.1, scale: 0.96 }],
    // Zone 3 (660..960m Countryside): greenhouses, farm silos, spinning wind turbines, ONLY 1 crane per 1280m!
    greenhouse: [
      { localX: 702, y: ROAD_DATUM_Y - 0.04, z: -30.0, rotY: 0.04, scale: 1.0 },
      { localX: 768, y: ROAD_DATUM_Y - 0.04, z: -36.0, rotY: -0.05, scale: 1.06 },
      { localX: 838, y: ROAD_DATUM_Y - 0.04, z: -31.0, rotY: 0.02, scale: 0.98 }
    ],
    silo: [
      { localX: 735, y: ROAD_DATUM_Y - 0.04, z: -48.0, rotY: 0.15, scale: 1.04 },
      { localX: 868, y: ROAD_DATUM_Y - 0.04, z: -50.0, rotY: -0.18, scale: 1.0 }
    ],
    turbine: windTurbinePlacements,
    crane: [{ localX: 925, y: ROAD_DATUM_Y - 0.05, z: -66.0, rotY: -0.25, scale: 1.0 }],
    // Zone 4 (960..1220m River Bridge): Steel Warren Truss bays + concrete piers
    bridgeTruss: bridgeTrussPlacements,
    bridgePier: bridgePierPlacements
  };

  const createTiled = (geo: THREE.BufferGeometry, list: LandmarkPlacement[]) => {
    const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length * 2));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    group.add(mesh);
    return { mesh, list };
  };

  const batches = [
    createTiled(overpassData.geometry, placements.overpass),
    createTiled(gasData.geometry, placements.gas),
    createTiled(billAData.geometry, placements.billA),
    createTiled(billBData.geometry, placements.billB),
    createTiled(towerData.geometry, placements.tower),
    createTiled(mastData.geometry, placements.mast),
    createTiled(craneData.geometry, placements.crane),
    createTiled(greenhouseData.geometry, placements.greenhouse),
    createTiled(siloData.geometry, placements.silo),
    createTiled(turbineTowerData.geometry, placements.turbine),
    createTiled(bridgeTrussData.geometry, placements.bridgeTruss),
    createTiled(bridgePierData.geometry, placements.bridgePier)
  ];

  // Separate spinning rotor InstancedMesh for the 4 countryside wind turbines (x2 tiles)
  const rotorMesh = new THREE.InstancedMesh(
    turbineRotorData.geometry,
    mat,
    windTurbinePlacements.length * 2
  );
  rotorMesh.castShadow = true;
  rotorMesh.frustumCulled = false;
  group.add(rotorMesh);

  const dummy = new THREE.Object3D();
  let lastTile = Number.NaN;

  const update = (carX: number, simTime = 0) => {
    const baseTileX = Math.floor((carX - TILE_SPAN * 0.5) / TILE_SPAN) * TILE_SPAN;

    if (baseTileX !== lastTile) {
      lastTile = baseTileX;
      for (const batch of batches) {
        let idx = 0;
        for (let copy = 0; copy < 2; copy++) {
          const originX = baseTileX + copy * TILE_SPAN;
          for (const p of batch.list) {
            dummy.position.set(originX + p.localX, p.y, p.z);
            dummy.rotation.set(0, p.rotY, 0);
            dummy.scale.setScalar(p.scale);
            dummy.updateMatrix();
            batch.mesh.setMatrixAt(idx++, dummy.matrix);
          }
        }
        batch.mesh.instanceMatrix.needsUpdate = true;
      }
    }

    // Smoothly spin all wind turbine rotors every frame
    let rIdx = 0;
    for (let copy = 0; copy < 2; copy++) {
      const originX = baseTileX + copy * TILE_SPAN;
      for (let i = 0; i < windTurbinePlacements.length; i++) {
        const p = windTurbinePlacements[i];
        const hubY = p.y + 81.5 * 0.28 * p.scale;
        const hubZ = p.z + 5.2 * 0.28 * p.scale;
        dummy.position.set(originX + p.localX, hubY, hubZ);
        dummy.rotation.set(0, p.rotY, -(simTime * 1.15 + i * 1.3));
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        rotorMesh.setMatrixAt(rIdx++, dummy.matrix);
      }
    }
    rotorMesh.instanceMatrix.needsUpdate = true;
  };

  update(0, 0);

  return {
    group,
    stats: {
      pedestrianOverpass: { ...overpassData.stats, instances: placements.overpass.length * 2 },
      gasStation: { ...gasData.stats, instances: placements.gas.length * 2 },
      roadsideBillboardA: { ...billAData.stats, instances: placements.billA.length * 2 },
      roadsideBillboardB: { ...billBData.stats, instances: placements.billB.length * 2 },
      waterTower: { ...towerData.stats, instances: placements.tower.length * 2 },
      radioMast: { ...mastData.stats, instances: placements.mast.length * 2 },
      constructionCrane: { ...craneData.stats, instances: placements.crane.length * 2 },
      greenhouse: { ...greenhouseData.stats, instances: placements.greenhouse.length * 2 },
      farmSilo: { ...siloData.stats, instances: placements.silo.length * 2 },
      windTurbine: { ...turbineTowerData.stats, instances: placements.turbine.length * 2 },
      bridgeTrussBay: { ...bridgeTrussData.stats, instances: placements.bridgeTruss.length * 2 },
      bridgePier: { ...bridgePierData.stats, instances: placements.bridgePier.length * 2 }
    },
    update
  };
}
