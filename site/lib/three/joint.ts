import * as THREE from "three";
import { CageBuilder } from "./cage";

/** A column, four beams and a slab edge meeting in one place. Drag to turn it. */
export class Joint {
  private r: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(30, 1, 1, 80);
  private conc = new THREE.Group();
  private concMat = new THREE.MeshStandardMaterial({ color: "#c9d4e6", roughness: 0.9, transparent: true, opacity: 0, depthWrite: false });
  private edgeMat = new THREE.LineBasicMaterial({ color: "#8fa5e6", transparent: true, opacity: 0.5 });
  private turn = 0.7;
  private turnTo = 0.7;
  private tilt = 0.42;
  private tiltTo = 0.42;
  private solid = 0;
  solidTo = 0;
  idle = true;

  constructor(private canvas: HTMLCanvasElement, private still: boolean) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    const b = new CageBuilder();
    const c = 0.82;
    // Column
    for (let i = 0; i < 5; i++)
      for (let k = 0; k < 5; k++) {
        if (i % 4 && k % 4) continue;
        b.bar([-c + (i * c) / 2, -5, -c + (k * c) / 2], [-c + (i * c) / 2, 5, -c + (k * c) / 2], 0.062, 0);
      }
    const e = c + 0.1;
    for (let y = -4.9; y <= 4.9; y += Math.abs(y) < 1.4 ? 0.3 : 0.48) {
      b.loop([[-e, y, -e], [e, y, -e], [e, y, e], [-e, y, e]], 0.03, 1);
      b.loop([[0, y + 0.06, -e], [e, y + 0.06, 0], [0, y + 0.06, e], [-e, y + 0.06, 0]], 0.026, 1);
    }
    // Beams in both directions, one set passing over the other
    const beam = (axis: 0 | 1, lift: number) => {
      const p = (along: number, y: number, side: number): [number, number, number] => (axis ? [side, y, along] : [along, y, side]);
      for (const z of [-0.46, -0.155, 0.155, 0.46]) {
        b.bar(p(-5.6, 0.92 + lift, z), p(5.6, 0.92 + lift, z), 0.056, 0);
        b.bar(p(-5.6, -0.98 + lift, z), p(5.6, -0.98 + lift, z), 0.056, 0);
      }
      for (const z of [-0.5, 0.5]) b.bar(p(-5.6, lift, z), p(5.6, lift, z), 0.03, 0);
      for (let a = 1.25; a < 5.6; a += a < 3 ? 0.28 : 0.42)
        for (const d of [a, -a]) b.loop([p(d, 1 + lift, -0.56), p(d, 1 + lift, 0.56), p(d, -1.06 + lift, 0.56), p(d, -1.06 + lift, -0.56)], 0.028, 1);
    };
    beam(0, 0);
    beam(1, -0.13);
    // Slab mat
    for (let x = -5.4; x <= 5.4; x += 0.6) {
      b.bar([x, 1.12, -5.4], [x, 1.12, 5.4], 0.02, 2);
      b.bar([-5.4, 1.16, x], [5.4, 1.16, x], 0.02, 2);
    }
    const mat = new THREE.MeshStandardMaterial({ metalness: 0.2, roughness: 0.55 });
    mat.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += diffuseColor.rgb * 0.3;");
    };
    this.scene.add(b.build(mat));
    const block = (w: number, h: number, d: number, y: number) => {
      const g = new THREE.BoxGeometry(w, h, d);
      const m = new THREE.Mesh(g, this.concMat);
      const l = new THREE.LineSegments(new THREE.EdgesGeometry(g), this.edgeMat);
      m.position.y = l.position.y = y;
      this.conc.add(m, l);
    };
    block(2.2, 10, 2.2, 0);
    block(11.2, 2.3, 1.36, -0.03);
    block(1.36, 2.3, 11.2, -0.03);
    this.scene.add(this.conc, new THREE.HemisphereLight("#cdd8ff", "#4a2a22", 1.5));
    const key = new THREE.DirectionalLight("#ffffff", 2.4);
    key.position.set(6, 10, 8);
    this.scene.add(key);
    this.scene.fog = new THREE.Fog("#121a36", 20, 36);
    this.resize();
  }
  resize() {
    const w = this.canvas.clientWidth || 1;
    const h = this.canvas.clientHeight || 1;
    this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    this.r.setSize(w, h, false);
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
  }
  drag(dx: number, dy: number) {
    this.idle = false;
    this.turnTo -= dx * 0.008;
    this.tiltTo = Math.min(1.2, Math.max(-0.35, this.tiltTo + dy * 0.005));
  }
  render(dt: number) {
    if (this.idle && !this.still) this.turnTo += dt * 0.16;
    const k = this.still ? 1 : 1 - Math.exp(-dt * 8);
    this.turn += (this.turnTo - this.turn) * k;
    this.tilt += (this.tiltTo - this.tilt) * k;
    this.solid += (this.solidTo - this.solid) * k;
    this.concMat.opacity = this.solid;
    this.concMat.depthWrite = this.solid > 0.9;
    this.edgeMat.opacity = 0.4 + this.solid * 0.6;
    const d = this.cam.aspect < 0.9 ? 26 : 16.5;
    const f = this.scene.fog as THREE.Fog;
    f.near = d - 1;
    f.far = d + 13;
    this.cam.position.set(Math.sin(this.turn) * Math.cos(this.tilt) * d, Math.sin(this.tilt) * d, Math.cos(this.turn) * Math.cos(this.tilt) * d);
    this.cam.lookAt(0, 0, 0);
    this.r.render(this.scene, this.cam);
  }
  dispose() {
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      if (m.material) (m.material as THREE.Material).dispose();
    });
    this.r.dispose();
  }
}
