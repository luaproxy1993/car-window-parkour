import * as THREE from "three";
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
  update(carX: number): void;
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

export function buildLandmarks(scene: THREE.Scene): LandmarkSystem {
  const group = new THREE.Group();
  group.name = "MicroVoxelLandmarks";
  scene.add(group);

  const voxelMat = createVoxelMaterial({ roughness: 0.82, metalness: 0.08 });

  const overpassData = makePedestrianOverpass();
  const gasData = makeGasStation();
  const billAData = makeRoadsideBillboard("sunset");
  const billBData = makeRoadsideBillboard("emerald");
  const towerData = makeWaterTower();
  const mastData = makeRadioMast();
  const craneData = makeConstructionCrane();

  // Repeating tile span of 240m so every landmark appears regularly along the drive
  const TILE_SPAN = 240;

  const placements: Record<string, LandmarkPlacement[]> = {
    overpass: [
      { localX: 44, y: ROAD_DATUM_Y, z: -19.8, rotY: 0, scale: 1.0 },
      { localX: 178, y: ROAD_DATUM_Y, z: -19.8, rotY: 0, scale: 1.0 }
    ],
    gas: [
      { localX: 108, y: ROAD_DATUM_Y - 0.04, z: -26.8, rotY: 0, scale: 1.0 },
      { localX: 224, y: ROAD_DATUM_Y - 0.04, z: -26.8, rotY: 0, scale: 1.0 }
    ],
    billA: [
      { localX: 18, y: ROAD_DATUM_Y, z: -18.2, rotY: -0.08, scale: 1.0 },
      { localX: 146, y: ROAD_DATUM_Y, z: -18.8, rotY: 0.06, scale: 1.0 }
    ],
    billB: [
      { localX: 82, y: ROAD_DATUM_Y, z: -18.5, rotY: 0.05, scale: 1.0 },
      { localX: 204, y: ROAD_DATUM_Y, z: -18.2, rotY: -0.06, scale: 1.0 }
    ],
    tower: [
      { localX: 62, y: ROAD_DATUM_Y, z: -56.0, rotY: 0.2, scale: 1.05 },
      { localX: 192, y: ROAD_DATUM_Y, z: -60.0, rotY: -0.3, scale: 1.1 }
    ],
    mast: [
      { localX: 132, y: ROAD_DATUM_Y, z: -74.0, rotY: 0, scale: 1.0 }
    ],
    crane: [
      { localX: 26, y: ROAD_DATUM_Y, z: -64.0, rotY: 0.18, scale: 1.0 },
      { localX: 162, y: ROAD_DATUM_Y, z: -68.0, rotY: -0.25, scale: 1.05 }
    ]
  };

  const createTiled = (geo: THREE.BufferGeometry, list: LandmarkPlacement[]) => {
    const mesh = new THREE.InstancedMesh(geo, voxelMat, list.length * 2);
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
    createTiled(craneData.geometry, placements.crane)
  ];

  const dummy = new THREE.Object3D();
  let lastTile = Number.NaN;

  const update = (carX: number) => {
    const baseTileX = Math.floor((carX - TILE_SPAN * 0.5) / TILE_SPAN) * TILE_SPAN;
    if (baseTileX === lastTile) return;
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
  };

  update(0);

  return {
    group,
    stats: {
      pedestrianOverpass: { ...overpassData.stats, instances: placements.overpass.length * 2 },
      gasStation: { ...gasData.stats, instances: placements.gas.length * 2 },
      roadsideBillboardA: { ...billAData.stats, instances: placements.billA.length * 2 },
      roadsideBillboardB: { ...billBData.stats, instances: placements.billB.length * 2 },
      waterTower: { ...towerData.stats, instances: placements.tower.length * 2 },
      radioMast: { ...mastData.stats, instances: placements.mast.length * 2 },
      constructionCrane: { ...craneData.stats, instances: placements.crane.length * 2 }
    },
    update
  };
}
