import * as THREE from "three";
import { ROUTE_CYCLE_M, RIVER_BRIDGE_SPAN, hasRooftopAt } from "../layout/routeZones";
import {
  ROAD_DATUM_Y,
  SECTION_SEED,
  TRACKS,
  WORLD_RHYTHM,
  createSeededRng
} from "../layout/suburbanLayout";
import { VoxelGrid, jitterColor, shadeColor } from "../voxels/VoxelGrid";
import { buildGreedyVoxelMesh, createVoxelMaterial, type VoxelMeshStats } from "../voxels/greedyMesher";

export interface SuburbAssetSummary {
  readonly gabledTerracotta: VoxelMeshStats & { instances: number };
  readonly gabledSlate: VoxelMeshStats & { instances: number };
  readonly modernTwoStory: VoxelMeshStats & { instances: number };
  readonly midRiseApartment: VoxelMeshStats & { instances: number };
  readonly cornerShop: VoxelMeshStats & { instances: number };
  readonly suburbanShed: VoxelMeshStats & { instances: number };
  readonly mintVilla: VoxelMeshStats & { instances: number };
  readonly brickTownhouse: VoxelMeshStats & { instances: number };
}

export interface SuburbsSystem {
  readonly group: THREE.Group;
  readonly stats: SuburbAssetSummary;
  update(carX: number, simTime?: number): void;
}

/**
 * Archetype 1: Gabled Ceramic-Tile House (voxelSize = 0.16m)
 * Ridged terracotta or slate-blue pitched roof, overhanging eaves, gutters,
 * recessed multi-pane windows with sills/curtains, porch awning, chimney,
 * exterior AC unit with fan grille, and low garden fence.
 */
function makeGabledHouseGeometry(variant: "terracotta" | "slate" | "mint") {
  const rng = createSeededRng(SECTION_SEED + (variant === "terracotta" ? 401 : variant === "slate" ? 402 : 407));
  // 64 x 42 x 52 voxels @ 0.16m -> 10.24m x 6.72m x 8.32m (roof peak ~5.4m, eave ~3.8m)
  const g = new VoxelGrid(64, 42, 52);

  const wallCol = variant === "terracotta" ? 0xebe0cc : variant === "mint" ? 0xf5efe2 : 0xe4e5e0;
  const plinthCol = 0x8e8980;
  const tileCol = variant === "terracotta" ? 0xc86442 : variant === "mint" ? 0x3f9678 : 0x4d6884;
  const ridgeCol = variant === "terracotta" ? 0x9c452b : 0x354b62;
  const trimCol = variant === "terracotta" ? 0x5c4636 : 0x3a4048;
  const gutterCol = 0x626970;

  const x0 = 6;
  const x1 = 58;
  const z0 = 8;
  const z1 = 42;
  const wallTop = 24; // 3.84m

  // Stone foundation plinth + hollow main stucco walls
  g.fillHollowBox(x0, 0, z0, x1, 4, z1, 2, plinthCol, rng, 0.04);
  g.fillHollowBox(x0, 4, z0, x1, wallTop, z1, 2, wallCol, rng, 0.025);

  // Subtle horizontal belt course between floors
  g.fillBox(x0 - 1, 13, z0, x1 + 1, 14, z1 + 1, shadeColor(wallCol, 0.91));

  // Pitched ceramic/slate tile roof with overhanging eaves (peak at y = 24 + 12 = 36 -> 5.76m)
  g.fillPitchedRoof({
    x0,
    z0,
    x1,
    z1,
    baseY: wallTop,
    peakHeight: 11,
    overhang: 3,
    ridgeAxis: "x",
    tileColor: tileCol,
    ridgeColor: ridgeCol,
    gableWallColor: wallCol,
    eaveTrimColor: trimCol,
    rng
  });

  // Roof gutters along front & back eaves + vertical downspout
  g.fillBox(x0 - 3, wallTop - 1, z1 + 2, x1 + 3, wallTop, z1 + 4, gutterCol);
  g.fillBox(x0 - 3, wallTop - 1, z0 - 4, x1 + 3, wallTop, z0 - 2, gutterCol);
  g.fillBox(x1 - 2, 0, z1, x1, wallTop, z1 + 2, gutterCol);

  // Brick chimney rising through roof slope
  const chX = variant === "terracotta" ? 44 : 16;
  g.fillBox(chX, 26, 16, chX + 6, 40, 22, 0x8e4b3a, rng, 0.05);
  g.fillBox(chX - 1, 39, 15, chX + 7, 41, 23, 0x6f6c66);

  // Recessed multi-pane front windows (+Z faces the car!)
  const winPositions = [
    [11, 15, 21, 22],
    [27, 15, 37, 22],
    [43, 15, 53, 22],
    [11, 5, 21, 12],
    [43, 5, 53, 12]
  ];
  for (const [wx0, wy0, wx1, wy1] of winPositions) {
    g.carveRecess({
      x0: wx0,
      y0: wy0,
      z0: z1 - 2,
      x1: wx1,
      y1: wy1,
      z1,
      face: "+z",
      glassColor: 0x354a5c,
      frameColor: 0x2c3238,
      sillColor: 0xd8d5ce,
      mullion: true,
      curtainColor: variant === "terracotta" ? 0xe9ddc8 : 0xd5dee6
    });
  }

  // Side windows on gable walls (+X / -X)
  g.carveRecess({
    x0: x0,
    y0: 15,
    z0: 20,
    x1: x0 + 2,
    y1: 22,
    z1: 30,
    face: "-x",
    glassColor: 0x354a5c,
    frameColor: 0x2c3238,
    sillColor: 0xd8d5ce
  });
  g.carveRecess({
    x0: x1 - 2,
    y0: 15,
    z0: 20,
    x1: x1,
    y1: 22,
    z1: 30,
    face: "+x",
    glassColor: 0x354a5c,
    frameColor: 0x2c3238,
    sillColor: 0xd8d5ce
  });

  // Front entry door + porch awning with timber posts
  g.carveRecess({
    x0: 28,
    y0: 1,
    z0: z1 - 2,
    x1: 36,
    y1: 12,
    z1,
    face: "+z",
    glassColor: 0x6b4a33,
    frameColor: 0x3c2c21,
    mullion: false
  });
  // Porch awning & posts
  g.fillBox(25, 12, z1, 39, 14, z1 + 6, tileCol, rng, 0.04);
  g.fillBox(26, 0, z1 + 5, 27, 12, z1 + 6, 0x5c4636);
  g.fillBox(37, 0, z1 + 5, 38, 12, z1 + 6, 0x5c4636);

  // Exterior AC outdoor unit with dark fan grille on right front corner
  g.fillBox(52, 1, z1, 58, 6, z1 + 4, 0xd8dad6, rng, 0.03);
  g.fillBox(53, 2, z1 + 3, 56, 5, z1 + 4, 0x2a2f34);

  // Low front garden fence / wall
  g.fillBox(4, 0, z1 + 7, 25, 4, z1 + 9, 0xc9c3b6, rng, 0.04);
  g.fillBox(39, 0, z1 + 7, 60, 4, z1 + 9, 0xc9c3b6, rng, 0.04);
  for (let fx = 5; fx < 25; fx += 3) {
    g.fillBox(fx, 4, z1 + 7, fx + 2, 6, z1 + 9, 0x6f5742);
  }
  for (let fx = 40; fx < 60; fx += 3) {
    g.fillBox(fx, 4, z1 + 7, fx + 2, 6, z1 + 9, 0x6f5742);
  }

  g.scatterWeathering(rng, { jitter: 0.025, grimeHeight: 3, grimeStrength: 0.13, topHighlight: 0.04 });
  return buildGreedyVoxelMesh(g, { voxelSize: 0.16, origin: [32, 0, 26] });
}

/**
 * Archetype 2: Modern Two-Story Suburban Home (voxelSize = 0.16m)
 * Warm cream stucco + dark cedar timber accents, flat roof parapet + angled solar panel array,
 * second-floor recessed balcony with railing, and recessed ribbed garage door.
 */
function makeModernTwoStoryGeometry() {
  const rng = createSeededRng(SECTION_SEED + 403);
  // 58 x 40 x 46 voxels @ 0.16m -> 9.28m x 6.40m x 7.36m (roof parapet at ~5.3m)
  const g = new VoxelGrid(58, 40, 46);

  const stucco = 0xeee6d6;
  const darkTimber = 0x5c4230;
  const charcoal = 0x3b4048;
  const roofMembrane = 0x697078;

  const x0 = 4;
  const x1 = 54;
  const z0 = 6;
  const z1 = 40;
  const roofY = 31; // 4.96m — right on Track 3 runnable surface!

  // Main modern cubic volume
  g.fillHollowBox(x0, 0, z0, x1, roofY, z1, 2, stucco, rng, 0.025);
  // Flat roof slab + parapet wall
  g.fillBox(x0, roofY - 1, z0, x1, roofY + 1, z1, roofMembrane, rng, 0.03);
  g.fillHollowBox(x0 - 1, roofY, z0 - 1, x1 + 1, roofY + 3, z1 + 1, 2, charcoal, rng, 0.03);
  // Clear center inside parapet
  g.fillBox(x0 + 1, roofY + 1, z0 + 1, x1 - 1, roofY + 3, z1 - 1, 0);

  // Dark cedar vertical timber slat accent panel on left upper facade
  for (let x = 6; x < 24; x += 2) {
    g.fillBox(x, 16, z1 - 1, x + 1, roofY, z1 + 1, darkTimber, rng, 0.04);
  }

  // Second-floor recessed balcony on right half with dark metal railing
  g.fillBox(28, 17, z1 - 6, 51, 29, z1 + 1, 0);
  // Balcony floor slab & interior back wall
  g.fillBox(27, 16, z1 - 7, 52, 18, z1 + 2, 0xc7c2b8);
  g.fillBox(28, 18, z1 - 7, 51, 29, z1 - 5, stucco, rng, 0.02);
  // Sliding glass balcony doors
  g.carveRecess({
    x0: 31,
    y0: 18,
    z0: z1 - 7,
    x1: 48,
    y1: 28,
    z1: z1 - 5,
    face: "+z",
    glassColor: 0x3b5368,
    frameColor: 0x262b31,
    mullion: true,
    curtainColor: 0xeae5db
  });
  // Balcony metal railing
  g.fillBox(28, 22, z1 + 1, 51, 23, z1 + 2, 0x2d3238);
  for (let rx = 28; rx <= 50; rx += 3) {
    g.fillBox(rx, 18, z1 + 1, rx + 1, 22, z1 + 2, 0x2d3238);
  }

  // Ground-floor recessed ribbed garage door
  g.fillBox(30, 1, z1 - 2, 50, 14, z1, 0);
  for (let gy = 1; gy < 14; gy++) {
    const col = gy % 3 === 0 ? 0xa5a8aa : 0xc5c8ca;
    g.fillBox(30, gy, z1 - 2, 50, gy + 1, z1 - 1, col, rng, 0.02);
  }
  g.fillBox(29, 0, z1 - 1, 51, 15, z1, charcoal);
  g.fillBox(30, 1, z1 - 1, 50, 14, z1, 0);

  // Ground-floor wide living room window
  g.carveRecess({
    x0: 8,
    y0: 4,
    z0: z1 - 2,
    x1: 24,
    y1: 13,
    z1,
    face: "+z",
    glassColor: 0x374f63,
    frameColor: 0x2a2f36,
    sillColor: 0xd6d2c8,
    mullion: true
  });

  // Angled rooftop solar panel array with silver frames!
  for (const rowZ of [14, 26]) {
    for (let px = 10; px < 48; px += 10) {
      for (let dz = 0; dz < 8; dz++) {
        const py = roofY + 1 + Math.floor((7 - dz) / 2);
        const isFrame = dz === 0 || dz === 7;
        g.fillBox(px, py, rowZ + dz, px + 8, py + 1, rowZ + dz + 1, isFrame ? 0xcbd2d8 : 0x1e3554);
        // Silver frame sides
        g.set(px, py, rowZ + dz, 0xcbd2d8);
        g.set(px + 7, py, rowZ + dz, 0xcbd2d8);
      }
      // Support legs
      g.fillBox(px + 1, roofY + 1, rowZ + 1, px + 2, roofY + 4, rowZ + 2, 0x7a828a);
      g.fillBox(px + 6, roofY + 1, rowZ + 1, px + 7, roofY + 4, rowZ + 2, 0x7a828a);
    }
  }

  g.scatterWeathering(rng, { jitter: 0.025, grimeHeight: 3, grimeStrength: 0.12, topHighlight: 0.04 });
  return buildGreedyVoxelMesh(g, { voxelSize: 0.16, origin: [29, 0, 23] });
}

/**
 * Archetype 3: Mid-Rise Suburban Apartment (3-4 floors, voxelSize = 0.18m)
 * Concrete balconies, varied window curtains, rooftop water tank on legs,
 * stair penthouse, AC compressors, and subtle weathering streaks.
 */
function makeMidRiseApartmentGeometry() {
  const rng = createSeededRng(SECTION_SEED + 404);
  // 62 x 62 x 44 voxels @ 0.18m -> 11.16m x 11.16m x 7.92m
  const g = new VoxelGrid(62, 62, 44);

  const concrete = 0xd9d4c9;
  const trim = 0x8f8c84;
  const x0 = 4;
  const x1 = 58;
  const z0 = 6;
  const z1 = 38;
  const roofY = 46; // 8.28m

  g.fillHollowBox(x0, 0, z0, x1, roofY, z1, 2, concrete, rng, 0.03);

  // Subtle vertical rain-weathering streaks down facade
  for (const sx of [10, 24, 38, 50]) {
    g.fillBox(sx, 8, z1 - 1, sx + 2, roofY - 1, z1, shadeColor(concrete, 0.90), rng, 0.03);
  }

  // 3 upper floors of recessed balconies with railings, varied curtains, and AC units
  const curtains = [0xe8dcc4, 0xc9d8e2, 0xdfcabf, 0xd4dec8];
  const floors = [12, 24, 36];
  for (let fi = 0; fi < floors.length; fi++) {
    const fy = floors[fi];
    // Horizontal floor slab ledge
    g.fillBox(x0 - 1, fy - 1, z1 - 1, x1 + 1, fy + 1, z1 + 4, 0xb8b4aa, rng, 0.03);
    // Balcony parapet wall + metal top rail
    g.fillBox(x0, fy + 1, z1 + 3, x1, fy + 5, z1 + 4, 0xc5c1b7, rng, 0.03);
    g.fillBox(x0, fy + 5, z1 + 3, x1, fy + 6, z1 + 4, 0x4b525a);

    // 3 apartment bays per floor
    for (let bi = 0; bi < 3; bi++) {
      const bx = 8 + bi * 16;
      g.carveRecess({
        x0: bx,
        y0: fy + 1,
        z0: z1 - 2,
        x1: bx + 11,
        y1: fy + 10,
        z1,
        face: "+z",
        glassColor: 0x364a5b,
        frameColor: 0x2c3238,
        mullion: true,
        curtainColor: curtains[(fi * 3 + bi) % curtains.length]
      });
      // Balcony divider wall & AC compressor unit
      if (bi < 2) {
        g.fillBox(bx + 13, fy + 1, z1, bx + 14, fy + 10, z1 + 4, trim);
      }
      g.fillBox(bx + 10, fy + 1, z1, bx + 13, fy + 4, z1 + 2, 0xdce0dd);
      g.set(bx + 11, fy + 2, z1 + 1, 0x2b3036);
    }
  }

  // Ground-floor lobby entrance + side windows
  g.carveRecess({
    x0: 24,
    y0: 1,
    z0: z1 - 2,
    x1: 38,
    y1: 10,
    z1,
    face: "+z",
    glassColor: 0x405a6e,
    frameColor: 0x2a2f35,
    mullion: true
  });
  g.fillBox(22, 10, z1, 40, 11, z1 + 4, 0x4e555e);

  // Roof parapet
  g.fillBox(x0, roofY - 1, z0, x1, roofY + 1, z1, 0x7a7e82, rng, 0.03);
  g.fillHollowBox(x0, roofY, z0, x1, roofY + 4, z1, 2, 0xbdb9b0, rng, 0.03);
  g.fillBox(x0 + 2, roofY + 1, z0 + 2, x1 - 2, roofY + 4, z1 - 2, 0);

  // Rooftop stair penthouse
  g.fillBox(10, roofY + 1, 14, 24, roofY + 11, 26, 0xcac6bc, rng, 0.03);
  g.fillBox(9, roofY + 11, 13, 25, roofY + 12, 27, 0x626970);

  // Elevated rooftop water tank on steel legs
  for (const lx of [36, 46]) {
    for (const lz of [16, 26]) {
      g.fillBox(lx, roofY + 1, lz, lx + 2, roofY + 7, lz + 2, 0x555d66);
    }
  }
  g.fillEllipsoid(42, roofY + 11, 22, 6.2, 4.8, 6.2, () => jitterColor(0xd7e1e8, rng, 0.03));
  g.fillBox(38, roofY + 15, 20, 46, roofY + 16, 24, 0x8d97a0);

  g.scatterWeathering(rng, { jitter: 0.025, grimeHeight: 4, grimeStrength: 0.14, topHighlight: 0.035 });
  return buildGreedyVoxelMesh(g, { voxelSize: 0.18, origin: [31, 0, 22] });
}

/**
 * Archetype 4: Roadside Corner Shop (voxelSize = 0.16m)
 * Striped awning canopy, glowing storefront windows, vertical signboard,
 * vending machine & utility box props.
 */
function makeCornerShopGeometry() {
  const rng = createSeededRng(SECTION_SEED + 405);
  // 54 x 38 x 44 voxels @ 0.16m -> 8.64m x 6.08m x 7.04m (roof ~5.0m)
  const g = new VoxelGrid(54, 38, 44);

  const wallUpper = 0xe8dfd0;
  const wallLower = 0xd1c4ae;
  const x0 = 6;
  const x1 = 48;
  const z0 = 6;
  const z1 = 36;
  const roofY = 31;

  g.fillHollowBox(x0, 0, z0, x1, 15, z1, 2, wallLower, rng, 0.03);
  g.fillHollowBox(x0, 15, z0, x1, roofY, z1, 2, wallUpper, rng, 0.025);
  g.fillBox(x0, roofY - 1, z0, x1, roofY + 1, z1, 0x6f757c, rng, 0.03);
  g.fillHollowBox(x0 - 1, roofY, z0 - 1, x1 + 1, roofY + 4, z1 + 1, 2, 0x4b5c6d, rng, 0.03);
  g.fillBox(x0 + 1, roofY + 1, z0 + 1, x1 - 1, roofY + 4, z1 - 1, 0);

  // Glowing warm storefront windows
  g.carveRecess({
    x0: 10,
    y0: 2,
    z0: z1 - 2,
    x1: 28,
    y1: 12,
    z1,
    face: "+z",
    glassColor: 0xf6df9b,
    frameColor: 0x3a322c,
    mullion: true
  });
  g.carveRecess({
    x0: 31,
    y0: 1,
    z0: z1 - 2,
    x1: 42,
    y1: 12,
    z1,
    face: "+z",
    glassColor: 0xeed48c,
    frameColor: 0x3a322c,
    mullion: false
  });

  // Striped red-and-cream sloped awning canopy
  for (let ax = 8; ax < 46; ax++) {
    const stripe = Math.floor((ax - 8) / 3) % 2 === 0 ? 0xc23e30 : 0xf2ece0;
    for (let dz = 0; dz < 7; dz++) {
      const ay = 15 - Math.floor(dz / 2);
      g.set(ax, ay, z1 + dz, jitterColor(stripe, rng, 0.025));
      g.set(ax, ay - 1, z1 + dz, shadeColor(stripe, 0.78));
    }
  }

  // Upper residential windows
  for (const wx of [11, 24, 37]) {
    g.carveRecess({
      x0: wx,
      y0: 19,
      z0: z1 - 2,
      x1: wx + 8,
      y1: 27,
      z1,
      face: "+z",
      glassColor: 0x384d60,
      frameColor: 0x2c3238,
      sillColor: 0xd8d5ce
    });
  }

  // Vertical colorful signboard projecting off right corner
  g.fillBox(48, 17, z1 - 2, 53, 33, z1 + 1, 0x23689b, rng, 0.03);
  g.fillBox(49, 19, z1, 52, 31, z1 + 2, 0xf2ece0);
  g.fillBox(50, 21, z1 + 1, 51, 29, z1 + 2, 0xd84634);

  // Roadside vending machine + grey utility box props
  g.fillBox(2, 0, z1 - 2, 6, 11, z1 + 3, 0xdce3e8, rng, 0.03);
  g.fillBox(3, 5, z1 + 2, 5, 10, z1 + 4, 0x3982b8);
  g.fillBox(3, 2, z1 + 2, 5, 4, z1 + 4, 0x2b3036);
  g.fillBox(48, 0, z1 - 4, 52, 6, z1, 0x7f878e, rng, 0.04);

  g.scatterWeathering(rng, { jitter: 0.025, grimeHeight: 3, grimeStrength: 0.13, topHighlight: 0.04 });
  return buildGreedyVoxelMesh(g, { voxelSize: 0.16, origin: [27, 0, 22] });
}

/**
 * Archetype 5: Light Industrial / Suburban Shed (voxelSize = 0.16m)
 * Corrugated metal roof, raised clerestory vents, weathered brick base wall,
 * roll-up shutter door, and side wooden crates.
 */
function makeSuburbanShedGeometry() {
  const rng = createSeededRng(SECTION_SEED + 406);
  // 56 x 38 x 44 voxels @ 0.16m -> 8.96m x 6.08m x 7.04m
  const g = new VoxelGrid(56, 38, 44);

  const brick = 0x9c5540;
  const upperMetal = 0xc2c8cc;
  const roofMetal = 0x5c6d7a;

  const x0 = 5;
  const x1 = 51;
  const z0 = 6;
  const z1 = 38;
  const wallTop = 22;

  // Weathered brick base wall (y = 0..11) + corrugated upper siding (y = 11..22)
  g.fillHollowBox(x0, 0, z0, x1, 11, z1, 2, brick, rng, 0.055);
  g.fillHollowBox(
    x0,
    11,
    z0,
    x1,
    wallTop,
    z1,
    2,
    (x, _y, z) => ((x + z) % 2 === 0 ? upperMetal : shadeColor(upperMetal, 0.93)),
    rng,
    0.03
  );

  // Corrugated pitched metal roof
  g.fillPitchedRoof({
    x0,
    z0,
    x1,
    z1,
    baseY: wallTop,
    peakHeight: 9,
    overhang: 2,
    ridgeAxis: "x",
    tileColor: roofMetal,
    tileAltColor: shadeColor(roofMetal, 0.88),
    ridgeColor: 0x45535e,
    gableWallColor: upperMetal,
    eaveTrimColor: 0x495158,
    rng
  });

  // Raised clerestory roof vent monitor running along the ridge
  g.fillBox(14, wallTop + 9, 19, 42, wallTop + 13, 25, 0x3b444c);
  g.fillBox(13, wallTop + 13, 18, 43, wallTop + 15, 26, 0x586875, rng, 0.03);
  for (let vx = 16; vx < 40; vx += 4) {
    g.fillBox(vx, wallTop + 10, 24, vx + 2, wallTop + 12, 26, 0x8ea9be);
  }

  // Wide roll-up corrugated metal shutter door
  g.fillBox(12, 1, z1 - 2, 32, 15, z1, 0);
  for (let sy = 1; sy < 15; sy++) {
    g.fillBox(12, sy, z1 - 2, 32, sy + 1, z1 - 1, sy % 2 === 0 ? 0x8a9299 : 0x767e85);
  }

  // Industrial louvered windows
  g.carveRecess({
    x0: 36,
    y0: 12,
    z0: z1 - 2,
    x1: 47,
    y1: 18,
    z1,
    face: "+z",
    glassColor: 0x3b4d5a,
    frameColor: 0x2c3238,
    mullion: true
  });

  // Wooden crates & pallets beside entrance
  g.fillBox(38, 0, z1, 44, 5, z1 + 5, 0xa88255, rng, 0.05);
  g.fillBox(44, 0, z1, 49, 4, z1 + 4, 0x997347, rng, 0.05);

  g.scatterWeathering(rng, { jitter: 0.028, grimeHeight: 3, grimeStrength: 0.14, topHighlight: 0.04 });
  return buildGreedyVoxelMesh(g, { voxelSize: 0.16, origin: [28, 0, 22] });
}

/** Sculpted distant mountain ridge matching Photo 3's layered blue-green horizon silhouettes */
function buildMountainRidge(
  zPos: number,
  seedOffset: number,
  baseColor: number,
  heightScale: number
): THREE.Mesh {
  const rng = createSeededRng(SECTION_SEED + seedOffset);
  const length = WORLD_RHYTHM.mountainLengthX;
  const segsX = 110;
  const segsZ = 10;
  const depth = 62;
  const geo = new THREE.PlaneGeometry(length, depth, segsX, segsZ);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const freqs = [0.0085, 0.019, 0.041, 0.082];
  const amps = [22.0, 12.5, 5.8, 2.4];
  const phases = freqs.map(() => rng() * Math.PI * 2);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    // Smoothly rise toward ridge center along Z
    const zNorm = 1.0 - Math.min(1.0, Math.abs(z) / (depth * 0.5));
    let h = 0;
    for (let k = 0; k < freqs.length; k++) {
      h += Math.sin(x * freqs[k] + phases[k]) * amps[k];
    }
    const y = Math.max(-1.0, (24.0 + h) * zNorm * heightScale);
    pos.setY(i, y);
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    color: baseColor,
    roughness: 0.96,
    metalness: 0.0,
    flatShading: true
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, -1.5, zPos);
  mesh.frustumCulled = false;
  return mesh;
}

interface BuildingPlacement {
  localX: number;
  y: number;
  z: number;
  rotY: number;
  scale: number;
}


/**
 * Archetype 6: Warm Brick Townhouse (voxelSize = 0.16m)
 * Terracotta-red brick facade, crisp white window frames, slate mansard roof,
 * and wrought-iron balconies for richer suburban variety.
 */
function makeBrickTownhouseGeometry() {
  const rng = createSeededRng(SECTION_SEED + 408);
  const g = new VoxelGrid(56, 50, 44);
  const brick = 0xa9533d;
  const trim = 0xeee9df;
  const roof = 0x3d4854;
  const x0 = 5;
  const x1 = 51;
  const z0 = 6;
  const z1 = 36;
  const roofY = 39;

  g.fillHollowBox(x0, 0, z0, x1, 4, z1, 2, 0x857f78, rng, 0.03);
  g.fillHollowBox(x0, 4, z0, x1, roofY, z1, 2, brick, rng, 0.045);
  // Crisp horizontal limestone stringcourses
  g.fillBox(x0 - 1, 18, z0 - 1, x1 + 1, 19, z1 + 1, trim);
  g.fillBox(x0 - 1, roofY - 1, z0 - 1, x1 + 1, roofY + 1, z1 + 1, trim);
  // Sloped dark slate mansard cap
  for (let dy = 0; dy < 7; dy++) {
    const inset = Math.floor(dy * 0.6);
    g.fillBox(x0 + inset, roofY + dy, z0 + inset, x1 - inset, roofY + dy + 1, z1 - inset, roof, rng, 0.025);
  }
  // Chimney stack
  g.fillBox(11, roofY + 3, 14, 16, roofY + 11, 19, shadeColor(brick, 0.88), rng, 0.03);
  g.fillBox(10, roofY + 10, 13, 17, roofY + 11, 20, trim);

  // Two rows of tall townhouse windows with white sills + iron balconies
  for (const wy of [8, 23]) {
    for (const wx of [10, 24, 38]) {
      g.carveRecess({
        x0: wx,
        y0: wy,
        z0: z1 - 2,
        x1: wx + 8,
        y1: wy + 9,
        z1,
        face: "+z",
        glassColor: 0x334b60,
        frameColor: trim,
        sillColor: trim,
        mullion: true
      });
      if (wy === 23) {
        g.fillBox(wx - 1, wy - 1, z1, wx + 9, wy, z1 + 3, 0x262a30);
        g.fillBox(wx - 1, wy + 2, z1 + 2, wx + 9, wy + 3, z1 + 3, 0x262a30);
        for (let bx = wx; bx <= wx + 8; bx += 2) {
          g.fillBox(bx, wy, z1 + 2, bx + 1, wy + 3, z1 + 3, 0x262a30);
        }
      }
    }
  }
  g.scatterWeathering(rng, { jitter: 0.022, grimeHeight: 5, grimeStrength: 0.13, topHighlight: 0.03 });
  return buildGreedyVoxelMesh(g, { voxelSize: 0.16, origin: [28, 0, 22] });
}

export function buildSuburbs(scene: THREE.Scene): SuburbsSystem {
  const group = new THREE.Group();
  group.name = "MicroVoxelSuburbs";
  scene.add(group);

  // 1. Zone-aware 1280m tiled terrain: Land [0..960m & 1220..1280m], Countryside Farm Fields [660..960m], River [960..1220m]
  const grassMat = new THREE.MeshStandardMaterial({
    color: 0x6f8b52,
    roughness: 0.96,
    metalness: 0.0
  });
  const embankMat = new THREE.MeshStandardMaterial({
    color: 0x7b985b,
    roughness: 0.95,
    metalness: 0.0
  });
  const streetMat = new THREE.MeshStandardMaterial({
    color: 0x6a6e74,
    roughness: 0.9,
    metalness: 0.04
  });
  const riverMat = new THREE.MeshStandardMaterial({
    color: 0x2c8cc9,
    emissive: 0x104a78,
    emissiveIntensity: 0.28,
    roughness: 0.18,
    metalness: 0.28
  });
  const glintMat = new THREE.MeshStandardMaterial({
    color: 0xd8f3ff,
    emissive: 0x9be2ff,
    emissiveIntensity: 0.55,
    roughness: 0.12,
    metalness: 0.1
  });
  const abutmentMat = new THREE.MeshStandardMaterial({
    color: 0x9e9b93,
    roughness: 0.92,
    metalness: 0.04
  });

  // Build one 1280m terrain tile group (instantiated x2 straddling carX for seamless infinite looping)
  const buildTerrainTile = (): { tile: THREE.Group; glints: THREE.Mesh[] } => {
    const tile = new THREE.Group();
    const glints: THREE.Mesh[] = [];

    // Land spans: [0..960] (len 960, center 480) and [1220..1280] (len 60, center 1250)
    const landSpans: readonly [number, number][] = [
      [0, RIVER_BRIDGE_SPAN.startM],
      [RIVER_BRIDGE_SPAN.endM, ROUTE_CYCLE_M]
    ];
    for (const [s, e] of landSpans) {
      const len = e - s;
      const cx = (s + e) * 0.5;

      const gMesh = new THREE.Mesh(new THREE.PlaneGeometry(len, 240), grassMat);
      gMesh.rotation.x = -Math.PI / 2;
      gMesh.position.set(cx, ROAD_DATUM_Y - 0.06, -124.5);
      gMesh.receiveShadow = true;
      tile.add(gMesh);

      const eMesh = new THREE.Mesh(new THREE.PlaneGeometry(len, 14.5), embankMat);
      eMesh.rotation.x = -Math.PI / 2;
      eMesh.position.set(cx, ROAD_DATUM_Y - 0.03, -12.8);
      eMesh.receiveShadow = true;
      tile.add(eMesh);
    }

    // Suburban & commercial residential access street ONLY where rooftops exist ([0..665] and [1220..1280])
    const streetSpans: readonly [number, number][] = [
      [0, 665],
      [1220, ROUTE_CYCLE_M]
    ];
    for (const [s, e] of streetSpans) {
      const len = e - s;
      const sMesh = new THREE.Mesh(new THREE.PlaneGeometry(len, 5.2), streetMat);
      sMesh.rotation.x = -Math.PI / 2;
      sMesh.position.set((s + e) * 0.5, ROAD_DATUM_Y - 0.015, -22.2);
      sMesh.receiveShadow = true;
      tile.add(sMesh);
    }

    // Zone 3 Countryside Terraced Farm Fields [662..958m] (patchwork golden wheat, clover, plowed soil)
    const fieldColors = [0x88a84e, 0xc9b458, 0x6f9446, 0xa89b52, 0x7da24a, 0x9c8252];
    const stripW = 29.6;
    for (let i = 0; i < 10; i++) {
      const fx = 662 + i * stripW + stripW * 0.5;
      // Near terrace
      const matNear = new THREE.MeshStandardMaterial({
        color: fieldColors[i % fieldColors.length],
        roughness: 0.94,
        metalness: 0.0
      });
      const nearPatch = new THREE.Mesh(new THREE.PlaneGeometry(stripW - 1.2, 46), matNear);
      nearPatch.rotation.x = -Math.PI / 2;
      nearPatch.position.set(fx, ROAD_DATUM_Y - 0.01, -43);
      nearPatch.receiveShadow = true;
      tile.add(nearPatch);

      // Far hillside terrace
      const matFar = new THREE.MeshStandardMaterial({
        color: fieldColors[(i + 3) % fieldColors.length],
        roughness: 0.95,
        metalness: 0.0
      });
      const farPatch = new THREE.Mesh(new THREE.PlaneGeometry(stripW - 1.4, 80), matFar);
      farPatch.rotation.x = -Math.PI / 2;
      farPatch.position.set(fx, ROAD_DATUM_Y + 0.12, -108);
      farPatch.receiveShadow = true;
      tile.add(farPatch);
    }

    // Zone 4 Shimmering Blue River Surface [960..1220m]
    const riverLen = RIVER_BRIDGE_SPAN.endM - RIVER_BRIDGE_SPAN.startM;
    const riverCenter = (RIVER_BRIDGE_SPAN.startM + RIVER_BRIDGE_SPAN.endM) * 0.5;
    const riverMesh = new THREE.Mesh(new THREE.PlaneGeometry(riverLen + 4, 232), riverMat);
    riverMesh.rotation.x = -Math.PI / 2;
    riverMesh.position.set(riverCenter, ROAD_DATUM_Y + 0.65, -126);
    riverMesh.receiveShadow = true;
    tile.add(riverMesh);

    // Subtle sunlit river ripple/glint bands
    for (let i = 0; i < 16; i++) {
      const gx = RIVER_BRIDGE_SPAN.startM + 12 + (i * 15.8) % (riverLen - 24);
      const gz = -22 - (i * 13.7) % 130;
      const gW = 8 + (i % 4) * 3.5;
      const glint = new THREE.Mesh(new THREE.PlaneGeometry(gW, 0.95), glintMat);
      glint.rotation.x = -Math.PI / 2;
      glint.position.set(gx, ROAD_DATUM_Y + 0.72, gz);
      tile.add(glint);
      glints.push(glint);
    }

    // Concrete riverbank abutment walls at 960m and 1220m
    for (const ax of [RIVER_BRIDGE_SPAN.startM, RIVER_BRIDGE_SPAN.endM]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.2, 220), abutmentMat);
      wall.position.set(ax, ROAD_DATUM_Y - 1.55, -118);
      wall.receiveShadow = true;
      tile.add(wall);
    }

    return { tile, glints };
  };

  const terrainTiles = [buildTerrainTile(), buildTerrainTile()];
  for (const tt of terrainTiles) group.add(tt.tile);

  // 2. Layered atmospheric distant mountain ridges (slow parallax)
  const nearRidge = buildMountainRidge(WORLD_RHYTHM.mountainZ + 36, 701, 0x6c8ca8, 1.55);
  const farRidge = buildMountainRidge(WORLD_RHYTHM.mountainZ - 10, 702, 0x85a4be, 2.15);
  group.add(nearRidge);
  group.add(farRidge);

  // 3. Build 8 micro-voxel building archetypes
  const terraData = makeGabledHouseGeometry("terracotta");
  const slateData = makeGabledHouseGeometry("slate");
  const modernData = makeModernTwoStoryGeometry();
  const aptData = makeMidRiseApartmentGeometry();
  const shopData = makeCornerShopGeometry();
  const shedData = makeSuburbanShedGeometry();
  const mintData = makeGabledHouseGeometry("mint");
  const brickData = makeBrickTownhouseGeometry();

  const voxelMat = createVoxelMaterial({ roughness: 0.87, metalness: 0.04 });

  // 4. Deterministic 1280m macro-route building layout — strictly obeys hasRooftopAt(x)!
  const rng = createSeededRng(SECTION_SEED + 399);
  const TILE_SPAN = ROUTE_CYCLE_M;

  const placements: Record<
    "terra" | "slate" | "modern" | "apt" | "shop" | "shed" | "mint" | "brick",
    BuildingPlacement[]
  > = {
    terra: [],
    slate: [],
    modern: [],
    apt: [],
    shop: [],
    shed: [],
    mint: [],
    brick: []
  };

  // Row 1 (Track 3 runnable rooftops at z ≈ -28m): ONLY where hasRooftopAt(x) is true!
  const suburbHeroPool: (keyof typeof placements)[] = [
    "terra",
    "modern",
    "mint",
    "slate",
    "brick",
    "terra",
    "shed",
    "modern"
  ];
  const commercialHeroPool: (keyof typeof placements)[] = [
    "shop",
    "brick",
    "modern",
    "shop",
    "brick",
    "slate"
  ];
  let heroIdx = 0;
  for (let x = 4.0; x < TILE_SPAN - 4.0; x += 11.4) {
    if (!hasRooftopAt(x)) continue;
    // Leave clear setback right around the Zone 2 Gas Station (x=468m)
    if (Math.abs(x - 468) < 13.5) continue;
    const isCommercial = x >= 360 && x < 665;
    const pool = isCommercial ? commercialHeroPool : suburbHeroPool;
    const key = pool[heroIdx % pool.length];
    heroIdx++;
    placements[key].push({
      localX: x + (rng() - 0.5) * 1.1,
      y: ROAD_DATUM_Y - 0.04,
      z: TRACKS.rooftop.z + (rng() - 0.5) * 1.4,
      rotY: (rng() - 0.5) * 0.06,
      scale: 0.96 + rng() * 0.08
    });
  }

  // Row 2 (Mid-ground tier at z = -44m .. -52m)
  const suburbMidPool: (keyof typeof placements)[] = [
    "apt",
    "brick",
    "modern",
    "mint",
    "slate",
    "terra"
  ];
  const commercialMidPool: (keyof typeof placements)[] = [
    "apt",
    "apt",
    "brick",
    "shop",
    "modern",
    "apt"
  ];
  let midIdx = 0;
  for (let x = 3.0; x < TILE_SPAN - 3.0; x += 13.5) {
    if (!hasRooftopAt(x)) continue;
    const isCommercial = x >= 360 && x < 665;
    const pool = isCommercial ? commercialMidPool : suburbMidPool;
    const key = pool[midIdx % pool.length];
    midIdx++;
    placements[key].push({
      localX: x + (rng() - 0.5) * 2.0,
      y: ROAD_DATUM_Y - 0.04,
      z: -44.5 - rng() * 7.0,
      rotY: (rng() - 0.5) * 0.12,
      scale: isCommercial ? 1.02 + rng() * 0.14 : 0.96 + rng() * 0.12
    });
  }

  // Row 3 (Far valley tier at z = -64m .. -80m)
  const farPool: (keyof typeof placements)[] = ["apt", "brick", "mint", "slate", "modern", "terra", "shed"];
  let farIdx = 0;
  for (let x = 6.0; x < TILE_SPAN - 6.0; x += 16.5) {
    if (!hasRooftopAt(x)) continue;
    const key = farPool[farIdx % farPool.length];
    farIdx++;
    placements[key].push({
      localX: x + (rng() - 0.5) * 3.0,
      y: ROAD_DATUM_Y - 0.04,
      z: -64.0 - rng() * 15.0,
      rotY: (rng() - 0.5) * 0.18,
      scale: 1.0 + rng() * 0.16
    });
  }

  const createTiled = (geo: THREE.BufferGeometry, list: BuildingPlacement[]) => {
    const mesh = new THREE.InstancedMesh(geo, voxelMat, Math.max(1, list.length * 2));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    group.add(mesh);
    return { mesh, list };
  };

  const batches = [
    createTiled(terraData.geometry, placements.terra),
    createTiled(slateData.geometry, placements.slate),
    createTiled(modernData.geometry, placements.modern),
    createTiled(aptData.geometry, placements.apt),
    createTiled(shopData.geometry, placements.shop),
    createTiled(shedData.geometry, placements.shed),
    createTiled(mintData.geometry, placements.mint),
    createTiled(brickData.geometry, placements.brick)
  ];

  const dummy = new THREE.Object3D();
  let lastTile = Number.NaN;

  const update = (carX: number, simTime = 0) => {
    // Slow parallax on distant mountains
    nearRidge.position.x = carX * 0.92;
    farRidge.position.x = carX * 0.96;

    // Gentle shimmer on river sun-glints
    glintMat.emissiveIntensity = 0.42 + 0.25 * Math.sin(simTime * 3.6);

    const baseTileX = Math.floor((carX - TILE_SPAN * 0.5) / TILE_SPAN) * TILE_SPAN;
    if (baseTileX === lastTile) return;
    lastTile = baseTileX;

    terrainTiles[0].tile.position.x = baseTileX;
    terrainTiles[1].tile.position.x = baseTileX + TILE_SPAN;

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

  update(0, 0);

  return {
    group,
    stats: {
      gabledTerracotta: { ...terraData.stats, instances: placements.terra.length * 2 },
      gabledSlate: { ...slateData.stats, instances: placements.slate.length * 2 },
      modernTwoStory: { ...modernData.stats, instances: placements.modern.length * 2 },
      midRiseApartment: { ...aptData.stats, instances: placements.apt.length * 2 },
      cornerShop: { ...shopData.stats, instances: placements.shop.length * 2 },
      suburbanShed: { ...shedData.stats, instances: placements.shed.length * 2 },
      mintVilla: { ...mintData.stats, instances: placements.mint.length * 2 },
      brickTownhouse: { ...brickData.stats, instances: placements.brick.length * 2 }
    },
    update
  };
}
