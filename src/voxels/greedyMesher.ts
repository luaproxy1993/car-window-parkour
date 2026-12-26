import * as THREE from "three";
import { VoxelGrid } from "./VoxelGrid";

export interface VoxelMeshStats {
  readonly voxels: number;
  readonly quads: number;
  readonly triangles: number;
  readonly vertices: number;
  readonly voxelSize: number;
}

export interface VoxelMeshResult {
  readonly geometry: THREE.BufferGeometry;
  readonly stats: VoxelMeshStats;
}

export interface GreedyMeshOptions {
  /** World-space size of one voxel edge in metres (e.g. 0.14..0.20) */
  voxelSize: number;
  /** Local origin offset in voxel coordinates; default centers X/Z and grounds Y at 0 */
  origin?: readonly [number, number, number];
  /** 4-level AO brightness curve [0 occluded, 1 occluded, 2 occluded, 3 occluded] */
  aoCurve?: readonly [number, number, number, number];
}

const DEFAULT_AO_CURVE: readonly [number, number, number, number] = [1.0, 0.80, 0.62, 0.45];

interface FaceDef {
  /** Normal axis: 0=X, 1=Y, 2=Z */
  axis: 0 | 1 | 2;
  /** Normal sign: +1 or -1 */
  dir: 1 | -1;
  /** Tangential U axis */
  uAxis: 0 | 1 | 2;
  /** Tangential V axis */
  vAxis: 0 | 1 | 2;
  normal: readonly [number, number, number];
  /** Whether (0,0)->(1,0)->(1,1)->(0,1) winds CCW when viewed from +normal */
  ccw: boolean;
}

// Verified right-handed CCW winding for all 6 faces
const FACES: readonly FaceDef[] = [
  { axis: 0, dir: 1, uAxis: 2, vAxis: 1, normal: [1, 0, 0], ccw: false },
  { axis: 0, dir: -1, uAxis: 2, vAxis: 1, normal: [-1, 0, 0], ccw: true },
  { axis: 1, dir: 1, uAxis: 0, vAxis: 2, normal: [0, 1, 0], ccw: false },
  { axis: 1, dir: -1, uAxis: 0, vAxis: 2, normal: [0, -1, 0], ccw: true },
  { axis: 2, dir: 1, uAxis: 0, vAxis: 1, normal: [0, 0, 1], ccw: true },
  { axis: 2, dir: -1, uAxis: 0, vAxis: 1, normal: [0, 0, -1], ccw: false }
];

function computeVertexAO(side1: boolean, side2: boolean, corner: boolean): number {
  if (side1 && side2) return 3;
  return (side1 ? 1 : 0) + (side2 ? 1 : 0) + (corner ? 1 : 0);
}

/**
 * Greedy Mesher with exact 4-corner per-vertex Voxel Ambient Occlusion,
 * anisotropy-free quad diagonal flipping, and sRGB->Linear vertex color conversion.
 */
export function buildGreedyVoxelMesh(
  grid: VoxelGrid,
  opts: GreedyMeshOptions
): VoxelMeshResult {
  const { voxelSize } = opts;
  const aoCurve = opts.aoCurve ?? DEFAULT_AO_CURVE;
  const dims: readonly [number, number, number] = [grid.nx, grid.ny, grid.nz];
  const origin: readonly [number, number, number] = opts.origin ?? [
    grid.nx * 0.5,
    0,
    grid.nz * 0.5
  ];

  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  // Cache sRGB hex -> Linear [r, g, b] for fast accurate ACES/SRGBColorSpace rendering
  const linearCache = new Map<number, readonly [number, number, number]>();
  const tmpColor = new THREE.Color();
  const getLinearRGB = (hex: number): readonly [number, number, number] => {
    let rgb = linearCache.get(hex);
    if (!rgb) {
      tmpColor.setHex(hex).convertSRGBToLinear();
      rgb = [tmpColor.r, tmpColor.g, tmpColor.b];
      linearCache.set(hex, rgb);
    }
    return rgb;
  };

  let quadCount = 0;
  const pos: [number, number, number] = [0, 0, 0];
  const nPos: [number, number, number] = [0, 0, 0];

  const hasAt = (c: [number, number, number]): boolean => grid.has(c[0], c[1], c[2]);

  for (const face of FACES) {
    const { axis, dir, uAxis, vAxis, normal, ccw } = face;
    const dAxis = dims[axis];
    const dU = dims[uAxis];
    const dV = dims[vAxis];

    // Mask arrays for one 2D slice: color (0 = empty) + packed 4-corner AO byte (2 bits each)
    const maskColor = new Uint32Array(dU * dV);
    const maskAO = new Uint8Array(dU * dV);

    for (let slice = 0; slice < dAxis; slice++) {
      maskColor.fill(0);
      maskAO.fill(0);

      // Populate visible face mask + 4-corner voxel AO
      for (let v = 0; v < dV; v++) {
        for (let u = 0; u < dU; u++) {
          pos[axis] = slice;
          pos[uAxis] = u;
          pos[vAxis] = v;

          const col = grid.get(pos[0], pos[1], pos[2]);
          if (col === 0) continue;

          // Neighbor directly in front of this face
          nPos[axis] = slice + dir;
          nPos[uAxis] = u;
          nPos[vAxis] = v;
          if (hasAt(nPos)) continue;

          // Compute 4 corner AO values in the plane at slice + dir:
          // corner 0: (u=0, v=0) -> du=-1, dv=-1
          // corner 1: (u=1, v=0) -> du=+1, dv=-1
          // corner 2: (u=1, v=1) -> du=+1, dv=+1
          // corner 3: (u=0, v=1) -> du=-1, dv=+1
          const sample = (du: number, dv: number): boolean => {
            nPos[axis] = slice + dir;
            nPos[uAxis] = u + du;
            nPos[vAxis] = v + dv;
            return hasAt(nPos);
          };

          const sUm = sample(-1, 0);
          const sUp = sample(1, 0);
          const sVm = sample(0, -1);
          const sVp = sample(0, 1);

          const ao0 = computeVertexAO(sUm, sVm, sample(-1, -1));
          const ao1 = computeVertexAO(sUp, sVm, sample(1, -1));
          const ao2 = computeVertexAO(sUp, sVp, sample(1, 1));
          const ao3 = computeVertexAO(sUm, sVp, sample(-1, 1));

          const idx = u + v * dU;
          maskColor[idx] = col;
          maskAO[idx] = ao0 | (ao1 << 2) | (ao2 << 4) | (ao3 << 6);
        }
      }

      // Greedy 2D rectangle merge on (maskColor, maskAO)
      const facePlane = slice + (dir === 1 ? 1 : 0);

      for (let v = 0; v < dV; v++) {
        let u = 0;
        while (u < dU) {
          const idx = u + v * dU;
          const col = maskColor[idx];
          if (col === 0) {
            u++;
            continue;
          }
          const aoPack = maskAO[idx];

          // Expand width along U
          let w = 1;
          while (
            u + w < dU &&
            maskColor[idx + w] === col &&
            maskAO[idx + w] === aoPack
          ) {
            w++;
          }

          // Expand height along V
          let h = 1;
          outer: while (v + h < dV) {
            const rowBase = u + (v + h) * dU;
            for (let k = 0; k < w; k++) {
              if (maskColor[rowBase + k] !== col || maskAO[rowBase + k] !== aoPack) {
                break outer;
              }
            }
            h++;
          }

          // Clear merged cells
          for (let dv = 0; dv < h; dv++) {
            const rowBase = u + (v + dv) * dU;
            for (let du = 0; du < w; du++) {
              maskColor[rowBase + du] = 0;
            }
          }

          // Emit quad vertices: 0=(u,v), 1=(u+w,v), 2=(u+w,v+h), 3=(u,v+h)
          const ao0 = aoPack & 3;
          const ao1 = (aoPack >>> 2) & 3;
          const ao2 = (aoPack >>> 4) & 3;
          const ao3 = (aoPack >>> 6) & 3;
          const aoFactors: readonly [number, number, number, number] = [
            aoCurve[ao0],
            aoCurve[ao1],
            aoCurve[ao2],
            aoCurve[ao3]
          ];

          const [lr, lg, lb] = getLinearRGB(col);
          const baseVertex = positions.length / 3;

          const corners: readonly [number, number][] = [
            [u, v],
            [u + w, v],
            [u + w, v + h],
            [u, v + h]
          ];

          for (let ci = 0; ci < 4; ci++) {
            const [cu, cv] = corners[ci];
            const vx: [number, number, number] = [0, 0, 0];
            vx[axis] = (facePlane - origin[axis]) * voxelSize;
            vx[uAxis] = (cu - origin[uAxis]) * voxelSize;
            vx[vAxis] = (cv - origin[vAxis]) * voxelSize;

            positions.push(vx[0], vx[1], vx[2]);
            normals.push(normal[0], normal[1], normal[2]);
            const f = aoFactors[ci];
            colors.push(lr * f, lg * f, lb * f);
          }

          // Flip diagonal when ao0 + ao2 > ao1 + ao3 to eliminate AO anisotropy artifacts
          const flip = ao0 + ao2 > ao1 + ao3;
          if (ccw) {
            if (!flip) {
              indices.push(
                baseVertex, baseVertex + 1, baseVertex + 2,
                baseVertex, baseVertex + 2, baseVertex + 3
              );
            } else {
              indices.push(
                baseVertex + 1, baseVertex + 2, baseVertex + 3,
                baseVertex + 1, baseVertex + 3, baseVertex
              );
            }
          } else {
            if (!flip) {
              indices.push(
                baseVertex, baseVertex + 2, baseVertex + 1,
                baseVertex, baseVertex + 3, baseVertex + 2
              );
            } else {
              indices.push(
                baseVertex + 1, baseVertex + 3, baseVertex + 2,
                baseVertex + 1, baseVertex, baseVertex + 3
              );
            }
          }

          quadCount++;
          u += w;
        }
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeBoundingSphere();
  geometry.computeBoundingBox();

  return {
    geometry,
    stats: {
      voxels: grid.countFilled(),
      quads: quadCount,
      triangles: quadCount * 2,
      vertices: positions.length / 3,
      voxelSize
    }
  };
}

/** Shared tactile matte-voxel PBR material using linear vertex colors + baked AO */
export function createVoxelMaterial(opts?: {
  roughness?: number;
  metalness?: number;
}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: opts?.roughness ?? 0.85,
    metalness: opts?.metalness ?? 0.04
  });
}
