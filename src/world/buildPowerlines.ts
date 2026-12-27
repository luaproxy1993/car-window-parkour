import * as THREE from "three";
import {
  SECTION_SEED,
  TRACKS,
  WORLD_RHYTHM,
  createSeededRng,
  getPowerlineY
} from "../layout/suburbanLayout";
import {
  getWireActiveSegmentsInRange,
  getWireEndpointsInRange,
  hasPowerlineAt
} from "../layout/routeZones";
import { VoxelGrid, jitterColor } from "../voxels/VoxelGrid";
import { buildGreedyVoxelMesh, createVoxelMaterial, type VoxelMeshStats } from "../voxels/greedyMesher";

export interface PowerlineAssetSummary {
  readonly utilityPole: VoxelMeshStats & { instances: number };
  readonly terminalPylon: VoxelMeshStats & { instances: number };
  readonly latticeTower: VoxelMeshStats & { instances: number };
}

export interface PowerlineSystem {
  readonly group: THREE.Group;
  readonly stats: PowerlineAssetSummary;
  update(carX: number, simTime?: number): void;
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

/**
 * Micro-voxel Red-and-White Striped Terminal Pylon (voxelSize = 0.12m, height = 8.8m)
 * Marks every wire-gap start/end with high-contrast red/white hazard bands, heavy dead-end
 * strain crossarms, anchor brace, and a high-visibility amber/red top warning beacon.
 */
function makeTerminalPylonGeometry() {
  const rng = createSeededRng(SECTION_SEED + 209);
  const g = new VoxelGrid(26, 74, 26);
  const cx = 13;
  const cz = 13;

  // Heavy concrete pedestal base
  g.fillBox(cx - 4, 0, cz - 4, cx + 5, 5, cz + 5, 0x99958d, rng, 0.04);
  g.fillBox(cx - 3, 5, cz - 3, cx + 4, 8, cz + 4, 0xb2aea6, rng, 0.03);

  // Red-and-white hazard striped heavy steel mast (high visibility from 60m away!)
  for (let y = 8; y < 68; y++) {
    const band = Math.floor((y - 8) / 6) % 2;
    const col = band === 0 ? 0xe63b2e : 0xf4f6f4;
    const r = y < 26 ? 2 : 1;
    g.fillBox(cx - r, y, cz - r, cx + r + 1, y + 1, cz + r + 1, col, rng, 0.02);
  }

  // Heavy steel dead-end crossarms at wire attachment heights (y=44 -> 5.28m, y=55 -> 6.60m)
  for (const cy of [44, 55]) {
    g.fillBox(cx - 2, cy, cz - 10, cx + 3, cy + 3, cz + 11, 0x3b424a, rng, 0.04);
    g.fillBox(cx - 1, cy + 1, cz - 10, cx + 2, cy + 2, cz + 11, 0xe63b2e);
    g.fillLine(cx, cy - 7, cz, cx, cy, cz - 8, 0x4b535c, 0);
    g.fillLine(cx, cy - 7, cz, cx, cy, cz + 8, 0x4b535c, 0);

    // Oversized red-ceramic dead-end strain insulators
    for (const iz of [cz - 9, cz - 3, cz + 3, cz + 9]) {
      g.fillBox(cx - 1, cy + 3, iz - 1, cx + 2, cy + 6, iz + 2, 0xd83a2c);
      g.set(cx, cy + 6, iz, 0xf6f7f5);
    }
  }

  // Diagonal guy-strut anchor on roadward/back side
  g.fillLine(cx, 8, cz - 8, cx, 42, cz - 1, 0x525a64, 0);
  g.fillLine(cx, 8, cz + 8, cx, 42, cz + 1, 0x525a64, 0);

  // Warning sign board mounted at mid-height (amber-yellow diamond)
  g.fillBox(cx - 3, 28, cz + 2, cx + 4, 35, cz + 4, 0xf5b726);
  g.fillBox(cx - 2, 29, cz + 3, cx + 3, 34, cz + 4, 0x22262c);
  g.fillBox(cx - 1, 30, cz + 3, cx + 2, 33, cz + 4, 0xf5b726);

  // Top beacon housing
  g.fillBox(cx - 2, 68, cz - 2, cx + 3, 71, cz + 3, 0x2c323a);
  g.fillBox(cx - 1, 71, cz - 1, cx + 2, 74, cz + 2, 0xff5a2a);

  return buildGreedyVoxelMesh(g, { voxelSize: 0.12, origin: [cx, 0, cz] });
}

export function buildPowerlines(scene: THREE.Scene): PowerlineSystem {
  const group = new THREE.Group();
  group.name = "MicroVoxelPowerlines";
  scene.add(group);

  const poleData = makeUtilityPoleGeometry();
  const pylonData = makeTerminalPylonGeometry();
  const towerData = makeLatticeTowerGeometry();

  const poleMat = createVoxelMaterial({ roughness: 0.86, metalness: 0.08 });
  const pylonMat = createVoxelMaterial({ roughness: 0.65, metalness: 0.12 });
  const towerMat = createVoxelMaterial({ roughness: 0.62, metalness: 0.10 });

  // 1. Roadside Concrete Utility Poles along active TRACKS.powerline segments
  const poleSpacing = WORLD_RHYTHM.utilityPoleSpacingM;
  const maxPoles = 28;
  const poleMesh = new THREE.InstancedMesh(poleData.geometry, poleMat, maxPoles);
  poleMesh.castShadow = true;
  poleMesh.receiveShadow = true;
  poleMesh.frustumCulled = false;
  group.add(poleMesh);

  // 1b. Red-and-White Terminal Pylons + glowing warning beacons at wire gap endpoints
  const maxPylons = 10;
  const pylonMesh = new THREE.InstancedMesh(pylonData.geometry, pylonMat, maxPylons);
  pylonMesh.castShadow = true;
  pylonMesh.receiveShadow = true;
  pylonMesh.frustumCulled = false;
  group.add(pylonMesh);

  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xff4526,
    emissive: 0xff6220,
    emissiveIntensity: 2.2,
    roughness: 0.25,
    metalness: 0.1
  });
  const beaconMesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.32, 10, 8),
    beaconMat,
    maxPylons
  );
  beaconMesh.frustumCulled = false;
  group.add(beaconMesh);

  // 2. Hero Steel Lattice Transmission Towers at z = -18.5m (active zones only)
  const towerSpacing = WORLD_RHYTHM.latticeTowerSpacingM;
  const towerCount = Math.ceil((WORLD_RHYTHM.visibleHalfSpanX * 2) / towerSpacing) + 4;
  const towerMesh = new THREE.InstancedMesh(towerData.geometry, towerMat, towerCount);
  towerMesh.castShadow = true;
  towerMesh.receiveShadow = true;
  towerMesh.frustumCulled = false;
  group.add(towerMesh);

  // 3. Crisp Dark Catenary Cables (4 roadside wires + 6 high-voltage tower wires)
  const wireMat = new THREE.MeshStandardMaterial({
    color: 0x1e242c,
    roughness: 0.72,
    metalness: 0.35
  });

  const roadWireGeo = makeCatenarySpanGeometry(poleSpacing, WORLD_RHYTHM.powerlineSagM, 0.032);
  const roadWireOffsets: readonly [number, number][] = [
    [0.0, 0.0], // Main runnable Track 2 wire
    [0.08, -0.95],
    [1.32, -0.95],
    [1.32, 0.95]
  ];
  const maxRoadWireSpans = 32;
  const roadWireMesh = new THREE.InstancedMesh(
    roadWireGeo,
    wireMat,
    maxRoadWireSpans * roadWireOffsets.length
  );
  roadWireMesh.frustumCulled = false;
  group.add(roadWireMesh);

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

  const baseWireY = getPowerlineY(0);
  const dummy = new THREE.Object3D();
  const hideInstance = (mesh: THREE.InstancedMesh, idx: number) => {
    dummy.position.set(0, -100, 0);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(0, 0, 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(idx, dummy.matrix);
  };

  const update = (carX: number, simTime = 0) => {
    const minX = carX - WORLD_RHYTHM.visibleHalfSpanX - 36;
    const maxX = carX + WORLD_RHYTHM.visibleHalfSpanX + 36;

    // Pulse terminal warning beacons
    beaconMat.emissiveIntensity = 1.6 + 1.2 * Math.sin(simTime * 7.5);

    // 1. Active wire spans & intermediate utility poles (ZERO wires inside gaps!)
    const activeSegments = getWireActiveSegmentsInRange(minX, maxX);
    let poleIdx = 0;
    let rwIdx = 0;
    const maxRw = maxRoadWireSpans * roadWireOffsets.length;

    for (const seg of activeSegments) {
      const segLen = seg.endX - seg.startX;
      const numSpans = Math.max(1, Math.round(segLen / poleSpacing));
      const spanLen = segLen / numSpans;

      for (let k = 0; k < numSpans; k++) {
        const x0 = seg.startX + k * spanLen;
        const x1 = x0 + spanLen;
        if (x1 < minX || x0 > maxX) continue;

        // Intermediate concrete poles (endpoints get Red-White Terminal Pylons instead)
        if (k > 0 && poleIdx < maxPoles) {
          dummy.position.set(x0, 0, TRACKS.powerline.z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          poleMesh.setMatrixAt(poleIdx++, dummy.matrix);
        }

        // Exact catenary wire span stretched cleanly from x0 to x1
        const scaleX = spanLen / poleSpacing;
        for (const [dy, dz] of roadWireOffsets) {
          if (rwIdx >= maxRw) break;
          dummy.position.set(x0, baseWireY + dy, TRACKS.powerline.z + dz);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(scaleX, 1, 1);
          dummy.updateMatrix();
          roadWireMesh.setMatrixAt(rwIdx++, dummy.matrix);
        }
      }
    }
    while (poleIdx < maxPoles) hideInstance(poleMesh, poleIdx++);
    while (rwIdx < maxRw) hideInstance(roadWireMesh, rwIdx++);
    poleMesh.instanceMatrix.needsUpdate = true;
    roadWireMesh.instanceMatrix.needsUpdate = true;

    // 1b. Red-and-White Terminal Pylons + top warning beacons at exact wire endpoints
    const endpoints = getWireEndpointsInRange(minX, maxX);
    let pylonIdx = 0;
    for (const ep of endpoints) {
      if (pylonIdx >= maxPylons) break;
      dummy.position.set(ep.x, 0, TRACKS.powerline.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      pylonMesh.setMatrixAt(pylonIdx, dummy.matrix);

      dummy.position.set(ep.x, 8.95, TRACKS.powerline.z);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      beaconMesh.setMatrixAt(pylonIdx, dummy.matrix);
      pylonIdx++;
    }
    while (pylonIdx < maxPylons) {
      hideInstance(pylonMesh, pylonIdx);
      hideInstance(beaconMesh, pylonIdx);
      pylonIdx++;
    }
    pylonMesh.instanceMatrix.needsUpdate = true;
    beaconMesh.instanceMatrix.needsUpdate = true;

    // 2. Distant Steel Lattice Transmission Towers & HV cables (strictly obey hasPowerlineAt)
    const startTower =
      Math.floor((carX - WORLD_RHYTHM.visibleHalfSpanX) / towerSpacing) * towerSpacing + 14.0;
    let hvIdx = 0;
    const maxHv = towerCount * hvWireOffsets.length;
    for (let i = 0; i < towerCount; i++) {
      const tx = startTower + i * towerSpacing;
      const towerActive = hasPowerlineAt(tx);
      if (towerActive) {
        dummy.position.set(tx, 0, WORLD_RHYTHM.latticeTowerZ);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        towerMesh.setMatrixAt(i, dummy.matrix);
      } else {
        hideInstance(towerMesh, i);
      }

      const hvSpanActive =
        towerActive && hasPowerlineAt(tx + towerSpacing) && hasPowerlineAt(tx + towerSpacing * 0.5);
      for (const [yH, dz] of hvWireOffsets) {
        if (hvSpanActive) {
          dummy.position.set(tx, yH, WORLD_RHYTHM.latticeTowerZ + dz);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          hvWireMesh.setMatrixAt(hvIdx++, dummy.matrix);
        } else {
          hideInstance(hvWireMesh, hvIdx++);
        }
      }
    }
    while (hvIdx < maxHv) hideInstance(hvWireMesh, hvIdx++);
    towerMesh.instanceMatrix.needsUpdate = true;
    hvWireMesh.instanceMatrix.needsUpdate = true;
  };

  update(0, 0);

  return {
    group,
    stats: {
      utilityPole: { ...poleData.stats, instances: maxPoles },
      terminalPylon: { ...pylonData.stats, instances: maxPylons },
      latticeTower: { ...towerData.stats, instances: towerCount }
    },
    update
  };
}
