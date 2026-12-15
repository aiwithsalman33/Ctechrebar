import * as THREE from "three";

type V = [number, number, number];
/** Collects straight bars and turns them into one instanced mesh. */
export class CageBuilder {
  private data: number[] = []; // ax ay az bx by bz radius kind
  bar(a: V, b: V, r: number, kind: 0 | 1 | 2) {
    this.data.push(...a, ...b, r, kind);
  }
  /** Closed polygon, used for ties, stirrups and hoops */
  loop(pts: V[], r: number, kind: 0 | 1 | 2) {
    for (let i = 0; i < pts.length; i++) this.bar(pts[i], pts[(i + 1) % pts.length], r, kind);
  }
  path(pts: V[], r: number, kind: 0 | 1 | 2) {
    for (let i = 0; i < pts.length - 1; i++) this.bar(pts[i], pts[i + 1], r, kind);
  }
  /** Round pier or pile: verticals plus hoops */
  round(cx: number, cz: number, y0: number, y1: number, rad: number, bars: number, pitch: number, r: number, seg = 10) {
    for (let i = 0; i < bars; i++) {
      const a = (i / bars) * Math.PI * 2;
      this.bar([cx + Math.cos(a) * rad, y0, cz + Math.sin(a) * rad], [cx + Math.cos(a) * rad, y1, cz + Math.sin(a) * rad], r, 0);
    }
    for (let y = y0 + pitch / 2; y < y1; y += pitch) {
      const pts: V[] = [];
      for (let k = 0; k < seg; k++) {
        const a = (k / seg) * Math.PI * 2;
        pts.push([cx + Math.cos(a) * rad * 1.06, y, cz + Math.sin(a) * rad * 1.06]);
      }
      this.loop(pts, r * 0.7, 1);
    }
  }
  /** Flat two-way mat */
  mat(x0: number, x1: number, z0: number, z1: number, y: number, step: number, r: number, kind: 0 | 1 | 2 = 2, rot = 0) {
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    const t = (x: number, yy: number, z: number): V => [x * c - z * s, yy, x * s + z * c];
    for (let x = x0; x <= x1 + 1e-3; x += step) this.bar(t(x, y, z0), t(x, y, z1), r, kind);
    for (let z = z0; z <= z1 + 1e-3; z += step) this.bar(t(x0, y + r * 2, z), t(x1, y + r * 2, z), r, kind);
  }
  build(material: THREE.Material) {
    const n = this.data.length / 8;
    const geo = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true);
    const mesh = new THREE.InstancedMesh(geo, material, n);
    const up = new THREE.Vector3(0, 1, 0);
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const d = new THREE.Vector3();
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const sc = new THREE.Vector3();
    const cols = [new THREE.Color("#ff9d6e"), new THREE.Color("#d9481c"), new THREE.Color("#6f8af0")];
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const o = i * 8;
      a.fromArray(this.data, o);
      b.fromArray(this.data, o + 3);
      d.subVectors(b, a);
      const len = d.length();
      q.setFromUnitVectors(up, d.divideScalar(len || 1));
      a.add(b).multiplyScalar(0.5);
      const r = this.data[o + 6];
      m.compose(a, q, sc.set(r, len, r));
      mesh.setMatrixAt(i, m);
      c.copy(cols[this.data[o + 7]]).multiplyScalar(0.82 + 0.36 * Math.abs(Math.sin(i * 12.9898)));
      mesh.setColorAt(i, c);
    }
    mesh.frustumCulled = false;
    return mesh;
  }
}

export type Structure = { cage: THREE.Object3D; skin: THREE.Group };
export type SkinMaterials = { concrete: THREE.Material; shade: THREE.Material; glass: THREE.Material; road: THREE.Material };

const shadow = <T extends THREE.Object3D>(o: T) => {
  o.traverse((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
  });
  return o;
};

function roundedRect(w: number, d: number, r: number) {
  const s = new THREE.Shape();
  const x = w / 2;
  const y = d / 2;
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r);
  s.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y);
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r);
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}
function slab(w: number, d: number, h: number, r: number) {
  const g = new THREE.ExtrudeGeometry(roundedRect(w, d, r), { depth: h, bevelEnabled: false, curveSegments: 8 });
  g.rotateX(-Math.PI / 2);
  return g;
}

/* ---------------------------------------------------------------- Tower */
export function tower(mat: THREE.Material, skin: SkinMaterials, lite: boolean): Structure {
  const b = new CageBuilder();
  const FH = 0.6;
  const tiers = [
    { w: 8.8, d: 7.6, f0: 0, f1: 22 },
    { w: 6.8, d: 7.6, f0: 22, f1: 41 },
    { w: 4.8, d: 5.4, f0: 41, f1: 56 },
  ];
  const col = 0.27;
  const tie = lite ? 0.75 : 0.45;
  for (const t of tiers) {
    const y0 = t.f0 * FH - (t.f0 === 0 ? 0.6 : 1.0);
    const y1 = t.f1 * FH + 0.85; // starter bars left standing above the pour
    const nx = Math.round(t.w / 1.85);
    const nz = Math.round(t.d / 1.85);
    const pts: [number, number][] = [];
    const ix = t.w / 2 - 0.55;
    const iz = t.d / 2 - 0.55;
    for (let i = 0; i <= nx; i++) for (const z of [-iz, iz]) pts.push([-ix + (i / nx) * ix * 2, z]);
    for (let k = 1; k < nz; k++) for (const x of [-ix, ix]) pts.push([x, -iz + (k / nz) * iz * 2]);
    for (const [cx, cz] of pts) {
      for (const [ox, oz] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]])
        b.bar([cx + ox * col, y0, cz + oz * col], [cx + ox * col, y1, cz + oz * col], 0.026, 0);
      for (let y = t.f0 * FH; y < t.f1 * FH; y += tie) {
        const c = col + 0.035;
        b.loop([[cx - c, y, cz - c], [cx + c, y, cz - c], [cx + c, y, cz + c], [cx - c, y, cz + c]], 0.014, 1);
      }
    }
    for (let f = t.f0; f <= t.f1; f++) {
      const y = f * FH;
      b.mat(-t.w / 2 + 0.2, t.w / 2 - 0.2, -t.d / 2 + 0.2, t.d / 2 - 0.2, y, lite ? 1.6 : 1, 0.011, 2);
    }
  }
  // Core walls run the full height
  const H = 56 * FH + 1.5;
  const cw = 1.35;
  for (const face of [cw, cw - 0.22]) {
    for (let k = -face; k <= face + 0.01; k += 0.3) {
      for (const s of [-face, face]) {
        b.bar([k, -0.6, s], [k, H, s], 0.028, 0);
        b.bar([s, -0.6, k], [s, H, k], 0.028, 0);
      }
    }
    for (let y = 0; y < H - 0.5; y += lite ? 1 : 0.6)
      b.loop([[-face, y, -face], [face, y, -face], [face, y, face], [-face, y, face]], 0.02, 1);
  }
  // Raft and piles, below ground: only the cage world shows them
  for (const y of [-0.7, -1.7]) b.mat(-6.4, 6.4, -5.6, 5.6, y, lite ? 0.8 : 0.4, 0.03, 0);
  for (let x = -5.6; x <= 5.7; x += 2.24) for (let z = -4.8; z <= 4.9; z += 2.4) b.round(x, z, -7.5, -1.2, 0.36, 8, 0.42, 0.028, 8);

  const g = new THREE.Group();
  const M = new THREE.Matrix4();
  for (const t of tiers) {
    const n = t.f1 - t.f0 + 1;
    const plates = new THREE.InstancedMesh(slab(t.w, t.d, 0.11, 0.9), skin.concrete, n);
    for (let i = 0; i < n; i++) plates.setMatrixAt(i, M.makeTranslation(0, (t.f0 + i) * FH, 0));
    g.add(plates);
    const glass = new THREE.Mesh(slab(t.w - 0.5, t.d - 0.5, (t.f1 - t.f0) * FH, 0.7), skin.glass);
    glass.position.y = t.f0 * FH;
    g.add(glass);
    // Slender fins give the facade a vertical grain
    const fins: [number, number][] = [];
    for (let x = -t.w / 2 + 1; x <= t.w / 2 - 0.99; x += 0.42) fins.push([x, t.d / 2 - 0.1], [x, -t.d / 2 + 0.1]);
    for (let z = -t.d / 2 + 1; z <= t.d / 2 - 0.99; z += 0.42) fins.push([t.w / 2 - 0.1, z], [-t.w / 2 + 0.1, z]);
    const fin = new THREE.InstancedMesh(new THREE.BoxGeometry(0.045, (t.f1 - t.f0) * FH, 0.16), skin.concrete, fins.length);
    fins.forEach(([x, z], i) => fin.setMatrixAt(i, M.makeTranslation(x, ((t.f0 + t.f1) / 2) * FH, z)));
    g.add(fin);
    const cap = new THREE.Mesh(slab(t.w, t.d, 0.75, 0.9), skin.concrete);
    cap.position.y = t.f1 * FH;
    g.add(cap);
  }
  const core = new THREE.Mesh(slab(2.8, 2.8, 2, 0.3), skin.shade);
  core.position.y = 56 * FH;
  g.add(core);
  const pod = new THREE.Mesh(slab(15, 11.5, 1.3, 1.2), skin.concrete);
  const podGlass = new THREE.Mesh(slab(14.2, 10.7, 1.05, 1), skin.glass);
  pod.scale.y = 0.16;
  const podTop = pod.clone();
  podTop.position.y = 1.05;
  g.add(pod, podGlass, podTop);
  return { cage: b.build(mat), skin: shadow(g) };
}

/* --------------------------------------------------------------- Bridge */
export function bridge(mat: THREE.Material, skin: SkinMaterials, lite: boolean): Structure {
  const b = new CageBuilder();
  const g = new THREE.Group();
  type Line = { at: (t: number) => { p: THREE.Vector3; n: THREE.Vector3 } ; len: number };
  const curve = (pts: V[]): Line => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    return {
      len: c.getLength(),
      at: (t) => {
        const p = c.getPointAt(t);
        const d = c.getTangentAt(t);
        return { p, n: new THREE.Vector3(-d.z, 0, d.x).normalize() };
      },
    };
  };
  // Box girder outline, offsets from the deck centre line [across, up]
  const outline: [number, number][] = [
    [-2.7, 0], [2.7, 0], [2.7, -0.16], [1.5, -0.36], [1.1, -1.25], [-1.1, -1.25], [-1.5, -0.36], [-2.7, -0.16],
  ];
  const deck = (line: Line, piers: number[], base: number) => {
    const N = Math.round(line.len / 0.5);
    const at = (t: number, u: number, v: number): V => {
      const { p, n } = line.at(t);
      return [p.x + n.x * u, p.y + v, p.z + n.z * u];
    };
    // Skin: sweep each edge of the outline as its own strip for crisp edges
    const strip = (a: [number, number], c: [number, number], m: THREE.Material) => {
      const pos: number[] = [];
      for (let i = 0; i < N; i++) {
        const p0 = at(i / N, ...a), p1 = at(i / N, ...c), p2 = at((i + 1) / N, ...a), p3 = at((i + 1) / N, ...c);
        pos.push(...p0, ...p1, ...p2, ...p2, ...p1, ...p3);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.computeVertexNormals();
      g.add(new THREE.Mesh(geo, m));
    };
    outline.forEach((a, i) => strip(a, outline[(i + 1) % outline.length], i === 0 ? skin.road : skin.concrete));
    for (const s of [-1, 1]) {
      strip([s * 2.7, -0.16], [s * 2.7, 0.34], skin.concrete);
      strip([s * 2.7, 0.34], [s * 2.52, 0.34], skin.concrete);
      strip([s * 2.52, 0.34], [s * 2.52, 0], skin.concrete);
    }
    strip([-0.06, 0.02], [0.06, 0.02], skin.concrete);
    // Cage: long bars round the outline, then stirrups
    const inset = outline.map(([u, v]) => [u * 0.96, v < -0.1 ? v + 0.06 : v - 0.05] as [number, number]);
    const ring: [number, number][] = [];
    inset.forEach((a, i) => {
      const c = inset[(i + 1) % inset.length];
      const L = Math.hypot(c[0] - a[0], c[1] - a[1]);
      const k = Math.max(1, Math.round(L / 0.32));
      for (let j = 0; j < k; j++) ring.push([a[0] + ((c[0] - a[0]) * j) / k, a[1] + ((c[1] - a[1]) * j) / k]);
    });
    const S = Math.round(line.len / (lite ? 2 : 1.2));
    for (const [u, v] of ring) for (let i = 0; i < S; i++) b.bar(at(i / S, u, v), at((i + 1) / S, u, v), 0.026, 0);
    const K = Math.round(line.len / (lite ? 0.7 : 0.34));
    for (let i = 0; i <= K; i++) b.loop(inset.map(([u, v]) => at(i / K, u, v)), 0.019, 1);
    // Draped tendons in the webs
    for (const s of [-1.2, 1.2]) {
      const pts: V[] = [];
      for (let i = 0; i <= S * 2; i++) pts.push(at(i / (S * 2), s, -0.75 + 0.34 * Math.cos((i / (S * 2)) * Math.PI * 2 * piers.length)));
      b.path(pts, 0.045, 2);
    }
    for (const t of piers) {
      const { p } = line.at(t);
      const top = p.y - 1.25;
      const prof = [[0.72, base], [0.72, top - 1.3], [0.86, top - 0.8], [1.25, top - 0.25], [1.35, top]].map(([r, y]) => new THREE.Vector2(r, y));
      const pier = new THREE.Mesh(new THREE.LatheGeometry(prof, 32), skin.concrete);
      pier.position.set(p.x, 0, p.z);
      g.add(pier);
      b.round(p.x, p.z, base - 1, top - 0.9, 0.62, 16, lite ? 0.4 : 0.2, 0.034, 12);
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        b.bar([p.x + Math.cos(a) * 0.62, top - 0.9, p.z + Math.sin(a) * 0.62], [p.x + Math.cos(a) * 1.18, top - 0.05, p.z + Math.sin(a) * 1.18], 0.03, 0);
      }
      // Pile cap and piles, below ground
      const mat2 = (y: number) => {
        for (let k = -1.9; k <= 1.91; k += 0.38) {
          b.bar([p.x + k, y, p.z - 1.9], [p.x + k, y, p.z + 1.9], 0.028, 2);
          b.bar([p.x - 1.9, y, p.z + k], [p.x + 1.9, y, p.z + k], 0.028, 2);
        }
      };
      mat2(base - 0.5);
      mat2(base - 1.3);
      for (const [x, z] of [[-1.2, -1.2], [1.2, -1.2], [1.2, 1.2], [-1.2, 1.2]]) b.round(p.x + x, p.z + z, base - 6, base - 1, 0.36, 8, 0.4, 0.026, 8);
    }
  };
  deck(curve([[-34, 6.2, -7], [-20, 6.6, -4], [-6, 7, 1.5], [8, 7, 3.5], [22, 6.6, -1], [36, 6.2, -10]]), [0.1, 0.3, 0.5, 0.7, 0.9], 0);
  deck(curve([[-34, 2.9, 4], [-16, 3.1, 4.5], [0, 3.2, -2], [13, 3.1, -8], [32, 2.9, -14]]), [0.14, 0.38, 0.62, 0.86], 0);
  return { cage: b.build(mat), skin: shadow(g) };
}

/* ----------------------------------------------------------------- Dome */
export function dome(mat: THREE.Material, skin: SkinMaterials, lite: boolean): Structure {
  const b = new CageBuilder();
  const g = new THREE.Group();
  const R = 11;
  const base = 4.2;
  const rise = 6.4;
  const sr = (R * R + rise * rise) / (2 * rise);
  const max = Math.asin(R / sr);
  const min = 0.2;
  const cy = base + rise - sr;
  const pt = (phi: number, th: number, r = sr): V => [Math.sin(phi) * r * Math.cos(th), cy + Math.cos(phi) * r, Math.sin(phi) * r * Math.sin(th)];
  const M = lite ? 48 : 84;
  const HOOPS = lite ? 13 : 24;
  const SEG = 8;
  for (const r of [sr, sr - 0.24]) {
    for (let i = 0; i < M; i++) {
      const th = (i / M) * Math.PI * 2;
      const start = i % 2 ? min + (max - min) * 0.38 : min; // alternate bars curtailed near the crown
      const p: V[] = [];
      for (let k = 0; k <= SEG; k++) p.push(pt(start + ((max - start) * k) / SEG, th, r));
      b.path(p, 0.026, 0);
    }
    for (let h = 0; h <= HOOPS; h++) {
      const phi = min + ((max - min) * h) / HOOPS;
      const p: V[] = [];
      for (let i = 0; i < 60; i++) p.push(pt(phi, (i / 60) * Math.PI * 2, r - 0.03));
      b.loop(p, 0.02, 1);
    }
  }
  // Ring beam
  for (const [dr, dy] of [[-0.3, 0], [0.45, 0], [-0.3, -0.8], [0.45, -0.8], [0.08, 0], [0.08, -0.8]]) {
    const p: V[] = [];
    for (let i = 0; i < 72; i++) p.push([(R + dr) * Math.cos((i / 72) * Math.PI * 2), base + dy, (R + dr) * Math.sin((i / 72) * Math.PI * 2)]);
    b.loop(p, 0.04, 0);
  }
  const ST = lite ? 90 : 190;
  for (let i = 0; i < ST; i++) {
    const a = (i / ST) * Math.PI * 2;
    const c = Math.cos(a), s = Math.sin(a);
    b.loop([[(R - 0.35) * c, base + 0.05, (R - 0.35) * s], [(R + 0.5) * c, base + 0.05, (R + 0.5) * s], [(R + 0.5) * c, base - 0.85, (R + 0.5) * s], [(R - 0.35) * c, base - 0.85, (R - 0.35) * s]], 0.018, 1);
  }
  const COLS = 24;
  for (let i = 0; i < COLS; i++) {
    const a = (i / COLS) * Math.PI * 2;
    const x = R * Math.cos(a), z = R * Math.sin(a);
    b.round(x, z, -1.2, base - 0.1, 0.34, 10, lite ? 0.36 : 0.18, 0.03, 10);
    b.round(x, z, -6.5, -1.4, 0.4, 8, 0.4, 0.026, 8);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, base - 0.8, 24), skin.concrete);
    col.position.set(x, (base - 0.8) / 2, z);
    g.add(col);
    // Shell ribs
    const rib: THREE.Vector3[] = [];
    for (let k = 0; k <= 14; k++) rib.push(new THREE.Vector3(...pt(min + ((max - min) * k) / 14, a + Math.PI / COLS, sr + 0.03)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rib), 22, 0.13, 6), skin.concrete));
  }
  // Foundation ring mat
  for (const y of [-0.9, -1.5])
    for (let i = 0; i < (lite ? 90 : 160); i++) {
      const a = (i / (lite ? 90 : 160)) * Math.PI * 2;
      b.bar([(R - 1.6) * Math.cos(a), y, (R - 1.6) * Math.sin(a)], [(R + 1.6) * Math.cos(a), y, (R + 1.6) * Math.sin(a)], 0.026, 2);
    }
  for (const y of [-0.9, -1.5])
    for (let r = R - 1.5; r <= R + 1.6; r += 0.5) {
      const p: V[] = [];
      for (let i = 0; i < 64; i++) p.push([r * Math.cos((i / 64) * Math.PI * 2), y, r * Math.sin((i / 64) * Math.PI * 2)]);
      b.loop(p, 0.026, 2);
    }

  const shell = new THREE.Mesh(new THREE.SphereGeometry(sr, 96, 32, 0, Math.PI * 2, min, max - min), skin.concrete);
  shell.position.y = cy;
  const ringProf = [[R - 0.45, -0.95], [R + 0.65, -0.95], [R + 0.65, 0.1], [R - 0.1, 0.22]].map(([r, y]) => new THREE.Vector2(r, base + y));
  const ring = new THREE.Mesh(new THREE.LatheGeometry(ringProf, 96), skin.concrete);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R - 1.1, R - 1.1, base - 0.7, 72, 1), skin.glass);
  wall.position.y = (base - 0.7) / 2;
  const oc = Math.sin(min) * sr;
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(oc * 0.92, oc * 0.92, 0.9, 40), skin.glass);
  lantern.position.y = base + rise + 0.1;
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(oc * 1.12, oc * 1.12, 0.16, 48), skin.concrete);
  lid.position.y = base + rise + 0.6;
  g.add(shell, ring, wall, lantern, lid);
  [0, 1, 2].forEach((i) => {
    const step = new THREE.Mesh(new THREE.CylinderGeometry(R + 2.6 - i * 0.55, R + 2.6 - i * 0.55, 0.16, 96), skin.concrete);
    step.position.y = 0.08 + i * 0.16;
    g.add(step);
  });
  return { cage: b.build(mat), skin: shadow(g) };
}
