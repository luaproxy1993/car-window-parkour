import * as THREE from "three";
import {
  SECTION_SEED,
  TRACKS,
  WORLD_RHYTHM,
  createSeededRng,
  getPowerlineY
} from "../layout/suburbanLayout";
import { VoxelGrid, jitterColor } from "../voxels/VoxelGrid";
import { buildGreedyVoxelMesh, createVoxelMaterial, type VoxelMeshStats } from "../voxels/greedyMesher";

export interface PowerlineAssetSummary {
  readonly utilityPole: VoxelMeshStats & { instances: number };
  readonly latticeTower: VoxelMeshStats & { instances: number };
}

export interface PowerlineSystem {
  readonly group: THREE.Group;
  readonly stats: PowerlineAssetSummary;
  update(carX: number): void;
}

/**
 * Micro-voxel Roadside Concrete Utility Pole (voxelSize = 0.12m, height = 7.5m)
 * with crossbars, cylindrical transformer drum, ceramic insulators & streetlamp.
 */
function makeUtilityPoleGeometry() {
  const rng = createSeededRng(SECTION_SEED + 201);
  // 22 x 66 x 22 voxels @ 0.12m -> 2.64m x 7.92m x 2.64m
  const g = new VoxelGrid(22, 66, 22);
  const cx = 11;
  const cz = 11;

  // Tapered weathered concrete shaft
  for (let y = 0; y < 63; y++) {
    const r = y < 18 ? 2 : 1;
    const grime = y < 8 ? 0x9b9890 : 0xbcb9b1;
    g.fillBox(cx - r, y, cz - r, cx + r, y + 1, cz + r, grime, rng, 0.04);
  }
  // Base concrete collar & yellow-black hazard wrap near bottom
  g.fillBox(cx - 2, 0, cz - 2, cx + 2, 3, cz + 2, 0x8e8b84, rng, 0.04);
  for (let y = 7; y < 13; y++) {
    const band = y % 2 === 0 ? 0xe4b829 : 0x2c2e32;
    g.fillBox(cx - 2, y, cz - 2, cx + 2, y + 1, cz + 2, band);
  }

  // Dual steel/timber crossbars (at y = 44 -> 5.28m, and y = 55 -> 6.60m)
  const crossYs = [44, 55];
  for (const cy of crossYs) {
    g.fillBox(cx - 1, cy, cz - 9, cx + 1, cy + 2, cz + 10, 0x5c646d, rng, 0.04);
    // Diagonal steel braces under crossbar
    g.fillLine(cx, cy - 5, cz, cx, cy, cz - 6, 0x4d545c, 0);
    g.fillLine(cx, cy - 5, cz, cx, cy, cz + 6, 0x4d545c, 0);

    // Hanging white/grey ceramic insulator stacks
    for (const iz of [cz - 8, cz - 3, cz + 3, cz + 8]) {
      g.set(cx, cy + 2, iz, 0xe8ecee);
      g.set(cx, cy + 3, iz, 0xbfc7cd);
      g.set(cx, cy + 4, iz, 0xe8ecee);
    }
  }

  // Cylindrical dark-grey transformer drum mounted on side of pole
  g.fillEllipsoid(cx + 3.5, 36, cz + 1.5, 2.5, 4.2, 2.5, () => jitterColor(0x5a6168, rng, 0.04));
  // Transformer cooling fins & top bushings
  g.fillBox(cx + 1, 33, cz + 1, cx + 3, 39, cz + 2, 0x484e54);
  g.set(cx + 3, 41, cz + 1, 0xdce2e6);
  g.set(cx + 4, 41, cz + 2, 0xdce2e6);

  // Curved roadside streetlamp arm facing +Z (toward highway)
  g.fillLine(cx, 50, cz + 1, cx, 53, cz + 8, 0x7b848d, 0);
  g.fillBox(cx - 1, 52, cz + 7, cx + 1, 54, cz + 10, 0x626a72);
  g.fillBox(cx - 1, 51, cz + 8, cx + 1, 52, cz + 10, 0xfff3cf);

  return buildGreedyVoxelMesh(g, { voxelSize: 0.12, origin: [cx, 0, cz] });
}

/**
 * Micro-voxel Steel Lattice Transmission Tower (voxelSize = 0.20m, height = 19.2m)
 * Tapered 4-leg truss, 3D X-bracing, 3 tiers of cross-arms, ceramic insulator stacks,
 * red-and-white aviation warning bands on upper tiers, and concrete footings.
 */
function makeLatticeTowerGeometry() {
  const rng = createSeededRng(SECTION_SEED + 202);
  // 32 x 98 x 44 voxels @ 0.20m -> 6.4m x 19.6m x 8.8m
  const g = new VoxelGrid(32, 98, 44);
  const cx = 16;
  const cz = 22;

  const legColor = (y: number): number => {
    // Upper-tier red-and-white aviation warning bands
    if (y >= 64) {
      const band = Math.floor((y - 64) / 6) % 2;
      return jitterColor(band === 0 ? 0xe03d2e : 0xf2f4f0, rng, 0.025);
    }
    return jitterColor(0x9ca8b4, rng, 0.045);
  };

  // Tapered half-width as a function of Y
  const halfAt = (y: number): number => {
    if (y <= 56) {
      return 10.5 - (y / 56) * 7.2; // 10.5 -> 3.3
    }
    return 3.3 - ((y - 56) / 38) * 1.5; // 3.3 -> 1.8
  };

  // 4 concrete footing piers at corners
  const baseH = Math.round(halfAt(0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = cx + sx * baseH;
      const fz = cz + sz * baseH;
      g.fillBox(fx - 2, 0, fz - 2, fx + 3, 5, fz + 3, 0xb8b4ab, rng, 0.04);
    }
  }

  // Build stacked truss bays with 4 corner legs, horizontal rings & 3D X-bracing
  const bayYs = [4, 16, 28, 40, 52, 62, 72, 82, 92];
  for (let i = 0; i < bayYs.length - 1; i++) {
    const y0 = bayYs[i];
    const y1 = bayYs[i + 1];
    const h0 = halfAt(y0);
    const h1 = halfAt(y1);

    const c0: [number, number][] = [
      [cx - h0, cz - h0],
      [cx + h0, cz - h0],
      [cx + h0, cz + h0],
      [cx - h0, cz + h0]
    ];
    const c1: [number, number][] = [
      [cx - h1, cz - h1],
      [cx + h1, cz - h1],
      [cx + h1, cz + h1],
      [cx - h1, cz + h1]
    ];

    // 4 main corner legs
    for (let k = 0; k < 4; k++) {
      g.fillLine(c0[k][0], y0, c0[k][1], c1[k][0], y1, c1[k][1], (_x, y) => legColor(y), 0);
      // Thicken lower legs slightly
      if (y0 < 28) {
        g.fillLine(
          c0[k][0] + (k === 0 || k === 3 ? 1 : -1),
          y0,
          c0[k][1],
          c1[k][0] + (k === 0 || k === 3 ? 1 : -1),
          y1,
          c1[k][1],
          (_x, y) => legColor(y),
          0
        );
      }
    }

    // Horizontal ring & X-bracing on all 4 truss faces
    for (let k = 0; k < 4; k++) {
      const next = (k + 1) % 4;
      g.fillLine(c1[k][0], y1, c1[k][1], c1[next][0], y1, c1[next][1], (_x, y) => legColor(y), 0);
      // X diagonals
      g.fillLine(c0[k][0], y0, c0[k][1], c1[next][0], y1, c1[next][1], (_x, y) => legColor(y), 0);
      g.fillLine(c0[next][0], y0, c0[next][1], c1[k][0], y1, c1[k][1], (_x, y) => legColor(y), 0);
    }
  }

  // Top spire peak
  g.fillLine(cx - 2, 92, cz - 2, cx, 97, cz, 0xd2382a, 0);
  g.fillLine(cx + 2, 92, cz - 2, cx, 97, cz, 0xd2382a, 0);
  g.fillLine(cx + 2, 92, cz + 2, cx, 97, cz, 0xd2382a, 0);
  g.fillLine(cx - 2, 92, cz + 2, cx, 97, cz, 0xd2382a, 0);

  // 3 tiers of cantilevered cross-arms (extending along Z so Photo 3 side silhouette is unmistakable!)
  const arms = [
    { y: 58, reach: 16 },
    { y: 74, reach: 18 },
    { y: 88, reach: 14 }
  ];
  for (const arm of arms) {
    const hw = Math.round(halfAt(arm.y));
    const col = legColor(arm.y);
    // Main horizontal arm chord
    g.fillLine(cx - hw, arm.y, cz - arm.reach, cx - hw, arm.y, cz + arm.reach, col, 0);
    g.fillLine(cx + hw, arm.y, cz - arm.reach, cx + hw, arm.y, cz + arm.reach, col, 0);
    // Upper tension chords tapering to tip
    g.fillLine(cx - hw, arm.y + 4, cz - hw, cx, arm.y + 1, cz - arm.reach, col, 0);
    g.fillLine(cx + hw, arm.y + 4, cz - hw, cx, arm.y + 1, cz - arm.reach, col, 0);
    g.fillLine(cx - hw, arm.y + 4, cz + hw, cx, arm.y + 1, cz + arm.reach, col, 0);
    g.fillLine(cx + hw, arm.y + 4, cz + hw, cx, arm.y + 1, cz + arm.reach, col, 0);

    // Hanging ceramic insulator stacks at arm tips
    for (const tipZ of [cz - arm.reach, cz + arm.reach]) {
      for (let dy = 1; dy <= 5; dy++) {
        g.set(cx, arm.y - dy, tipZ, dy % 2 === 0 ? 0xe6ebee : 0xaab5be);
      }
    }
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.16, origin: [cx, 0, cz], aoCurve: [1.0, 0.88, 0.76, 0.64] });
}

/** Build one seamless catenary ribbon mesh spanning [0, spanM] */
function makeCatenarySpanGeometry(spanM: number, sagM: number, radiusM: number): THREE.BufferGeometry {
  const segs = 18;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const x = u * spanM;
    const y = -4.0 * u * (1.0 - u) * sagM;
    pts.push(new THREE.Vector3(x, y, 0));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, segs, radiusM, 5, false);
}

export function buildPowerlines(scene: THREE.Scene): PowerlineSystem {
  const group = new THREE.Group();
  group.name = "MicroVoxelPowerlines";
  scene.add(group);

  const poleData = makeUtilityPoleGeometry();
  const towerData = makeLatticeTowerGeometry();

  const poleMat = createVoxelMaterial({ roughness: 0.86, metalness: 0.08 });
  const towerMat = createVoxelMaterial({ roughness: 0.62, metalness: 0.10 });

  // 1. Roadside Concrete Utility Poles along TRACKS.powerline
  const poleSpacing = WORLD_RHYTHM.utilityPoleSpacingM;
  const poleCount = Math.ceil((WORLD_RHYTHM.visibleHalfSpanX * 2) / poleSpacing) + 4;
  const poleMesh = new THREE.InstancedMesh(poleData.geometry, poleMat, poleCount);
  poleMesh.castShadow = true;
  poleMesh.receiveShadow = true;
  poleMesh.frustumCulled = false;
  group.add(poleMesh);

  // 2. Hero Steel Lattice Transmission Towers at z = -18.5m
  const towerSpacing = WORLD_RHYTHM.latticeTowerSpacingM;
  const towerCount = Math.ceil((WORLD_RHYTHM.visibleHalfSpanX * 2) / towerSpacing) + 4;
  const towerMesh = new THREE.InstancedMesh(towerData.geometry, towerMat, towerCount);
  towerMesh.castShadow = true;
  towerMesh.receiveShadow = true;
  towerMesh.frustumCulled = false;
  group.add(towerMesh);

  // 3. Crisp Dark Catenary Cables (3 roadside wires + 6 high-voltage tower wires)
  const wireMat = new THREE.MeshStandardMaterial({
    color: 0x1e242c,
    roughness: 0.72,
    metalness: 0.35
  });

  // Roadside wires aligned exactly with getPowerlineY(worldX) on TRACKS.powerline
  const roadWireGeo = makeCatenarySpanGeometry(poleSpacing, WORLD_RHYTHM.powerlineSagM, 0.032);
  const roadWireOffsets: readonly [number, number][] = [
    [0.0, 0.0], // Main runnable Track 2 wire
    [0.08, -0.95],
    [1.32, -0.95],
    [1.32, 0.95]
  ];
  const roadWireMesh = new THREE.InstancedMesh(
    roadWireGeo,
    wireMat,
    poleCount * roadWireOffsets.length
  );
  roadWireMesh.frustumCulled = false;
  group.add(roadWireMesh);

  // High-voltage transmission cables sweeping between steel lattice tower cross-arms
  const hvWireGeo = makeCatenarySpanGeometry(towerSpacing, 1.85, 0.036);
  const hvWireOffsets: readonly [number, number][] = [
    [8.5, -2.56],
    [8.5, 2.56],
    [11.0, -2.88],
    [11.0, 2.88],
    [13.3, -2.24],
    [13.3, 2.24]
  ];
  const hvWireMesh = new THREE.InstancedMesh(
    hvWireGeo,
    wireMat,
    towerCount * hvWireOffsets.length
  );
  hvWireMesh.frustumCulled = false;
  group.add(hvWireMesh);

  // Sanity reference to getPowerlineY so layout stays coupled
  const baseWireY = getPowerlineY(0);

  const dummy = new THREE.Object3D();

  const update = (carX: number) => {
    const startPole = Math.floor((carX - WORLD_RHYTHM.visibleHalfSpanX) / poleSpacing) * poleSpacing;
    let rwIdx = 0;
    for (let i = 0; i < poleCount; i++) {
      const px = startPole + i * poleSpacing;
      dummy.position.set(px, 0, TRACKS.powerline.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      poleMesh.setMatrixAt(i, dummy.matrix);

      for (const [dy, dz] of roadWireOffsets) {
        dummy.position.set(px, baseWireY + dy, TRACKS.powerline.z + dz);
        dummy.updateMatrix();
        roadWireMesh.setMatrixAt(rwIdx++, dummy.matrix);
      }
    }
    poleMesh.instanceMatrix.needsUpdate = true;
    roadWireMesh.instanceMatrix.needsUpdate = true;

    // Offset towers so a hero tower stands prominently in frame at t=0.80..1.60s and t=3.20..4.00s
    const startTower =
      Math.floor((carX - WORLD_RHYTHM.visibleHalfSpanX) / towerSpacing) * towerSpacing + 14.0;
    let hvIdx = 0;
    for (let i = 0; i < towerCount; i++) {
      const tx = startTower + i * towerSpacing;
      dummy.position.set(tx, 0, WORLD_RHYTHM.latticeTowerZ);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      towerMesh.setMatrixAt(i, dummy.matrix);

      for (const [yH, dz] of hvWireOffsets) {
        dummy.position.set(tx, yH, WORLD_RHYTHM.latticeTowerZ + dz);
        dummy.updateMatrix();
        hvWireMesh.setMatrixAt(hvIdx++, dummy.matrix);
      }
    }
    towerMesh.instanceMatrix.needsUpdate = true;
    hvWireMesh.instanceMatrix.needsUpdate = true;
  };

  update(0);

  return {
    group,
    stats: {
      utilityPole: { ...poleData.stats, instances: poleCount },
      latticeTower: { ...towerData.stats, instances: towerCount }
    },
    update
  };
}
