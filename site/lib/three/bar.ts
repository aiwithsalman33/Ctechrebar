import * as THREE from "three";

/**
 * One ribbed reinforcement bar that can be bent into the CTech mark.
 * The centreline is integrated from a bend angle per sample, the way a bar
 * bender works: two 90 degree corners are closed one after the other.
 */
export type BarPose = {
  /** 0 = corner is straight, 1 = corner is a full 90 degree bend */
  bend1: number;
  bend2: number;
  /** Direction of the first arm in radians (PI = pointing left) */
  heading: number;
  /** World position of the start of the first corner */
  anchor: [number, number];
  /** Slides the steel along its own path */
  slide: number;
  /** Rotation of the bar around its own axis */
  spin: number;
};

export type BarSize = { top: number; corner: number; side: number; bottom: number; radius: number };

const RADIAL = 22;

export class RibbedBar {
  readonly mesh: THREE.Mesh;
  private geo = new THREE.BufferGeometry();
  private size!: BarSize;
  private rings = 0;
  private s!: Float32Array;
  private local!: Float32Array; // r, nT, nN, nB
  private pos!: Float32Array;
  private nor!: Float32Array;

  constructor(material: THREE.Material, size: BarSize) {
    this.mesh = new THREE.Mesh(this.geo, material);
    this.mesh.frustumCulled = false;
    this.setSize(size);
  }

  setSize(size: BarSize) {
    this.size = size;
    const arc = (Math.PI / 2) * size.corner;
    const total = size.top + arc * 2 + size.side + size.bottom;
    const pitch = size.radius * 1.28;
    this.rings = Math.min(1500, Math.ceil((total / pitch) * 9));
    const n = this.rings;
    this.s = new Float32Array(n);
    this.local = new Float32Array(n * RADIAL * 4);
    this.pos = new Float32Array(n * RADIAL * 3 + 6);
    this.nor = new Float32Array(n * RADIAL * 3 + 6);
    const col = new Float32Array(n * RADIAL * 3 + 6);

    const R = size.radius;
    const rib = (s: number, th: number) => {
      // Two opposed families of crescent ribs, plus two longitudinal ribs.
      const side = Math.sin(th);
      const lean = side > 0 ? 0.85 : -0.85;
      const u = s / pitch + (lean * Math.cos(th)) / 2.2 + (side > 0 ? 0 : 0.5);
      const f = u - Math.floor(u) - 0.5;
      const crest = Math.exp(-(f * f) / 0.012) * Math.pow(Math.abs(side), 0.55);
      const c = Math.abs(Math.cos(th));
      const spine = Math.exp(-((1 - c) * (1 - c)) / 0.0007);
      return R * (1 + 0.125 * Math.max(crest, spine * 0.8));
    };
    const noise = (a: number, b: number) =>
      (Math.sin(a * 1.7 + b * 2.1) + Math.sin(a * 4.3 - b * 3.7 + 1.3) * 0.6 + Math.sin(a * 11.1 + b * 5.3) * 0.35) / 1.95;

    const steel = new THREE.Color("#9aa5ba");
    const rust = new THREE.Color("#a5431f");
    const c = new THREE.Color();
    const e = 0.004;
    for (let i = 0; i < n; i++) {
      const s = (i / (n - 1)) * total;
      this.s[i] = s;
      for (let j = 0; j < RADIAL; j++) {
        const th = (j / RADIAL) * Math.PI * 2;
        const r = rib(s, th);
        const dS = (rib(s + e, th) - rib(s - e, th)) / (2 * e);
        const dT = (rib(s, th + e) - rib(s, th - e)) / (2 * e) / r;
        const len = Math.hypot(1, dS, dT);
        const k = (i * RADIAL + j) * 4;
        // normal = radial - T*dS - tangential*dT
        this.local[k] = r;
        this.local[k + 1] = -dS / len;
        this.local[k + 2] = (Math.cos(th) + Math.sin(th) * dT) / len;
        this.local[k + 3] = (Math.sin(th) - Math.cos(th) * dT) / len;
        const valley = 1 - (r / R - 1) / 0.125;
        const w = THREE.MathUtils.clamp(noise(s * 1.1, th) * 1.05 - 0.05 + valley * 0.22, 0, 0.85);
        c.copy(steel).lerp(rust, w);
        c.toArray(col, (i * RADIAL + j) * 3);
      }
    }
    const idx: number[] = [];
    for (let i = 0; i < n - 1; i++)
      for (let j = 0; j < RADIAL; j++) {
        const a = i * RADIAL + j;
        const b = i * RADIAL + ((j + 1) % RADIAL);
        idx.push(a, a + RADIAL, b, b, a + RADIAL, b + RADIAL);
      }
    const c0 = n * RADIAL;
    for (let j = 0; j < RADIAL; j++) {
      const j2 = (j + 1) % RADIAL;
      idx.push(c0, j, j2, c0 + 1, (n - 1) * RADIAL + j2, (n - 1) * RADIAL + j);
    }
    steel.toArray(col, c0 * 3);
    steel.toArray(col, c0 * 3 + 3);
    this.geo.dispose();
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("normal", new THREE.BufferAttribute(this.nor, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    this.geo.setIndex(idx);
  }

  pose(p: BarPose) {
    const { top, corner, side } = this.size;
    const arc = (Math.PI / 2) * corner;
    const n = this.rings;
    const a1 = top;
    const b1 = a1 + arc;
    const a2 = b1 + side;
    const b2 = a2 + arc;
    const angle = (s: number) =>
      p.heading +
      (Math.PI / 2) *
        (p.bend1 * THREE.MathUtils.clamp((s - a1) / (b1 - a1), 0, 1) +
          p.bend2 * THREE.MathUtils.clamp((s - a2) / (b2 - a2), 0, 1));

    const ds = this.s[1] - this.s[0];
    // Find the centreline offset of the anchor (always on the first arm).
    const ax = Math.cos(p.heading) * top;
    const ay = Math.sin(p.heading) * top;
    let x = p.anchor[0] - ax + Math.cos(p.heading) * p.slide;
    let y = p.anchor[1] - ay + Math.sin(p.heading) * p.slide;
    const cs = Math.cos(p.spin);
    const ss = Math.sin(p.spin);
    const { pos, nor, local } = this;
    for (let i = 0; i < n; i++) {
      const a = angle(this.s[i]);
      const tx = Math.cos(a);
      const ty = Math.sin(a);
      if (i > 0) {
        const m = angle(this.s[i] - ds / 2);
        x += Math.cos(m) * ds;
        y += Math.sin(m) * ds;
      }
      // Frame: normal in plane, binormal = z, both rotated by spin
      const nx = -ty * cs;
      const ny = tx * cs;
      const nz = ss;
      const bx = ty * ss;
      const by = -tx * ss;
      const bz = cs;
      for (let j = 0; j < RADIAL; j++) {
        const th = (j / RADIAL) * Math.PI * 2;
        const k = (i * RADIAL + j) * 4;
        const o = (i * RADIAL + j) * 3;
        const r = local[k];
        const c = Math.cos(th) * r;
        const s = Math.sin(th) * r;
        pos[o] = x + nx * c + bx * s;
        pos[o + 1] = y + ny * c + by * s;
        pos[o + 2] = nz * c + bz * s;
        const lt = local[k + 1];
        const ln = local[k + 2];
        const lb = local[k + 3];
        nor[o] = tx * lt + nx * ln + bx * lb;
        nor[o + 1] = ty * lt + ny * ln + by * lb;
        nor[o + 2] = nz * ln + bz * lb;
      }
      if (i === 0 || i === n - 1) {
        const o = n * RADIAL * 3 + (i === 0 ? 0 : 3);
        const d = i === 0 ? -1 : 1;
        pos[o] = x;
        pos[o + 1] = y;
        pos[o + 2] = 0;
        nor[o] = tx * d;
        nor[o + 1] = ty * d;
        nor[o + 2] = 0;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.normal.needsUpdate = true;
  }

  dispose() {
    this.geo.dispose();
  }
}
