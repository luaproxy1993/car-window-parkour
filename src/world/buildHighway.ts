import * as THREE from "three";
import { isRiverAt } from "../layout/routeZones";
import {
  ROAD_DATUM_Y,
  SECTION_SEED,
  TRACKS,
  WORLD_RHYTHM,
  createSeededRng
} from "../layout/suburbanLayout";
import { VoxelGrid, jitterColor, shadeColor } from "../voxels/VoxelGrid";
import { buildGreedyVoxelMesh, createVoxelMaterial, type VoxelMeshStats } from "../voxels/greedyMesher";

export interface HighwayAssetSummary {
  readonly jerseyBarrier: VoxelMeshStats & { instances: number };
  readonly wBeamGuardrail: VoxelMeshStats & { instances: number };
  readonly delineatorPost: VoxelMeshStats & { instances: number };
  readonly highwayGantry: VoxelMeshStats & { instances: number };
}

export interface HighwaySystem {
  readonly group: THREE.Group;
  readonly stats: HighwayAssetSummary;
  update(carX: number): void;
}

/**
 * Micro-voxel Weathered Concrete Jersey Barrier (voxelSize = 0.10m, length = 8.0m, height = 1.05m).
 * Aligned exactly with TRACKS.guardrail (surfaceY = 1.05m).
 */
function makeJerseyBarrierGeometry() {
  const rng = createSeededRng(SECTION_SEED + 101);
  // 80 x 11 x 8 voxels @ 0.10m -> 8.0m long x 1.10m (top capped cleanly at 1.05m via y offset) x 0.80m wide
  const g = new VoxelGrid(80, 11, 8);

  const concreteBase = 0xd6d2ca;
  for (let x = 0; x < 80; x++) {
    // Vertical expansion joint seam at segment ends & midpoint
    const isJoint = x === 0 || x === 79 || x === 39 || x === 40;
    for (let y = 0; y < 11; y++) {
      // Authentic New Jersey sloped barrier profile
      let zMin = 0;
      let zMax = 8;
      if (y >= 2 && y <= 4) {
        zMin = 1;
        zMax = 7;
      } else if (y >= 5) {
        zMin = 2;
        zMax = 6;
      }

      // Bottom-to-top road grime gradient + sunlit top
      const grime = y < 3 ? 0.80 + y * 0.06 : y >= 9 ? 1.04 : 0.96 + y * 0.01;
      for (let z = zMin; z < zMax; z++) {
        // Subtle top-edge chipping on a few voxels
        if (y === 10 && (z === 2 || z === 5) && rng() < 0.04) continue;
        // Expansion joint indentation on outer faces
        if (isJoint && (z === zMin || z === zMax - 1) && y >= 1) continue;
        let c = shadeColor(concreteBase, grime);
        // Subtle horizontal wheel-spray band near lower wall
        if (y === 2 || y === 3) c = shadeColor(c, 0.92);
        c = jitterColor(c, rng, 0.035);
        g.set(x, y, z, c);
      }
    }
  }

  // Bright amber & white reflector studs along the top-front bevel
  for (const rx of [12, 32, 52, 72]) {
    g.fillBox(rx, 9, 5, rx + 2, 10, 7, 0xffaa22);
    g.fillBox(rx, 10, 3, rx + 2, 11, 5, 0xf4f4f0);
  }

  // Origin Y = 0.5 voxels so top sits right at TRACKS.guardrail.surfaceY (1.05m)
  return buildGreedyVoxelMesh(g, { voxelSize: 0.1, origin: [40, 0.5, 4] });
}

/**
 * Micro-voxel W-Beam Steel Guardrail (voxelSize = 0.10m, length = 8.0m)
 * mounted on galvanized I-beam posts with orange/red reflectors.
 */
function makeWBeamGuardrailGeometry() {
  const rng = createSeededRng(SECTION_SEED + 102);
  const g = new VoxelGrid(80, 10, 5);

  const steelLight = 0xb8c0c8;
  const steelDark = 0x89939d;
  const postSteel = 0x6f7882;

  // Steel I-beam posts every 2.0m
  for (const px of [6, 26, 46, 66]) {
    g.fillBox(px, 0, 1, px + 2, 9, 3, postSteel, rng, 0.04);
    // Mounting blockout bracket
    g.fillBox(px, 5, 2, px + 2, 8, 4, 0x5c646d);
    // Orange-red reflector tab on top of post
    g.fillBox(px, 8, 3, px + 2, 10, 4, 0xf05023);
  }

  // Corrugated W-beam horizontal rail
  for (let x = 0; x < 80; x++) {
    g.set(x, 5, 3, jitterColor(steelLight, rng, 0.03));
    g.set(x, 6, 4, jitterColor(steelDark, rng, 0.03));
    g.set(x, 7, 3, jitterColor(steelLight, rng, 0.03));
    g.set(x, 6, 3, jitterColor(steelLight, rng, 0.03));
  }

  return buildGreedyVoxelMesh(g, { voxelSize: 0.1, origin: [40, 0, 2.5] });
}

/** Micro-voxel Kilometer Marker / Delineator Post (voxelSize = 0.08m) */
function makeDelineatorPostGeometry() {
  const rng = createSeededRng(SECTION_SEED + 103);
  const g = new VoxelGrid(4, 17, 4);
  g.fillBox(1, 0, 1, 3, 16, 3, 0xe8eae6, rng, 0.03);
  // Dark base sleeve
  g.fillBox(1, 0, 1, 3, 3, 3, 0x3b4046);
  // Bright amber/orange reflective band
  g.fillBox(1, 11, 1, 3, 14, 3, 0xff6f1e);
  // Top cap
  g.fillBox(1, 16, 1, 3, 17, 3, 0x2f343a);
  return buildGreedyVoxelMesh(g, { voxelSize: 0.08, origin: [2, 0, 2] });
}

/**
 * Micro-voxel Overhead Green Directional Highway Gantry Sign (voxelSize = 0.16m)
 * that whips dramatically past in the foreground.
 */
function makeHighwayGantryGeometry() {
  const rng = createSeededRng(SECTION_SEED + 104);
  // Spans across the highway shoulder from z = -5.6m to z = +1.5m (width along Z = 44 voxels)
  // height ~ 6.4m (40 voxels), thickness along X = 12 voxels
  const g = new VoxelGrid(12, 42, 46);
  const steel = 0x9aa4ae;
  const steelDark = 0x737d87;

  // Vertical lattice support pillar on the far side (z = 2..6)
  for (let y = 0; y < 38; y++) {
    g.set(4, y, 2, jitterColor(steel, rng, 0.04));
    g.set(7, y, 2, jitterColor(steel, rng, 0.04));
    g.set(4, y, 5, jitterColor(steel, rng, 0.04));
    g.set(7, y, 5, jitterColor(steel, rng, 0.04));
    if (y % 4 === 0) {
      g.fillBox(4, y, 2, 8, y + 1, 6, steelDark);
    }
  }
  // Concrete plinth at base
  g.fillBox(3, 0, 1, 9, 4, 7, 0xbdb9b0, rng, 0.04);

  // Horizontal overhead truss beam cantilevering out over the road (z = 2..44, y = 33..37)
  g.fillBox(4, 33, 2, 8, 34, 44, steel, rng, 0.03);
  g.fillBox(4, 37, 2, 8, 38, 44, steel, rng, 0.03);
  for (let z = 6; z < 44; z += 4) {
    g.fillLine(4, 33, z, 4, 37, Math.min(43, z + 3), steelDark, 0);
    g.fillLine(7, 33, z, 7, 37, Math.min(43, z + 3), steelDark, 0);
  }

  // Green reflective highway sign board (faces -X and +X, visible as it whips past)
  const signGreen = 0x1a6b43;
  const signBorder = 0xeff3ef;
  g.fillBox(3, 28, 12, 9, 40, 38, signGreen, rng, 0.025);
  // White border frame
  g.fillBox(2, 28, 12, 10, 29, 38, signBorder);
  g.fillBox(2, 39, 12, 10, 40, 38, signBorder);
  g.fillBox(2, 28, 12, 10, 40, 13, signBorder);
  g.fillBox(2, 28, 37, 10, 40, 38, signBorder);

  // Crisp white directional text bars & downward lane arrows on sign face
  g.fillBox(2, 35, 16, 10, 37, 30, signBorder);
  g.fillBox(2, 32, 18, 10, 33, 28, signBorder);
  // Arrow on right side of sign
  g.fillBox(2, 30, 33, 10, 37, 34, signBorder);
  g.fillBox(2, 31, 32, 10, 32, 35, signBorder);

  return buildGreedyVoxelMesh(g, { voxelSize: 0.16, origin: [6, 0, 4] });
}

export function buildHighway(scene: THREE.Scene): HighwaySystem {
  const group = new THREE.Group();
  group.name = "MicroVoxelHighway";
  scene.add(group);

  const spanX = WORLD_RHYTHM.visibleHalfSpanX * 2.4;

  // 1. Multi-lane weathered asphalt highway surface
  const roadMat = new THREE.MeshStandardMaterial({
    color: 0x2e3238,
    roughness: 0.94,
    metalness: 0.02
  });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(spanX, 11.0), roadMat);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, ROAD_DATUM_Y, 0.2);
  road.receiveShadow = true;
  group.add(road);

  // Crisp solid white shoulder stripe (matching Photo 3's streaking white bottom line)
  const stripeMat = new THREE.MeshStandardMaterial({
    color: 0xeaece8,
    roughness: 0.65,
    metalness: 0.0
  });
  const outerShoulder = new THREE.Mesh(new THREE.PlaneGeometry(spanX, 0.22), stripeMat);
  outerShoulder.rotation.x = -Math.PI / 2;
  outerShoulder.position.set(0, ROAD_DATUM_Y + 0.012, TRACKS.guardrail.z + 1.05);
  outerShoulder.receiveShadow = true;
  group.add(outerShoulder);

  const innerShoulder = new THREE.Mesh(new THREE.PlaneGeometry(spanX, 0.18), stripeMat);
  innerShoulder.rotation.x = -Math.PI / 2;
  innerShoulder.position.set(0, ROAD_DATUM_Y + 0.012, 3.6);
  group.add(innerShoulder);

  // Dashed center lane markings (instanced)
  const dashSpacing = 12.0;
  const dashCount = Math.ceil((WORLD_RHYTHM.visibleHalfSpanX * 2) / dashSpacing) + 4;
  const dashGeo = new THREE.PlaneGeometry(4.2, 0.16);
  dashGeo.rotateX(-Math.PI / 2);
  const dashMesh = new THREE.InstancedMesh(dashGeo, stripeMat, dashCount);
  dashMesh.frustumCulled = false;
  dashMesh.receiveShadow = true;
  group.add(dashMesh);

  // Far-side frontage lane beyond the barrier for passing micro-voxel traffic (z ≈ -10.9)
  const frontageMat = new THREE.MeshStandardMaterial({
    color: 0x34383e,
    roughness: 0.93,
    metalness: 0.02
  });
  const frontage = new THREE.Mesh(new THREE.PlaneGeometry(spanX, 5.2), frontageMat);
  frontage.rotation.x = -Math.PI / 2;
  frontage.position.set(0, ROAD_DATUM_Y - 0.02, -10.3);
  frontage.receiveShadow = true;
  group.add(frontage);

  const frontageEdgeA = new THREE.Mesh(new THREE.PlaneGeometry(spanX, 0.14), stripeMat);
  frontageEdgeA.rotation.x = -Math.PI / 2;
  frontageEdgeA.position.set(0, ROAD_DATUM_Y - 0.008, -7.9);
  group.add(frontageEdgeA);
  const frontageEdgeB = new THREE.Mesh(new THREE.PlaneGeometry(spanX, 0.14), stripeMat);
  frontageEdgeB.rotation.x = -Math.PI / 2;
  frontageEdgeB.position.set(0, ROAD_DATUM_Y - 0.008, -12.7);
  group.add(frontageEdgeB);

  // 2. Micro-voxel Weathered Concrete Jersey Barriers along TRACKS.guardrail
  const barrierData = makeJerseyBarrierGeometry();
  const barrierMat = createVoxelMaterial({ roughness: 0.88, metalness: 0.03 });
  const segLen = WORLD_RHYTHM.barrierSegmentM;
  const segCount = Math.ceil((WORLD_RHYTHM.visibleHalfSpanX * 2) / segLen) + 6;
  const barrierMesh = new THREE.InstancedMesh(barrierData.geometry, barrierMat, segCount);
  barrierMesh.castShadow = true;
  barrierMesh.receiveShadow = true;
  barrierMesh.frustumCulled = false;
  group.add(barrierMesh);

  // 3. Micro-voxel W-Beam Steel Guardrail running behind the embankment edge (z = -5.45m)
  const wBeamData = makeWBeamGuardrailGeometry();
  const steelMat = createVoxelMaterial({ roughness: 0.58, metalness: 0.14 });
  const wBeamMesh = new THREE.InstancedMesh(wBeamData.geometry, steelMat, segCount);
  wBeamMesh.castShadow = true;
  wBeamMesh.receiveShadow = true;
  wBeamMesh.frustumCulled = false;
  group.add(wBeamMesh);

  // 4. Micro-voxel Roadside Kilometer Marker / Delineator Posts
  const delinData = makeDelineatorPostGeometry();
  const delinSpacing = WORLD_RHYTHM.delineatorSpacingM;
  const delinCount = Math.ceil((WORLD_RHYTHM.visibleHalfSpanX * 2) / delinSpacing) + 6;
  const delinMesh = new THREE.InstancedMesh(delinData.geometry, barrierMat, delinCount);
  delinMesh.castShadow = true;
  delinMesh.frustumCulled = false;
  group.add(delinMesh);

  // 5. Periodic Micro-Voxel Overhead Green Directional Highway Gantry Signs
  const gantryData = makeHighwayGantryGeometry();
  const gantrySpacing = 112.0;
  const gantryCount = Math.ceil((WORLD_RHYTHM.visibleHalfSpanX * 2) / gantrySpacing) + 3;
  const gantryMesh = new THREE.InstancedMesh(gantryData.geometry, barrierMat, gantryCount);
  gantryMesh.castShadow = true;
  gantryMesh.receiveShadow = true;
  gantryMesh.frustumCulled = false;
  group.add(gantryMesh);

  const dummy = new THREE.Object3D();

  const update = (carX: number) => {
    road.position.x = carX;
    frontage.position.x = carX;
    frontageEdgeA.position.x = carX;
    frontageEdgeB.position.x = carX;
    outerShoulder.position.x = carX;
    innerShoulder.position.x = carX;

    // Dashed lane markings
    const startDash = Math.floor((carX - WORLD_RHYTHM.visibleHalfSpanX) / dashSpacing) * dashSpacing;
    for (let i = 0; i < dashCount; i++) {
      dummy.position.set(startDash + i * dashSpacing, ROAD_DATUM_Y + 0.012, -0.3);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      dashMesh.setMatrixAt(i, dummy.matrix);
    }
    dashMesh.instanceMatrix.needsUpdate = true;

    // Concrete Jersey barriers & W-beam steel guardrails
    const startSeg = Math.floor((carX - WORLD_RHYTHM.visibleHalfSpanX) / segLen) * segLen;
    for (let i = 0; i < segCount; i++) {
      const wx = startSeg + i * segLen;
      dummy.position.set(wx, ROAD_DATUM_Y, TRACKS.guardrail.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      barrierMesh.setMatrixAt(i, dummy.matrix);

      dummy.position.set(wx, ROAD_DATUM_Y + 0.04, TRACKS.guardrail.z - 1.15);
      dummy.updateMatrix();
      wBeamMesh.setMatrixAt(i, dummy.matrix);
    }
    barrierMesh.instanceMatrix.needsUpdate = true;
    wBeamMesh.instanceMatrix.needsUpdate = true;

    // Delineator posts
    const startDelin = Math.floor((carX - WORLD_RHYTHM.visibleHalfSpanX) / delinSpacing) * delinSpacing;
    for (let i = 0; i < delinCount; i++) {
      dummy.position.set(startDelin + i * delinSpacing, ROAD_DATUM_Y, TRACKS.guardrail.z - 1.85);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      delinMesh.setMatrixAt(i, dummy.matrix);
    }
    delinMesh.instanceMatrix.needsUpdate = true;

    // Overhead highway gantry signs (offset so one passes cleanly near t=2.8..3.4s)
    const startGantry =
      Math.floor((carX - WORLD_RHYTHM.visibleHalfSpanX) / gantrySpacing) * gantrySpacing + 24.0;
    for (let i = 0; i < gantryCount; i++) {
      const gx = startGantry + i * gantrySpacing;
      if (isRiverAt(gx) || isRiverAt(gx - 8) || isRiverAt(gx + 8)) {
        dummy.position.set(gx, -100, TRACKS.guardrail.z - 1.2);
        dummy.scale.set(0, 0, 0);
      } else {
        dummy.position.set(gx, ROAD_DATUM_Y, TRACKS.guardrail.z - 1.2);
        dummy.scale.set(1, 1, 1);
      }
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      gantryMesh.setMatrixAt(i, dummy.matrix);
    }
    gantryMesh.instanceMatrix.needsUpdate = true;
  };

  update(0);

  return {
    group,
    stats: {
      jerseyBarrier: { ...barrierData.stats, instances: segCount },
      wBeamGuardrail: { ...wBeamData.stats, instances: segCount },
      delineatorPost: { ...delinData.stats, instances: delinCount },
      highwayGantry: { ...gantryData.stats, instances: gantryCount }
    },
    update
  };
}
