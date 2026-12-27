import * as THREE from "three";
import { STICKMAN_HEIGHT_M } from "../layout/suburbanLayout";
import type { StickmanPose } from "../game/comboEngine";

export interface StickmanRig {
  readonly root: THREE.Group;
  update(t: number, pose: StickmanPose): void;
}

/**
 * 1.75m articulated dark-silhouette 3D stickman with a vermilion-red
 * slipstream scarf ribbon and full THPS-style trick poses (flips, superman,
 * wire-surf crouch, rail skim, manual balance, scarf grab, and Special spin).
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
    color: 0x354259,
    emissive: 0x1a2c44,
    roughness: 0.3,
    metalness: 0.55
  });

  const scarfMat = new THREE.MeshStandardMaterial({
    color: 0xe83b2c,
    emissive: 0x61120b,
    roughness: 0.48,
    side: THREE.DoubleSide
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

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.04, 0.15), accentMat);
  visor.position.set(0.11, 0.69, 0);
  torso.add(visor);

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

  // Scarf parented to root so it trails horizontally in -X slipstream
  const scarfSegs = 12;
  const scarfLen = 1.95;
  const scarfGeo = new THREE.PlaneGeometry(scarfLen, 0.18, scarfSegs, 1);
  scarfGeo.translate(-scarfLen * 0.5, 0, 0);
  const scarfMesh = new THREE.Mesh(scarfGeo, scarfMat);
  root.add(scarfMesh);

  const neckLocal = new THREE.Vector3();
  const baseScarfColor = new THREE.Color(0xe83b2c);
  const baseScarfEmissive = new THREE.Color(0x61120b);
  const specialScarfColor = new THREE.Color(0xffe156);
  const specialScarfEmissive = new THREE.Color(0xff9914);
  const electricScarfEmissive = new THREE.Color(0x28d9ff);

  const update = (t: number, pose: StickmanPose) => {
    root.position.set(pose.worldX, pose.y, pose.z);

    // Reset lateral arm/leg rolls before applying trick poses
    leftUpperArm.rotation.set(0, 0, 0);
    rightUpperArm.rotation.set(0, 0, 0);
    leftLowerArm.rotation.set(0, 0, 0);
    rightLowerArm.rotation.set(0, 0, 0);
    leftUpperLeg.rotation.set(0, 0, 0);
    rightUpperLeg.rotation.set(0, 0, 0);
    leftLowerLeg.rotation.set(0, 0, 0);
    rightLowerLeg.rotation.set(0, 0, 0);

    // Apply 3D trick spin angles cleanly around hips
    hips.rotation.set(pose.spinPitch, pose.spinYaw, pose.spinRoll);

    const p = t * 11.5;
    const anim = pose.trickAnim;

    if (anim === "run") {
      const bounce = Math.abs(Math.sin(p)) * 0.12;
      hips.position.y = 0.88 + bounce;
      torso.rotation.z = -0.44;

      leftUpperLeg.rotation.z = Math.sin(p) * 0.98;
      leftLowerLeg.rotation.z = Math.max(0, -Math.cos(p)) * -1.25 - 0.12;
      rightUpperLeg.rotation.z = Math.sin(p + Math.PI) * 0.98;
      rightLowerLeg.rotation.z = Math.max(0, -Math.cos(p + Math.PI)) * -1.25 - 0.12;

      leftUpperArm.rotation.z = Math.sin(p + Math.PI) * 0.9;
      leftLowerArm.rotation.z = 0.72 + Math.sin(p + Math.PI) * 0.25;
      rightUpperArm.rotation.z = Math.sin(p) * 0.9;
      rightLowerArm.rotation.z = 0.72 + Math.sin(p) * 0.25;
    } else if (anim === "grind_wire") {
      // Surfer crouch on wire with arms outstretched for balance
      const sway = Math.sin(t * 14) * 0.12;
      hips.position.y = 0.76;
      hips.rotation.y += 0.55;
      torso.rotation.z = -0.32 + sway;
      leftUpperLeg.rotation.z = 0.55;
      leftLowerLeg.rotation.z = -0.95;
      rightUpperLeg.rotation.z = -0.45;
      rightLowerLeg.rotation.z = -0.65;
      leftUpperArm.rotation.x = 1.15 + sway;
      rightUpperArm.rotation.x = -1.15 - sway;
      leftUpperArm.rotation.z = 0.25;
      rightUpperArm.rotation.z = -0.25;
    } else if (anim === "car_surf") {
      // Car-roof surf: athletic crouch, arms out for balance, feet planted on the roof
      const sway = Math.sin(t * 12.5) * 0.1;
      hips.position.y = 0.78 + Math.abs(Math.sin(t * 9.0)) * 0.035;
      torso.rotation.z = -0.5 + sway;
      leftUpperLeg.rotation.z = 0.62;
      leftLowerLeg.rotation.z = -1.05;
      rightUpperLeg.rotation.z = -0.5;
      rightLowerLeg.rotation.z = -0.72;
      leftUpperArm.rotation.x = 1.05 + sway;
      rightUpperArm.rotation.x = -1.05 - sway;
      leftUpperArm.rotation.z = 0.35;
      rightUpperArm.rotation.z = -0.2;
    } else if (anim === "grind_rail" || anim === "grind_vehicle" || anim === "skim") {
      // Deep forward-leaning spark-slide crouch
      hips.position.y = 0.72;
      torso.rotation.z = -0.62;
      leftUpperLeg.rotation.z = 0.78;
      leftLowerLeg.rotation.z = -1.18;
      rightUpperLeg.rotation.z = -0.58;
      rightLowerLeg.rotation.z = -0.82;
      leftUpperArm.rotation.z = -0.95;
      leftLowerArm.rotation.z = 0.35;
      rightUpperArm.rotation.z = 0.65;
      rightLowerArm.rotation.z = 0.45;
    } else if (anim === "manual") {
      // Stylish one-foot manual balance glide
      const wob = Math.sin(t * 12) * 0.14;
      hips.position.y = 0.88;
      torso.rotation.z = 0.12 + wob;
      leftUpperLeg.rotation.z = 0.28;
      leftLowerLeg.rotation.z = -0.42;
      rightUpperLeg.rotation.z = 1.05;
      rightLowerLeg.rotation.z = -0.35;
      leftUpperArm.rotation.x = 1.25 + wob;
      rightUpperArm.rotation.x = -1.25 - wob;
      leftUpperArm.rotation.z = 0.35;
      rightUpperArm.rotation.z = -0.35;
    } else if (anim === "superman") {
      // Full horizontal mid-air Superman stretch!
      hips.position.y = 1.02;
      torso.rotation.z = -1.25;
      leftUpperLeg.rotation.z = -1.15;
      leftLowerLeg.rotation.z = -0.15;
      rightUpperLeg.rotation.z = -1.05;
      rightLowerLeg.rotation.z = -0.2;
      leftUpperArm.rotation.z = 2.65;
      leftLowerArm.rotation.z = 0.15;
      rightUpperArm.rotation.z = 2.55;
      rightLowerArm.rotation.z = 0.15;
    } else if (anim === "grab") {
      // Mid-air knee-tuck Scarf Grab pose
      hips.position.y = 0.98;
      torso.rotation.z = -0.58;
      leftUpperLeg.rotation.z = 1.45;
      leftLowerLeg.rotation.z = -1.65;
      rightUpperLeg.rotation.z = 1.2;
      rightLowerLeg.rotation.z = -1.45;
      leftUpperArm.rotation.z = 0.95;
      leftLowerArm.rotation.z = 0.85;
      rightUpperArm.rotation.z = -1.15;
      rightLowerArm.rotation.z = 0.55;
    } else if (
      anim === "flip_back" ||
      anim === "flip_front" ||
      anim === "flip_corkscrew" ||
      anim === "flip_kick" ||
      anim === "tuck_roll"
    ) {
      // Dynamic mid-air tucked flip pose
      hips.position.y = 0.96;
      torso.rotation.z = -0.45;
      leftUpperLeg.rotation.z = 1.32;
      leftLowerLeg.rotation.z = -1.62;
      rightUpperLeg.rotation.z = 1.08;
      rightLowerLeg.rotation.z = -1.42;
      leftUpperArm.rotation.z = 1.25;
      leftLowerArm.rotation.z = 1.0;
      rightUpperArm.rotation.z = -0.65;
      rightLowerArm.rotation.z = 0.9;
    } else if (anim === "special") {
      // Heroic Special Combo full-extension starburst pose
      hips.position.y = 1.04;
      torso.rotation.z = -0.25;
      leftUpperLeg.rotation.z = 0.85;
      leftLowerLeg.rotation.z = -0.55;
      rightUpperLeg.rotation.z = -0.75;
      rightLowerLeg.rotation.z = -0.35;
      leftUpperArm.rotation.x = 1.1;
      rightUpperArm.rotation.x = -1.1;
      leftUpperArm.rotation.z = 1.85;
      rightUpperArm.rotation.z = -1.25;
    } else if (anim === "wipeout") {
      // Wild flailing tumble limbs when falling off an ended wire or roof gap
      const flail = Math.sin(t * 24.0);
      torso.rotation.z = -0.45 + flail * 0.4;
      leftUpperLeg.rotation.z = 1.25 * flail;
      leftLowerLeg.rotation.z = -0.85;
      rightUpperLeg.rotation.z = -1.25 * flail;
      rightLowerLeg.rotation.z = -0.75;
      leftUpperArm.rotation.z = 2.3 + flail * 0.5;
      leftLowerArm.rotation.z = 0.4;
      rightUpperArm.rotation.z = 2.3 - flail * 0.5;
      rightLowerArm.rotation.z = 0.4;
    } else if (anim === "dive") {
      hips.position.y = 0.95;
      torso.rotation.z = -0.82;
      leftUpperLeg.rotation.z = -0.55;
      leftLowerLeg.rotation.z = -0.45;
      rightUpperLeg.rotation.z = -0.35;
      rightLowerLeg.rotation.z = -0.55;
      leftUpperArm.rotation.z = -0.95;
      leftLowerArm.rotation.z = 0.25;
      rightUpperArm.rotation.z = -0.75;
      rightLowerArm.rotation.z = 0.35;
    } else {
      // vault / launch
      hips.position.y = 0.98;
      torso.rotation.z = anim === "launch" ? -0.25 : -0.48;
      leftUpperLeg.rotation.z = 1.15;
      leftLowerLeg.rotation.z = -1.35;
      rightUpperLeg.rotation.z = -0.55;
      rightLowerLeg.rotation.z = -0.65;
      leftUpperArm.rotation.z = 1.35;
      leftLowerArm.rotation.z = 0.45;
      rightUpperArm.rotation.z = -0.85;
      rightLowerArm.rotation.z = 0.55;
    }

    // Scarf emissive boost on Specials, Grabs & Wire Surfs
    if (anim === "special" || pose.auraIntensity > 0.75) {
      scarfMat.color.copy(specialScarfColor);
      scarfMat.emissive.copy(specialScarfEmissive);
      accentMat.emissive.setHex(0xffc940);
    } else if (pose.sparkKind === "electric") {
      scarfMat.color.copy(baseScarfColor);
      scarfMat.emissive.copy(electricScarfEmissive);
      accentMat.emissive.setHex(0x4be8ff);
    } else if (anim === "grab") {
      scarfMat.color.lerpColors(baseScarfColor, specialScarfColor, 0.55);
      scarfMat.emissive.setHex(0xd46a1a);
      accentMat.emissive.setHex(0xffb84d);
    } else {
      scarfMat.color.copy(baseScarfColor);
      scarfMat.emissive.copy(baseScarfEmissive);
      accentMat.emissive.setHex(0x1a2c44);
    }

    // Stream scarf strictly horizontally in -X slipstream from neck anchor
    root.updateMatrixWorld(true);
    neckAnchor.getWorldPosition(neckLocal);
    root.worldToLocal(neckLocal);
    scarfMesh.position.copy(neckLocal);

    const posAttr = scarfGeo.attributes.position as THREE.BufferAttribute;
    const waveSpeed = anim === "special" ? 26.0 : 18.0;
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const u = Math.min(1, Math.max(0, -vx / scarfLen));
      const waveY = Math.sin(t * waveSpeed - u * 6.8) * 0.14 * u;
      const waveZ = Math.cos(t * (waveSpeed * 0.72) - u * 5.2) * 0.08 * u;
      const baseRowY = i < scarfSegs + 1 ? 0.09 : -0.09;
      posAttr.setY(i, baseRowY + waveY);
      posAttr.setZ(i, waveZ);
    }
    posAttr.needsUpdate = true;
    scarfGeo.computeVertexNormals();
  };

  return { root, update };
}
