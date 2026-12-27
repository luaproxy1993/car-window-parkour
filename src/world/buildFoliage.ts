import * as THREE from "three";
import { SECTION_SEED, createSeededRng } from "../layout/suburbanLayout";
import { ROUTE_CYCLE_M, isRiverAt } from "../layout/routeZones";
import { VoxelGrid, jitterColor, shadeColor } from "../voxels/VoxelGrid";
import { buildGreedyVoxelMesh, createVoxelMaterial, type VoxelMeshStats } from "../voxels/greedyMesher";

export interface FoliageAssetSummary {
  readonly cedar: VoxelMeshStats & { instances: number };
  readonly broadLeaf: VoxelMeshStats & { instances: number };
  readonly hedgerow: VoxelMeshStats & { instances: number };
}

export interface FoliageSystem {
  readonly group: THREE.Group;
  readonly stats: FoliageAssetSummary;
  update(carX: number): void;
}

/** Archetype 1: Tall Cedar / Cypress (voxelSize = 0.15m, ~6.3m tall) */
function makeTallCedarGeometry() {
  const rng = createSeededRng(SECTION_SEED + 301);
  const g = new VoxelGrid(20, 44, 20);
  const cx = 10;
  const cz = 10;

  // Dark textured bark trunk + small root flare
  g.fillBox(cx - 1, 0, cz - 1, cx + 1, 14, cz + 1, 0x4b382a, rng, 0.06);
  g.fillBox(cx - 2, 0, cz - 1, cx + 2, 2, cz + 1, 0x423124, rng, 0.05);
  g.fillBox(cx - 1, 0, cz - 2, cx + 1, 2, cz + 2, 0x423124, rng, 0.05);

  // Tapered multi-tier conifer foliage clusters (dark emerald base -> sunlit olive tips)
  const tiers = [
    { y: 12, rx: 7.2, ry: 4.5, rz: 7.2 },
    { y: 18, rx: 6.2, ry: 4.5, rz: 6.2 },
    { y: 24, rx: 5.1, ry: 4.2, rz: 5.1 },
    { y: 30, rx: 3.9, ry: 4.0, rz: 3.9 },
    { y: 35, rx: 2.7, ry: 3.5, rz: 2.7 },
    { y: 39, rx: 1.5, ry: 2.8, rz: 1.5 }
  ];

  for (const tier of tiers) {
    g.fillEllipsoid(
      cx + (rng() - 0.5) * 0.8,
      tier.y,
      cz + (rng() - 0.5) * 0.8,
      tier.rx,
      tier.ry,
      tier.rz,
      (x, y, z) => {
        const dy = (y - tier.y) / tier.ry;
        const sunSide = (x - cx) * 0.04 + (z - cz) * 0.04;
        const hNorm = y / 42;
        const shade = dy + sunSide + hNorm * 0.35;
        let base = 0x3d6b3b;
        if (shade > 0.60) base = 0x76a14c;
        else if (shade > 0.18) base = 0x528243;
        else if (shade < -0.3) base = 0x2f5432;
        return jitterColor(base, rng, 0.06);
      },
      rng,
      0.22
    );
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.15, origin: [cx, 0, cz], aoCurve: [1.0, 0.86, 0.73, 0.60] });
}

/** Archetype 2: Lush Broad-Leaf Roadside Tree (voxelSize = 0.16m, ~5.6m tall) */
function makeBroadLeafTreeGeometry() {
  const rng = createSeededRng(SECTION_SEED + 302);
  const g = new VoxelGrid(32, 36, 32);
  const cx = 16;
  const cz = 16;

  // Slightly curved trunk with forked branches
  g.fillLine(cx, 0, cz, cx - 1, 14, cz + 1, () => jitterColor(0x564030, rng, 0.06), 1);
  g.fillBox(cx - 2, 0, cz - 2, cx + 2, 2, cz + 2, 0x4a3627, rng, 0.06);
  g.fillLine(cx - 1, 12, cz + 1, cx - 6, 20, cz - 2, 0x523c2c, 1);
  g.fillLine(cx - 1, 13, cz + 1, cx + 6, 21, cz + 3, 0x523c2c, 1);
  g.fillLine(cx - 1, 13, cz + 1, cx + 1, 22, cz - 5, 0x523c2c, 1);

  // Organic multi-cluster leaf crown with 4-tone sunlit-to-shaded voxel colors
  const puffs = [
    { x: cx, y: 24, z: cz, rx: 9.5, ry: 6.5, rz: 9.5 },
    { x: cx - 7, y: 21, z: cz - 2, rx: 6.8, ry: 5.2, rz: 6.8 },
    { x: cx + 7, y: 22, z: cz + 3, rx: 6.5, ry: 5.0, rz: 6.5 },
    { x: cx + 2, y: 23, z: cz - 6, rx: 6.2, ry: 4.8, rz: 6.2 },
    { x: cx - 3, y: 28, z: cz + 2, rx: 6.5, ry: 4.5, rz: 6.5 },
    { x: cx + 5, y: 27, z: cz - 2, rx: 5.5, ry: 4.2, rz: 5.5 }
  ];

  for (const p of puffs) {
    g.fillEllipsoid(
      p.x,
      p.y,
      p.z,
      p.rx,
      p.ry,
      p.rz,
      (x, y, z) => {
        const up = (y - 18) / 14;
        const sun = ((x - cx) + (z - cz)) * 0.03;
        const v = up + sun;
        let base = 0x55883e;
        if (v > 0.68) base = 0x95be56; // warm sunlit top canopy
        else if (v > 0.32) base = 0x6ea046;
        else if (v < 0.08) base = 0x396331; // shaded emerald underside
        return jitterColor(base, rng, 0.065);
      },
      rng,
      0.26
    );
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.16, origin: [cx, 0, cz], aoCurve: [1.0, 0.86, 0.73, 0.60] });
}

/** Archetype 3: Trimmed Roadside Hedgerow / Shrub Cluster (voxelSize = 0.14m, ~3.4m wide) */
function makeHedgerowGeometry() {
  const rng = createSeededRng(SECTION_SEED + 303);
  const g = new VoxelGrid(26, 14, 14);
  const cx = 13;
  const cz = 7;

  const blobs = [
    { x: 6, y: 4.5, z: 7, rx: 5.8, ry: 4.4, rz: 5.2 },
    { x: 13, y: 5.4, z: 6.8, rx: 6.5, ry: 5.2, rz: 5.6 },
    { x: 20, y: 4.2, z: 7.2, rx: 5.6, ry: 4.2, rz: 5.0 }
  ];

  for (const b of blobs) {
    g.fillEllipsoid(
      b.x,
      b.y,
      b.z,
      b.rx,
      b.ry,
      b.rz,
      (x, y, z) => {
        const up = y / 11;
        const sun = (z - cz) * 0.05;
        let base = 0x4c7c3b;
        if (up + sun > 0.72) base = 0x86b04d;
        else if (up + sun > 0.38) base = 0x629443;
        else if (up < 0.22) base = 0x355c2e;
        // Occasional tiny sunlit blossom/bud highlight
        if (up > 0.65 && rng() < 0.025) {
          return shadeColor(0xe9d98b, 0.96 + rng() * 0.08);
        }
        return jitterColor(base, rng, 0.06);
      },
      rng,
      0.24
    );
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.14, origin: [cx, 0, cz], aoCurve: [1.0, 0.86, 0.73, 0.60] });
}

interface FoliagePlacement {
  localX: number;
  y: number;
  z: number;
  rotY: number;
  scale: number;
}

export function buildFoliage(scene: THREE.Scene): FoliageSystem {
  const group = new THREE.Group();
  group.name = "MicroVoxelFoliage";
  scene.add(group);

  const cedarMeshData = makeTallCedarGeometry();
  const broadMeshData = makeBroadLeafTreeGeometry();
  const hedgeMeshData = makeHedgerowGeometry();

  const mat = createVoxelMaterial({ roughness: 0.90, metalness: 0.02 });

  const TILE_SPAN = ROUTE_CYCLE_M;
  const rng = createSeededRng(SECTION_SEED + 499);

  const cedarList: FoliagePlacement[] = [];
  const broadList: FoliagePlacement[] = [];
  const hedgeList: FoliagePlacement[] = [];

  // Roadside hedgerows & embankment trees (ZERO over River Bridge 955..1225m!)
  for (let x = 3.0; x < TILE_SPAN - 3.0; x += 8.2) {
    if (isRiverAt(x) || isRiverAt(x - 6) || isRiverAt(x + 6)) continue;
    // Skip right in front of Zone 2 Gas Station & Overpass
    if (Math.abs(x - 468) < 14 || Math.abs(x - 518) < 10) continue;

    const isCountryside = x >= 660 && x < 955;
    const isCommercial = x >= 360 && x < 660;

    if (!isCommercial || rng() < 0.45) {
      hedgeList.push({
        localX: x + (rng() - 0.5) * 1.4,
        y: -0.02,
        z: -14.2 - rng() * 1.8,
        rotY: (rng() - 0.5) * 0.2,
        scale: 0.85 + rng() * 0.3
      });
    }

    // Sparse rural windbreak trees in countryside, lush trees in suburbs
    const treeChance = isCountryside ? 0.24 : isCommercial ? 0.32 : 0.62;
    if (rng() < treeChance) {
      const treeZ = -16.8 - rng() * 3.8;
      if (rng() < 0.55) {
        broadList.push({
          localX: x + (rng() - 0.5) * 2.0,
          y: -0.04,
          z: treeZ,
          rotY: rng() * Math.PI * 2,
          scale: 0.82 + rng() * 0.32
        });
      } else {
        cedarList.push({
          localX: x + (rng() - 0.5) * 2.0,
          y: -0.04,
          z: treeZ,
          rotY: rng() * Math.PI * 2,
          scale: 0.85 + rng() * 0.38
        });
      }
    }
  }

  // Mid-ground neighborhood & countryside hillside trees (ZERO over River Bridge!)
  for (let x = 6.0; x < TILE_SPAN - 6.0; x += 14.0) {
    if (isRiverAt(x) || isRiverAt(x - 8) || isRiverAt(x + 8)) continue;
    const isCountryside = x >= 660 && x < 955;
    if (isCountryside && rng() < 0.65) continue; // Keep countryside open for windmills/greenhouses/silos

    const z = -36.5 - rng() * 24.0;
    const lx = x + (rng() - 0.5) * 4.0;
    if (rng() < 0.52) {
      broadList.push({
        localX: lx,
        y: -0.05,
        z,
        rotY: rng() * Math.PI * 2,
        scale: 0.95 + rng() * 0.42
      });
    } else {
      cedarList.push({
        localX: lx,
        y: -0.05,
        z,
        rotY: rng() * Math.PI * 2,
        scale: 0.95 + rng() * 0.48
      });
    }
  }

  const createTiledInstanced = (
    geo: THREE.BufferGeometry,
    placements: FoliagePlacement[]
  ) => {
    const copies = 2;
    const mesh = new THREE.InstancedMesh(geo, mat, Math.max(1, placements.length * copies));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    group.add(mesh);
    return { mesh, placements };
  };

  const cedarInst = createTiledInstanced(cedarMeshData.geometry, cedarList);
  const broadInst = createTiledInstanced(broadMeshData.geometry, broadList);
  const hedgeInst = createTiledInstanced(hedgeMeshData.geometry, hedgeList);

  const dummy = new THREE.Object3D();
  const updateBatch = (
    batch: { mesh: THREE.InstancedMesh; placements: FoliagePlacement[] },
    baseTileX: number
  ) => {
    let idx = 0;
    for (let copy = 0; copy < 2; copy++) {
      const originX = baseTileX + copy * TILE_SPAN;
      for (const p of batch.placements) {
        dummy.position.set(originX + p.localX, p.y, p.z);
        dummy.rotation.set(0, p.rotY, 0);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        batch.mesh.setMatrixAt(idx++, dummy.matrix);
      }
    }
    batch.mesh.instanceMatrix.needsUpdate = true;
  };

  let lastTile = Number.NaN;
  const update = (carX: number) => {
    const baseTileX = Math.floor((carX - TILE_SPAN * 0.5) / TILE_SPAN) * TILE_SPAN;
    if (baseTileX === lastTile) return;
    lastTile = baseTileX;
    updateBatch(cedarInst, baseTileX);
    updateBatch(broadInst, baseTileX);
    updateBatch(hedgeInst, baseTileX);
  };

  update(0);

  return {
    group,
    stats: {
      cedar: { ...cedarMeshData.stats, instances: cedarList.length * 2 },
      broadLeaf: { ...broadMeshData.stats, instances: broadList.length * 2 },
      hedgerow: { ...hedgeMeshData.stats, instances: hedgeList.length * 2 }
    },
    update
  };
}
