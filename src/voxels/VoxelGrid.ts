/**
 * Pure-code deterministic 3D micro-voxel storage & sculpting helpers.
 * 0 = empty air; non-zero = 24-bit sRGB hex color (0x000001..0xFFFFFF).
 */

export type VoxelColorFn = (x: number, y: number, z: number) => number;

export function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

export function packRGB(r: number, g: number, b: number): number {
  const hex = (clampByte(r) << 16) | (clampByte(g) << 8) | clampByte(b);
  return hex === 0 ? 0x010101 : hex;
}

export function unpackRGB(hex: number): [number, number, number] {
  return [(hex >>> 16) & 0xff, (hex >>> 8) & 0xff, hex & 0xff];
}

/** Multiply RGB channels by a brightness factor (e.g. 0.92 for grime, 1.06 for sun edge) */
export function shadeColor(hex: number, factor: number): number {
  const [r, g, b] = unpackRGB(hex);
  return packRGB(r * factor, g * factor, b * factor);
}

/** Blend two sRGB hex colors (t in [0, 1]) */
export function lerpColor(a: number, b: number, t: number): number {
  const [ar, ag, ab] = unpackRGB(a);
  const [br, bg, bb] = unpackRGB(b);
  return packRGB(ar + (br - ar) * t, ag + (bg - ag) * t, ab + (bb - ab) * t);
}

/** Subtle per-voxel micro-weathering jitter (brightness + tiny warm/cool shift) */
export function jitterColor(hex: number, rng: () => number, amount = 0.045): number {
  const [r, g, b] = unpackRGB(hex);
  const lumDelta = (rng() * 2 - 1) * amount;
  const warmDelta = (rng() * 2 - 1) * (amount * 0.35);
  return packRGB(
    r * (1 + lumDelta + warmDelta),
    g * (1 + lumDelta),
    b * (1 + lumDelta - warmDelta)
  );
}

export class VoxelGrid {
  readonly nx: number;
  readonly ny: number;
  readonly nz: number;
  readonly data: Uint32Array;

  constructor(nx: number, ny: number, nz: number) {
    this.nx = Math.max(1, Math.floor(nx));
    this.ny = Math.max(1, Math.floor(ny));
    this.nz = Math.max(1, Math.floor(nz));
    this.data = new Uint32Array(this.nx * this.ny * this.nz);
  }

  inBounds(x: number, y: number, z: number): boolean {
    return x >= 0 && x < this.nx && y >= 0 && y < this.ny && z >= 0 && z < this.nz;
  }

  index(x: number, y: number, z: number): number {
    return x + this.nx * (z + this.nz * y);
  }

  get(x: number, y: number, z: number): number {
    if (!this.inBounds(x, y, z)) return 0;
    return this.data[this.index(x, y, z)];
  }

  has(x: number, y: number, z: number): boolean {
    if (!this.inBounds(x, y, z)) return false;
    return this.data[this.index(x, y, z)] !== 0;
  }

  set(x: number, y: number, z: number, color: number): void {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const iz = Math.floor(z);
    if (!this.inBounds(ix, iy, iz)) return;
    this.data[this.index(ix, iy, iz)] = color === 0 ? 0 : (color & 0xffffff) || 0x010101;
  }

  clear(x: number, y: number, z: number): void {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const iz = Math.floor(z);
    if (!this.inBounds(ix, iy, iz)) return;
    this.data[this.index(ix, iy, iz)] = 0;
  }

  /** Half-open box fill: [x0, x1) x [y0, y1) x [z0, z1) */
  fillBox(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    color: number | VoxelColorFn,
    rng?: () => number,
    jitter = 0
  ): void {
    const ax = Math.max(0, Math.floor(Math.min(x0, x1)));
    const bx = Math.min(this.nx, Math.ceil(Math.max(x0, x1)));
    const ay = Math.max(0, Math.floor(Math.min(y0, y1)));
    const by = Math.min(this.ny, Math.ceil(Math.max(y0, y1)));
    const az = Math.max(0, Math.floor(Math.min(z0, z1)));
    const bz = Math.min(this.nz, Math.ceil(Math.max(z0, z1)));
    const isFn = typeof color === "function";

    for (let y = ay; y < by; y++) {
      for (let z = az; z < bz; z++) {
        let idx = this.index(ax, y, z);
        for (let x = ax; x < bx; x++, idx++) {
          let c = isFn ? (color as VoxelColorFn)(x, y, z) : (color as number);
          if (c !== 0 && rng && jitter > 0) {
            c = jitterColor(c, rng, jitter);
          }
          this.data[idx] = c === 0 ? 0 : (c & 0xffffff) || 0x010101;
        }
      }
    }
  }

  /** Hollow box walls (leaves interior empty for fast meshing) */
  fillHollowBox(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    thickness: number,
    color: number | VoxelColorFn,
    rng?: () => number,
    jitter = 0
  ): void {
    this.fillBox(x0, y0, z0, x1, y1, z1, color, rng, jitter);
    const t = Math.max(1, Math.floor(thickness));
    if (x1 - x0 > t * 2 && y1 - y0 > t * 2 && z1 - z0 > t * 2) {
      this.fillBox(x0 + t, y0 + t, z0 + t, x1 - t, y1 - t, z1 - t, 0);
    }
  }

  /** 3D line rasterizer for trusses, X-bracing, poles, tree trunks & branches */
  fillLine(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    color: number | VoxelColorFn,
    radius = 0
  ): void {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dz = z1 - z0;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz)) * 1.5));
    const isFn = typeof color === "function";
    const r = Math.max(0, Math.floor(radius));

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const cx = Math.round(x0 + dx * t);
      const cy = Math.round(y0 + dy * t);
      const cz = Math.round(z0 + dz * t);
      if (r === 0) {
        const c = isFn ? (color as VoxelColorFn)(cx, cy, cz) : (color as number);
        this.set(cx, cy, cz, c);
      } else {
        for (let oy = -r; oy <= r; oy++) {
          for (let oz = -r; oz <= r; oz++) {
            for (let ox = -r; ox <= r; ox++) {
              if (ox * ox + oy * oy + oz * oz <= r * r + 0.35) {
                const vx = cx + ox;
                const vy = cy + oy;
                const vz = cz + oz;
                const c = isFn ? (color as VoxelColorFn)(vx, vy, vz) : (color as number);
                this.set(vx, vy, vz, c);
              }
            }
          }
        }
      }
    }
  }

  /** Sculpt organic ellipsoids (tree canopies, shrubs, boulders) with optional noise */
  fillEllipsoid(
    cx: number,
    cy: number,
    cz: number,
    rx: number,
    ry: number,
    rz: number,
    color: number | VoxelColorFn,
    rng?: () => number,
    surfaceRoughness = 0.0
  ): void {
    const ax = Math.max(0, Math.floor(cx - rx - 1));
    const bx = Math.min(this.nx, Math.ceil(cx + rx + 1));
    const ay = Math.max(0, Math.floor(cy - ry - 1));
    const by = Math.min(this.ny, Math.ceil(cy + ry + 1));
    const az = Math.max(0, Math.floor(cz - rz - 1));
    const bz = Math.min(this.nz, Math.ceil(cz + rz + 1));
    const isFn = typeof color === "function";

    for (let y = ay; y < by; y++) {
      const ny = (y + 0.5 - cy) / Math.max(0.5, ry);
      for (let z = az; z < bz; z++) {
        const nz = (z + 0.5 - cz) / Math.max(0.5, rz);
        for (let x = ax; x < bx; x++) {
          const nx = (x + 0.5 - cx) / Math.max(0.5, rx);
          const dist2 = nx * nx + ny * ny + nz * nz;
          const threshold =
            surfaceRoughness > 0 && rng ? 1.0 + (rng() * 2 - 1) * surfaceRoughness : 1.0;
          if (dist2 <= threshold) {
            const c = isFn ? (color as VoxelColorFn)(x, y, z) : (color as number);
            this.set(x, y, z, c);
          }
        }
      }
    }
  }

  /**
   * Build a detailed pitched ceramic/slate tile roof with overhanging eaves,
   * gable end walls, and ridge cap tiles.
   * ridgeAxis = "x" means ridge runs along X (sloping down toward -Z and +Z).
   */
  fillPitchedRoof(opts: {
    x0: number;
    z0: number;
    x1: number;
    z1: number;
    baseY: number;
    peakHeight: number;
    overhang?: number;
    ridgeAxis?: "x" | "z";
    tileColor: number;
    tileAltColor?: number;
    ridgeColor: number;
    gableWallColor: number;
    eaveTrimColor: number;
    rng?: () => number;
  }): void {
    const {
      x0,
      z0,
      x1,
      z1,
      baseY,
      peakHeight,
      overhang = 2,
      ridgeAxis = "x",
      tileColor,
      tileAltColor = shadeColor(tileColor, 0.92),
      ridgeColor,
      gableWallColor,
      eaveTrimColor,
      rng
    } = opts;

    const span = ridgeAxis === "x" ? z1 - z0 : x1 - x0;
    const halfSpan = Math.max(1, span / 2);

    // Fill gable end walls inside footprint
    for (let dy = 0; dy < peakHeight; dy++) {
      const inset = Math.floor((dy / Math.max(1, peakHeight)) * halfSpan);
      if (ridgeAxis === "x") {
        const gz0 = z0 + inset;
        const gz1 = z1 - inset;
        if (gz1 > gz0) {
          this.fillBox(x0, baseY + dy, gz0, x0 + 1, baseY + dy + 1, gz1, gableWallColor, rng, 0.03);
          this.fillBox(x1 - 1, baseY + dy, gz0, x1, baseY + dy + 1, gz1, gableWallColor, rng, 0.03);
        }
      } else {
        const gx0 = x0 + inset;
        const gx1 = x1 - inset;
        if (gx1 > gx0) {
          this.fillBox(gx0, baseY + dy, z0, gx1, baseY + dy + 1, z0 + 1, gableWallColor, rng, 0.03);
          this.fillBox(gx0, baseY + dy, z1 - 1, gx1, baseY + dy + 1, z1, gableWallColor, rng, 0.03);
        }
      }
    }

    // Fill stepped roof slopes with overhanging eaves & subtle tile rib striping
    const rx0 = x0 - overhang;
    const rx1 = x1 + overhang;
    const rz0 = z0 - overhang;
    const rz1 = z1 + overhang;
    const center = ridgeAxis === "x" ? (z0 + z1) * 0.5 : (x0 + x1) * 0.5;
    const fullHalf = halfSpan + overhang;

    for (let z = rz0; z < rz1; z++) {
      for (let x = rx0; x < rx1; x++) {
        const coord = ridgeAxis === "x" ? z + 0.5 : x + 0.5;
        const distFromRidge = Math.abs(coord - center);
        const norm = Math.min(1, distFromRidge / Math.max(1, fullHalf));
        const h = Math.round((1 - norm) * peakHeight);
        const y = baseY + h;

        const isEaveEdge = x === rx0 || x === rx1 - 1 || z === rz0 || z === rz1 - 1;
        const isRidge = distFromRidge < 1.1;
        const rib = (ridgeAxis === "x" ? x : z) % 2 === 0;
        let col = isRidge ? ridgeColor : rib ? tileColor : tileAltColor;
        if (rng && !isRidge) col = jitterColor(col, rng, 0.04);

        // Two-voxel thick roof slab so no light leaks through diagonal steps
        this.set(x, y, z, col);
        if (y - 1 >= baseY - 1) {
          this.set(x, y - 1, z, isEaveEdge ? eaveTrimColor : shadeColor(eaveTrimColor, 0.85));
        }
        if (isRidge) {
          this.set(x, y + 1, z, ridgeColor);
        }
      }
    }
  }

  /**
   * Carve a recessed window / door opening on a wall face with frame, sill, and recessed glass/curtain.
   * face = "+z" (front facing camera) or "-z" or "+x" or "-x".
   */
  carveRecess(opts: {
    x0: number;
    y0: number;
    z0: number;
    x1: number;
    y1: number;
    z1: number;
    face: "+z" | "-z" | "+x" | "-x";
    glassColor: number;
    frameColor: number;
    sillColor?: number;
    mullion?: boolean;
    curtainColor?: number;
  }): void {
    const {
      x0,
      y0,
      z0,
      x1,
      y1,
      z1,
      face,
      glassColor,
      frameColor,
      sillColor,
      mullion = true,
      curtainColor
    } = opts;

    // Clear outer opening
    this.fillBox(x0, y0, z0, x1, y1, z1, 0);

    // Back glass plane recessed by 1 voxel
    const midX = Math.floor((x0 + x1) * 0.5);
    const midY = Math.floor((y0 + y1) * 0.5);
    const midZ = Math.floor((z0 + z1) * 0.5);

    for (let y = y0; y < y1; y++) {
      for (let z = z0; z < z1; z++) {
        for (let x = x0; x < x1; x++) {
          const onBack =
            (face === "+z" && z === z0) ||
            (face === "-z" && z === z1 - 1) ||
            (face === "+x" && x === x0) ||
            (face === "-x" && x === x1 - 1);
          const onBorder =
            y === y0 ||
            y === y1 - 1 ||
            ((face === "+z" || face === "-z") && (x === x0 || x === x1 - 1)) ||
            ((face === "+x" || face === "-x") && (z === z0 || z === z1 - 1));

          if (onBorder && onBack) {
            this.set(x, y, z, frameColor);
          } else if (onBack) {
            const isMullion =
              mullion &&
              (y === midY ||
                ((face === "+z" || face === "-z") && x === midX) ||
                ((face === "+x" || face === "-x") && z === midZ));
            if (isMullion) {
              this.set(x, y, z, frameColor);
            } else if (curtainColor && y >= y1 - 2) {
              this.set(x, y, z, curtainColor);
            } else {
              this.set(x, y, z, glassColor);
            }
          }
        }
      }
    }

    // Protruding window sill along bottom edge
    if (sillColor) {
      if (face === "+z") {
        this.fillBox(x0 - 1, y0 - 1, z1 - 1, x1 + 1, y0, z1 + 1, sillColor);
      } else if (face === "-z") {
        this.fillBox(x0 - 1, y0 - 1, z0 - 1, x1 + 1, y0, z0 + 1, sillColor);
      } else if (face === "+x") {
        this.fillBox(x1 - 1, y0 - 1, z0 - 1, x1 + 1, y0, z1 + 1, sillColor);
      } else if (face === "-x") {
        this.fillBox(x0 - 1, y0 - 1, z0 - 1, x0 + 1, y0, z1 + 1, sillColor);
      }
    }
  }

  /**
   * Apply subtle Teardown-style micro-weathering across filled voxels:
   * - ground-level grime/moisture darkening near y = 0..grimeHeight
   * - sunlit top-edge highlight on voxels exposed to the sky
   * - micro color variation
   */
  scatterWeathering(
    rng: () => number,
    opts?: {
      jitter?: number;
      grimeHeight?: number;
      grimeStrength?: number;
      topHighlight?: number;
    }
  ): void {
    const jitter = opts?.jitter ?? 0.032;
    const grimeHeight = opts?.grimeHeight ?? 3;
    const grimeStrength = opts?.grimeStrength ?? 0.14;
    const topHighlight = opts?.topHighlight ?? 0.045;

    for (let y = 0; y < this.ny; y++) {
      const grimeFactor =
        y < grimeHeight ? 1.0 - grimeStrength * (1.0 - y / Math.max(1, grimeHeight)) : 1.0;
      for (let z = 0; z < this.nz; z++) {
        let idx = this.index(0, y, z);
        for (let x = 0; x < this.nx; x++, idx++) {
          let c = this.data[idx];
          if (c === 0) continue;
          let factor = grimeFactor;
          if (topHighlight > 0 && !this.has(x, y + 1, z)) {
            factor *= 1.0 + topHighlight;
          }
          if (factor !== 1.0) {
            c = shadeColor(c, factor);
          }
          if (jitter > 0) {
            c = jitterColor(c, rng, jitter);
          }
          this.data[idx] = c;
        }
      }
    }
  }

  countFilled(): number {
    let n = 0;
    for (let i = 0; i < this.data.length; i++) {
      if (this.data[i] !== 0) n++;
    }
    return n;
  }
}
