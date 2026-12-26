import * as THREE from "three";

/**
 * Builds sleek, subtle 3D car side-window interior framing attached to the camera:
 * realistic matte door sill at the bottom edge, thin curved A/B-pillar framing on edges,
 * slim top headliner trim, and an ultra-faint glass sheen.
 */
export function buildCarInterior(overlayScene: THREE.Scene, camera: THREE.PerspectiveCamera): THREE.Group {
  const frame = new THREE.Group();
  frame.name = "CarWindowFrame";

  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x15171c,
    roughness: 0.86,
    metalness: 0.1
  });

  const rubberSealMat = new THREE.MeshStandardMaterial({
    color: 0x0b0d10,
    roughness: 0.96
  });

  const d = 0.65;
  const vFovRad = THREE.MathUtils.degToRad(camera.fov);
  const halfH = Math.tan(vFovRad * 0.5) * d;
  const halfW = halfH * camera.aspect;

  // Slim matte door sill at bottom edge of 3D window
  const sillH = halfH * 0.085;
  const sill = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2.4, sillH, 0.12), trimMat);
  sill.position.set(0, -halfH + sillH * 0.36, -d);
  frame.add(sill);

  const sillRubber = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2.4, sillH * 0.24, 0.07), rubberSealMat);
  sillRubber.position.set(0, -halfH + sillH * 0.88, -d + 0.01);
  frame.add(sillRubber);

  // Subtle side pillar edges (~4.5% width) so the outdoor vista breathes freely
  const pillarW = halfW * 0.048;
  const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(pillarW, halfH * 2.2, 0.1), trimMat);
  leftPillar.position.set(-halfW + pillarW * 0.28, 0, -d);
  leftPillar.rotation.z = -0.02;
  frame.add(leftPillar);

  const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(pillarW, halfH * 2.2, 0.1), trimMat);
  rightPillar.position.set(halfW - pillarW * 0.28, 0, -d);
  rightPillar.rotation.z = 0.028;
  frame.add(rightPillar);

  // Slim top roof headliner edge
  const topTrimH = halfH * 0.062;
  const topTrim = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2.4, topTrimH, 0.1), trimMat);
  topTrim.position.set(0, halfH - topTrimH * 0.36, -d);
  frame.add(topTrim);

  // Very subtle glass reflection streak
  const sheenGeo = new THREE.PlaneGeometry(halfW * 0.38, halfH * 2.3);
  const sheenMat = new THREE.MeshBasicMaterial({
    color: 0xe6f4ff,
    transparent: true,
    opacity: 0.022,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const sheen = new THREE.Mesh(sheenGeo, sheenMat);
  sheen.position.set(-halfW * 0.45, 0.04, -d - 0.02);
  sheen.rotation.z = -0.3;
  frame.add(sheen);

  overlayScene.add(frame);
  return frame;
}
