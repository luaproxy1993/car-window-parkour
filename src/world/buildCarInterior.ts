import * as THREE from "three";

/**
 * Builds sleek, subtle 3D car side-window interior framing attached to the camera:
 * realistic matte door sill at the bottom edge, thin curved A/B-pillar framing on edges,
 * slim top headliner trim, and an ultra-faint glass sheen.
 */
export interface CarInteriorFrame extends THREE.Group {
  /** Rebuild the bezel for a new viewport aspect / FOV so it hugs the frame edges. */
  setAspect(aspect: number, fovDeg: number): void;
}

export function buildCarInterior(overlayScene: THREE.Scene, camera: THREE.PerspectiveCamera): CarInteriorFrame {
  const frame = new THREE.Group() as unknown as CarInteriorFrame;
  frame.name = "CarWindowFrame";

  // Unlit charcoal trim: stays a soft dark grey from every angle (lit boxes turned
  // pure black on their side faces and read as broken letterbox bars in portrait).
  const trimMat = new THREE.MeshBasicMaterial({ color: 0x1b1e25 });
  const rubberSealMat = new THREE.MeshBasicMaterial({ color: 0x0e1014 });
  const panelMat = new THREE.MeshBasicMaterial({ color: 0x23262e });

  const build = (aspect: number, fovDeg: number) => {
  const d = 0.65;
  const vFovRad = THREE.MathUtils.degToRad(fovDeg);
  const halfH = Math.tan(vFovRad * 0.5) * d;
  const halfW = halfH * aspect;

  // Slim matte door sill at bottom edge of 3D window
  const sillH = halfH * 0.085;
  const sill = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2.4, sillH, 0.12), trimMat);
  sill.position.set(0, -halfH + sillH * 0.36, -d);
  frame.add(sill);

  const sillRubber = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2.4, sillH * 0.24, 0.07), rubberSealMat);
  sillRubber.position.set(0, -halfH + sillH * 0.88, -d + 0.01);
  frame.add(sillRubber);

  // Subtle side pillar edges (~4.5% width) so the outdoor vista breathes freely
  const pillarW = halfW * 0.03;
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

  // Lower door-panel edge: a slightly lighter band under the sill so the bottom
  // of the frame reads as the inside of a car door.
  const panelH = halfH * 0.05;
  const panel = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2.4, panelH, 0.1), panelMat);
  panel.position.set(0, -halfH + panelH * 0.5, -d + 0.005);
  frame.add(panel);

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
  };
  build(camera.aspect, camera.fov);

  frame.setAspect = (aspect: number, fovDeg: number) => {
    for (const child of [...frame.children]) {
      frame.remove(child);
      const mesh = child as THREE.Mesh;
      mesh.geometry?.dispose();
    }
    build(aspect, fovDeg);
  };

  overlayScene.add(frame);
  return frame;
}
