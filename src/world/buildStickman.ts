import * as THREE from "three";
import { STICKMAN_HEIGHT_M, type AutopilotPose } from "../layout/suburbanLayout";

export interface StickmanRig {
  readonly root: THREE.Group;
  update(t: number, pose: AutopilotPose): void;
}

/**
 * 1.75m articulated dark-silhouette 3D stickman proxy with a vermilion-red
 * slipstream scarf ribbon (always streaming horizontally in -X wind!) and
 * kinetic sparks during guardrail skim.
 */
export function buildStickman(scene: THREE.Scene): StickmanRig {
  const root = new THREE.Group();
  root.name = "StickmanProxy";
  scene.add(root);

  const scale = STICKMAN_HEIGHT_M / 1.75;
  root.scale.setScalar(scale);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x14171e,
    emissive: 0x0a0d14,
    roughness: 0.4,
    metalness: 0.25
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x2c3342,
    roughness: 0.35,
    metalness: 0.45
  });

  const scarfMat = new THREE.MeshStandardMaterial({
    color: 0xe83b2c,
    emissive: 0x61120b,
    roughness: 0.52,
    side: THREE.DoubleSide
  });

  const sparkMat = new THREE.MeshBasicMaterial({
    color: 0xffe484,
    transparent: true,
    opacity: 0.92
  });

  const makeLimb = (radius: number, len: number) => {
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(
      new THREE.CapsuleGeometry(radius, Math.max(0.05, len - radius * 2), 6, 8),
      bodyMat
    );
    mesh.position.y = -len * 0.5;
    g.add(mesh);
    return g;
  };

  const hips = new THREE.Group();
  hips.position.y = 0.92;
  root.add(hips);

  const torso = new THREE.Group();
  hips.add(torso);
  const torsoMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.38, 6, 10), bodyMat);
  torsoMesh.position.y = 0.28;
  torso.add(torsoMesh);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 12), bodyMat);
  head.position.set(0.03, 0.68, 0);
  torso.add(head);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.14), accentMat);
  visor.position.set(0.11, 0.69, 0);
  torso.add(visor);

  // Anchor point at neck so scarf always streams in -X wind regardless of torso pitch!
  const neckAnchor = new THREE.Object3D();
  neckAnchor.position.set(-0.04, 0.53, 0.02);
  torso.add(neckAnchor);

  const leftUpperArm = makeLimb(0.058, 0.34);
  leftUpperArm.position.set(0, 0.48, 0.16);
  torso.add(leftUpperArm);
  const leftLowerArm = makeLimb(0.048, 0.32);
  leftLowerArm.position.set(0, -0.32, 0);
  leftUpperArm.add(leftLowerArm);

  const rightUpperArm = makeLimb(0.058, 0.34);
  rightUpperArm.position.set(0, 0.48, -0.16);
  torso.add(rightUpperArm);
  const rightLowerArm = makeLimb(0.048, 0.32);
  rightLowerArm.position.set(0, -0.32, 0);
  rightUpperArm.add(rightLowerArm);

  const leftUpperLeg = makeLimb(0.072, 0.46);
  leftUpperLeg.position.set(0, 0, 0.1);
  hips.add(leftUpperLeg);
  const leftLowerLeg = makeLimb(0.058, 0.46);
  leftLowerLeg.position.set(0, -0.44, 0);
  leftUpperLeg.add(leftLowerLeg);

  const rightUpperLeg = makeLimb(0.072, 0.46);
  rightUpperLeg.position.set(0, 0, -0.1);
  hips.add(rightUpperLeg);
  const rightLowerLeg = makeLimb(0.058, 0.46);
  rightLowerLeg.position.set(0, -0.44, 0);
  rightUpperLeg.add(rightLowerLeg);

  // Scarf parented to root (NOT torso) so it trails horizontally in -X slipstream even during dive!
  const scarfSegs = 12;
  const scarfLen = 1.85;
  const scarfGeo = new THREE.PlaneGeometry(scarfLen, 0.17, scarfSegs, 1);
  scarfGeo.translate(-scarfLen * 0.5, 0, 0);
  const scarfMesh = new THREE.Mesh(scarfGeo, scarfMat);
  root.add(scarfMesh);

  const sparkGroup = new THREE.Group();
  root.add(sparkGroup);
  const sparks: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.038, 0.038), sparkMat);
    sparkGroup.add(s);
    sparks.push(s);
  }

  const neckLocal = new THREE.Vector3();

  const update = (t: number, pose: AutopilotPose) => {
    root.position.set(pose.worldX, pose.y, pose.z);

    if (pose.action === "run") {
      const cycle = t * 18.0;
      const stride = Math.sin(cycle);
      const bounce = Math.abs(Math.cos(cycle)) * 0.08;

      hips.position.y = 0.88 + bounce;
      torso.rotation.z = -0.34;
      hips.rotation.z = 0;

      leftUpperLeg.rotation.z = stride * 0.95;
      leftLowerLeg.rotation.z = -Math.max(0, -stride * 1.1 + 0.35);

      rightUpperLeg.rotation.z = -stride * 0.95;
      rightLowerLeg.rotation.z = -Math.max(0, stride * 1.1 + 0.35);

      leftUpperArm.rotation.z = -stride * 0.85;
      leftLowerArm.rotation.z = 0.85 + Math.max(0, -stride) * 0.4;

      rightUpperArm.rotation.z = stride * 0.85;
      rightLowerArm.rotation.z = 0.85 + Math.max(0, stride) * 0.4;
    } else if (pose.action === "skim") {
      hips.position.y = 0.48;
      torso.rotation.z = -0.58;
      hips.rotation.z = 0.12;

      leftUpperLeg.rotation.z = 1.15;
      leftLowerLeg.rotation.z = -0.45;
      rightUpperLeg.rotation.z = -0.75;
      rightLowerLeg.rotation.z = -1.25;

      leftUpperArm.rotation.z = -0.95;
      leftLowerArm.rotation.z = 0.4;
      rightUpperArm.rotation.z = 0.55;
      rightLowerArm.rotation.z = 0.6;
    } else if (pose.action === "dive") {
      hips.position.y = 0.85;
      torso.rotation.z = -0.82;
      hips.rotation.z = -0.22;

      leftUpperLeg.rotation.z = -0.45;
      leftLowerLeg.rotation.z = -0.55;
      rightUpperLeg.rotation.z = -0.7;
      rightLowerLeg.rotation.z = -0.8;

      leftUpperArm.rotation.z = 1.25;
      leftLowerArm.rotation.z = 0.25;
      rightUpperArm.rotation.z = 1.05;
      rightLowerArm.rotation.z = 0.3;
    } else {
      const u = pose.phase;
      hips.position.y = 0.92;
      torso.rotation.z = -0.28 - Math.sin(u * Math.PI) * 0.35;
      hips.rotation.z = 0.08;

      leftUpperLeg.rotation.z = 0.95;
      leftLowerLeg.rotation.z = -1.15;
      rightUpperLeg.rotation.z = -0.65;
      rightLowerLeg.rotation.z = -0.55;

      leftUpperArm.rotation.z = 1.15;
      leftLowerArm.rotation.z = 0.35;
      rightUpperArm.rotation.z = -0.95;
      rightLowerArm.rotation.z = 0.5;
    }

    // Place scarf start exactly at rotated neck position in root space
    root.updateMatrixWorld(true);
    neckAnchor.getWorldPosition(neckLocal);
    root.worldToLocal(neckLocal);
    scarfMesh.position.copy(neckLocal);

    const posAttr = scarfGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const frac = Math.abs(x) / scarfLen;
      const lift = pose.action === "dive" ? 0.32 * frac : pose.action === "launch" ? -0.18 * frac : 0.06 * frac;
      const waveY = Math.sin(t * 24.0 - frac * 7.5) * 0.14 * frac + lift;
      const waveZ = Math.cos(t * 17.0 - frac * 5.2) * 0.09 * frac;
      const origY = i >= scarfSegs + 1 ? -0.085 : 0.085;
      const halfThick = origY * (1.0 - frac * 0.48);
      posAttr.setY(i, waveY + halfThick);
      posAttr.setZ(i, waveZ);
    }
    posAttr.needsUpdate = true;
    scarfGeo.computeVertexNormals();

    const showSparks = pose.action === "skim";
    sparkGroup.visible = showSparks;
    if (showSparks) {
      for (let i = 0; i < sparks.length; i++) {
        const phase = (t * 9.5 + i * 0.37) % 1.0;
        const sp = sparks[i];
        sp.position.set(
          -0.15 - phase * 2.2,
          0.05 + phase * (0.35 + (i % 3) * 0.18) - phase * phase * 0.25,
          ((i % 3) - 1) * 0.12
        );
        sp.scale.set(0.6 + (1 - phase) * 1.15, 1, 1);
      }
    }
  };

  return { root, update };
}
