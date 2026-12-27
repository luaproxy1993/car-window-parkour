import * as THREE from "three";
import type { StickmanPose } from "../game/comboEngine";

export interface TrickVfxSystem {
  readonly group: THREE.Group;
  update(dt: number, t: number, pose: StickmanPose): void;
}

interface ActiveBurst {
  mesh: THREE.Mesh;
  age: number;
  maxAge: number;
}

/**
 * 3D THPS Trick VFX rendered crisp in overlayScene:
 * - Cyan-white electric arcs/sparks on Powerline Wire Surf
 * - Hot orange-gold sparks on Concrete Barrier / Truck Roof Grind
 * - Expanding 3D burst rings + golden starburst shards on Flips & Specials
 * - Glowing energy trail ribbon behind stickman during tricks & Specials
 */
export function buildTrickVfx(scene: THREE.Scene): TrickVfxSystem {
  const group = new THREE.Group();
  group.name = "TrickVfxSystem";
  scene.add(group);

  // 1. Continuous directional grind sparks (16 pooled streaks)
  const sparkCount = 16;
  const sparkGeo = new THREE.BoxGeometry(0.46, 0.048, 0.048);
  const sparkMat = new THREE.MeshBasicMaterial({
    color: 0xffe484,
    transparent: true,
    opacity: 0.95
  });
  const sparks: THREE.Mesh[] = [];
  for (let i = 0; i < sparkCount; i++) {
    const m = new THREE.Mesh(sparkGeo, sparkMat);
    m.visible = false;
    group.add(m);
    sparks.push(m);
  }

  // 2. Expanding 3D trick burst rings (pool of 4)
  const bursts: ActiveBurst[] = [];
  const ringGeo = new THREE.RingGeometry(0.45, 0.68, 28);
  for (let i = 0; i < 4; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x7ef3ff,
      transparent: true,
      opacity: 0,
      // FrontSide only: the ring faces the camera (+Z), and DoubleSide on this
      // transparent ring triggered a ~50s SwiftShader stall the first time a
      // burst ring was drawn late in a run (e.g. landing on a car roof).
      side: THREE.FrontSide,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.visible = false;
    group.add(mesh);
    bursts.push({ mesh, age: 99, maxAge: 0.42 });
  }
  let nextBurstSlot = 0;
  let lastBurstCount = 0;

  // 3. Glowing golden/cyan scarf energy trail (10 trailing chevrons)
  const trailCount = 10;
  const trailGeo = new THREE.BoxGeometry(0.55, 0.11, 0.06);
  const trailMat = new THREE.MeshBasicMaterial({
    color: 0xffe066,
    transparent: true,
    opacity: 0.0,
    depthWrite: false
  });
  const trailMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < trailCount; i++) {
    const m = new THREE.Mesh(trailGeo, trailMat);
    m.visible = false;
    group.add(m);
    trailMeshes.push(m);
  }

  const update = (dt: number, t: number, pose: StickmanPose) => {
    // Spawn a new expanding 3D burst ring whenever a trick triggers
    if (pose.burstCount !== lastBurstCount) {
      lastBurstCount = pose.burstCount;
      const slot = bursts[nextBurstSlot];
      nextBurstSlot = (nextBurstSlot + 1) % bursts.length;
      slot.age = 0;
      slot.maxAge = pose.trickAnim === "special" ? 0.62 : 0.38;
      slot.mesh.position.set(pose.worldX, pose.y + 0.95, pose.z + 0.12);
      slot.mesh.scale.setScalar(0.5);
      (slot.mesh.material as THREE.MeshBasicMaterial).color.setHex(pose.burstColor);
      slot.mesh.visible = true;
    }

    // Update expanding burst rings
    for (const b of bursts) {
      if (b.age < b.maxAge) {
        b.age += Math.max(dt, 0.008);
        const u = Math.min(1, b.age / b.maxAge);
        const mat = b.mesh.material as THREE.MeshBasicMaterial;
        b.mesh.scale.setScalar(0.55 + u * (pose.trickAnim === "special" ? 4.2 : 2.5));
        mat.opacity = (1 - u) * 0.92;
        b.mesh.visible = u < 1;
      } else {
        b.mesh.visible = false;
      }
    }

    // Update continuous grind / electric / gold sparks
    const hasSparks = pose.sparkKind !== "none";
    if (hasSparks) {
      if (pose.sparkKind === "electric") sparkMat.color.setHex(0x88f7ff);
      else if (pose.sparkKind === "gold") sparkMat.color.setHex(0xffe65c);
      else sparkMat.color.setHex(0xffa93a);
    }

    for (let i = 0; i < sparkCount; i++) {
      const s = sparks[i];
      s.visible = hasSparks;
      if (!hasSparks) continue;
      const phase = ((t * (pose.sparkKind === "electric" ? 13 : 9) + i * 0.19) % 1);
      const spreadY =
        pose.sparkKind === "electric"
          ? Math.sin(t * 28 + i * 2.1) * 0.45 + 0.25
          : phase * 0.85 + Math.sin(i * 1.9) * 0.18;
      s.position.set(
        pose.worldX - phase * 2.4 - 0.15,
        pose.y + 0.08 + spreadY,
        pose.z + Math.cos(i * 2.3 + t * 14) * 0.22
      );
      s.rotation.z = pose.sparkKind === "electric" ? Math.sin(t * 30 + i) * 0.8 : -0.35 + phase * 0.6;
      const sc = 1.15 - phase * 0.8;
      s.scale.set(sc * 1.3, sc, sc);
    }

    // Update glowing scarf energy trail during flips, grabs & Specials
    const showTrail =
      pose.auraIntensity > 0.25 ||
      pose.trickAnim === "flip_back" ||
      pose.trickAnim === "flip_front" ||
      pose.trickAnim === "flip_corkscrew" ||
      pose.trickAnim === "flip_kick" ||
      pose.trickAnim === "superman" ||
      pose.trickAnim === "special";

    trailMat.color.setHex(pose.auraColor);
    trailMat.opacity = showTrail ? Math.max(0.55, pose.auraIntensity * 0.88) : 0;

    for (let i = 0; i < trailCount; i++) {
      const tm = trailMeshes[i];
      tm.visible = showTrail;
      if (!showTrail) continue;
      const u = (i + 1) / trailCount;
      tm.position.set(
        pose.worldX - u * 3.4,
        pose.y + 1.05 + Math.sin(t * 18 - u * 5.0) * 0.18 * u,
        pose.z - 0.06
      );
      const sc = 1.1 - u * 0.78;
      tm.scale.set(sc, sc, 1);
    }
  };

  return { group, update };
}
