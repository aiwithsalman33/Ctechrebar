import * as THREE from "three";
import { RibbedBar, type BarSize } from "./bar";
import { bridge, dome, tower, type SkinMaterials, type Structure } from "./cage";
import { smooth, span, type Frame } from "../timeline";

const FILM = new THREE.Color("#121a36");
const HAZE = new THREE.Color("#d9e2ea");
const HOT = new THREE.Color("#ff6a33");

const VIEW = 10; // world units visible top to bottom in the hero

type Shot = { near: number; far: number; from: number; to: number; dist: number; height: number; target: number; fov: number };
const SHOTS: Shot[] = [
  { near: -6, far: 11, from: 0.42, to: 1.05, dist: 76, height: 8, target: 14, fov: 34 },
  { near: -22, far: 62, from: 1.25, to: 1.75, dist: 38, height: 10.5, target: 2.6, fov: 34 },
  { near: -9, far: 15, from: 0.2, to: 0.95, dist: 43, height: 17, target: 3.2, fov: 34 },
];

export class Engine {
  private renderer: THREE.WebGLRenderer;
  private steelScene = new THREE.Scene();
  private cityScene = new THREE.Scene();
  private heroCam = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
  private cam = new THREE.PerspectiveCamera(34, 1, 1, 260);
  private bar: RibbedBar;
  private barLight = new THREE.PointLight("#ffd2b8", 60, 0, 1.7);
  private barGroup = new THREE.Group();
  private steelGroup = new THREE.Group();
  private grid: THREE.Object3D;
  private structures: (Structure | null)[] = [null, null, null];
  private steelRT: THREE.WebGLRenderTarget;
  private cityRT: THREE.WebGLRenderTarget;
  private quad: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private quadScene = new THREE.Scene();
  private quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private cageMat: THREE.MeshStandardMaterial;
  private skin: SkinMaterials;
  private sun: THREE.DirectionalLight;
  private env: THREE.Texture;
  private w = 1;
  private h = 1;
  private ptr = new THREE.Vector2(0.72, 0.4);
  private ptrTo = new THREE.Vector2(0.72, 0.4);
  private lens = 0;
  private time = 0;
  private lastPose = "";
  private lastCity = -2;
  /** Intro progress, driven from outside: 0 = straight bar off screen, 1 = bent mark */
  intro = { slide: 1, b1: 0, b2: 0 };
  hasPointer = false;
  /** Pixel ratio steps down on machines that cannot hold 60 fps */
  private ratio = 0;
  private slow = 0;
  private frames = 0;

  constructor(private canvas: HTMLCanvasElement, private opts: { lite: boolean; reduced: boolean }) {
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" }));
    r.outputColorSpace = THREE.LinearSRGBColorSpace; // the composite shader encodes
    r.toneMapping = THREE.NoToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.shadowMap.autoUpdate = false;

    const rt = (mips: boolean) =>
      new THREE.WebGLRenderTarget(4, 4, {
        type: THREE.HalfFloatType,
        samples: 4,
        generateMipmaps: mips,
        minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter,
      });
    this.steelRT = rt(true);
    this.cityRT = rt(false);
    this.env = this.studio();

    /* Steel world */
    this.steelScene.background = FILM;
    this.steelScene.fog = new THREE.Fog(FILM, 40, 130);
    const barMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.78, roughness: 0.41, envMap: this.env, envMapIntensity: 1.2 });
    this.bar = new RibbedBar(barMat, this.barSize(1.6));
    this.barGroup.add(this.bar.mesh, this.barLight);
    const key = new THREE.DirectionalLight("#cfdcff", 1.1);
    key.position.set(-3, 8, 6);
    this.barGroup.add(key);
    this.cageMat = new THREE.MeshStandardMaterial({ metalness: 0.25, roughness: 0.5, envMap: this.env, envMapIntensity: 0.7 });
    this.cageMat.onBeforeCompile = (s) => {
      // Bars glow in their own colour so the cage reads like an exposure
      s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += diffuseColor.rgb * 0.42;");
    };
    this.steelGroup.add(new THREE.HemisphereLight("#9fb2ff", "#3a1d1a", 0.9));
    this.grid = this.makeGrid("#5b74c9", 0.34);
    this.steelGroup.add(this.grid);
    this.steelScene.add(this.barGroup, this.steelGroup);

    /* City world */
    this.cityScene.background = HAZE;
    this.cityScene.fog = new THREE.Fog(HAZE, 62, 150);
    this.cityScene.add(new THREE.HemisphereLight("#eef5ff", "#b9b2a8", 1.55));
    this.sun = new THREE.DirectionalLight("#fff0dc", 2.5);
    this.sun.position.set(30, 44, 26);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(opts.lite ? 1024 : 2048);
    const sc = this.sun.shadow.camera;
    sc.left = sc.bottom = -38;
    sc.right = sc.top = 38;
    sc.far = 130;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    this.sun.shadow.radius = 3;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.2, color: "#22304f" }));
    ground.receiveShadow = true;
    this.cityScene.add(this.sun, ground, this.makeGrid("#485784", 0.16));
    const std = (color: string, rough: number, metal = 0, env = 0.25) =>
      new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, envMap: this.env, envMapIntensity: env, side: THREE.DoubleSide });
    this.skin = {
      concrete: std("#e9ecee", 0.85),
      shade: std("#c5ccd3", 0.9),
      glass: std("#4c6a95", 0.2, 0.5, 0.9),
      road: std("#78818c", 0.95),
    };

    this.quad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        depthTest: false,
        depthWrite: false,
        uniforms: {
          tSteel: { value: this.steelRT.texture },
          tCity: { value: this.cityRT.texture },
          uLine: { value: 1 },
          uPtr: { value: new THREE.Vector2() },
          uLens: { value: 0 },
          uRes: { value: new THREE.Vector2() },
          uTime: { value: 0 },
          uBloom: { value: 1 },
          uHot: { value: HOT },
        },
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",
        fragmentShader: /* glsl */ `
          varying vec2 vUv;
          uniform sampler2D tSteel, tCity;
          uniform float uLine, uLens, uTime, uBloom;
          uniform vec2 uPtr, uRes;
          uniform vec3 uHot;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
          vec3 enc(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1. / 2.4)) - 0.055, step(0.0031308, c)); }
          vec3 soft(vec3 x){ return mix(x, 0.7 + 0.3 * tanh((x - 0.7) / 0.3), step(0.7, x)); }
          vec3 blur(float lod){
            vec2 d = exp2(lod) * 0.75 / uRes;
            return (textureLod(tSteel, vUv + d, lod).rgb + textureLod(tSteel, vUv - d, lod).rgb
              + textureLod(tSteel, vUv + vec2(d.x, -d.y), lod).rgb + textureLod(tSteel, vUv + vec2(-d.x, d.y), lod).rgb) * 0.25;
          }
          void main(){
            float y = 1. - vUv.y;
            float px = 1. / uRes.y;
            vec2 q = vUv - uPtr; q.x *= uRes.x / uRes.y;
            float d = length(q);
            float inLens = uLens > 0.001 ? 1. - smoothstep(uLens - px * 1.5, uLens, d) : 0.;
            // 1 = steel world
            float m = max(1. - smoothstep(uLine - px, uLine + px, y), inLens);
            if (uLine >= 1.) m = 1.;
            if (uLine <= 0.) m = inLens;
            vec3 col = vec3(0.);
            if (m > 0.) {
              vec3 s = texture2D(tSteel, vUv).rgb;
              vec3 base = vec3(0.00605, 0.0103, 0.0369);
              vec3 b = max(blur(2.5) - base * 2., 0.) * 0.22 + max(blur(4.) - base * 2., 0.) * 0.26 + max(blur(5.5) - base * 2., 0.) * 0.2;
              vec2 edge = smoothstep(vec2(0.), vec2(60.), min(gl_FragCoord.xy, uRes - gl_FragCoord.xy));
              s += b * uBloom * edge.x * edge.y;
              // Film falls off toward the corners
              s *= 1. - 0.34 * smoothstep(0.35, 1.05, length((vUv - 0.5) * vec2(1.15, 1.)));
              col += s * m;
            }
            if (m < 1.) col += texture2D(tCity, vUv).rgb * (1. - m);
            float live = step(0.001, uLine) * step(uLine, 0.999);
            float e = abs(y - uLine) * uRes.y;
            col = mix(col, uHot * 1.5, live * (1. - smoothstep(0.6, 2.2, e)));
            col += uHot * live * exp(-e / 46.) * 0.3 * step(y, uLine);
            if (uLens > 0.001) {
              float r = abs(d - uLens) * uRes.y;
              col = mix(col, uHot * 1.4, 1. - smoothstep(0.8, 2.4, r));
            }
            col = enc(soft(col));
            col += (hash(gl_FragCoord.xy + fract(uTime) * 61.) - 0.5) * 0.018;
            gl_FragColor = vec4(col, 1.);
          }`,
      }),
    );
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);
    this.resize();
  }

  /** Softboxes on black, so the ribs catch long clean highlights */
  private studio() {
    const s = new THREE.Scene();
    s.background = new THREE.Color("#0a1024");
    const box = (color: string, power: number, w: number, h: number, p: [number, number, number]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
      m.position.set(...p);
      m.lookAt(0, 0, 0);
      s.add(m);
    };
    box("#dfe8ff", 9, 16, 2.2, [0, 9, 5]);
    box("#ff8a55", 7, 12, 2, [4, -8, 4]);
    box("#6f8cff", 4, 3, 12, [-10, 1, 2]);
    box("#ffffff", 5, 2, 8, [10, 3, 3]);
    const gen = new THREE.PMREMGenerator(this.renderer);
    const tex = gen.fromScene(s, 0.03).texture;
    gen.dispose();
    return tex;
  }

  private makeGrid(color: string, opacity: number) {
    const p: number[] = [];
    for (let i = -60; i <= 60; i += 4) p.push(-60, 0, i, 60, 0, i, i, 0, -60, i, 0, 60);
    const g = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
    l.position.y = 0.01;
    return l;
  }

  private barSize(aspect: number): BarSize {
    const W = VIEW * aspect;
    const narrow = aspect < 0.8;
    const radius = narrow ? 0.15 : 0.23;
    const m = this.barBox(aspect);
    const corner = narrow ? 0.9 : 1.45;
    return {
      radius,
      corner,
      top: W / 2 + 2.5 - (m.left + corner),
      side: m.top - m.bottom - corner * 2,
      bottom: narrow ? W * 0.5 : W * 0.46,
    };
  }
  /** Where the bent bar sits, in hero units. Kept in step with --bar-* in CSS. */
  private barBox(aspect: number) {
    const W = VIEW * aspect;
    if (aspect < 0.8) return { left: -W / 2 + 0.34, top: 3.85, bottom: -4.2 };
    return { left: -W / 2 + 0.62, top: 3.72, bottom: -4.2 };
  }

  resize() {
    const w = this.canvas.clientWidth || 1;
    const h = this.canvas.clientHeight || 1;
    this.w = w;
    this.h = h;
    if (!this.ratio) this.ratio = Math.min(window.devicePixelRatio || 1, this.opts.lite ? 1.5 : 1.75);
    const dpr = this.ratio;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    const W = Math.round(w * dpr);
    const H = Math.round(h * dpr);
    this.steelRT.setSize(W, H);
    this.cityRT.setSize(W, H);
    this.quad.material.uniforms.uRes.value.set(W, H);
    // Dense screens need fewer samples to look just as clean
    this.steelRT.samples = this.cityRT.samples = dpr > 1.3 ? 2 : 4;
    this.heroCam.aspect = this.cam.aspect = w / h;
    this.heroCam.position.z = VIEW / 2 / Math.tan(THREE.MathUtils.degToRad(12));
    this.heroCam.updateProjectionMatrix();
    this.bar.setSize(this.barSize(w / h));
    this.lastPose = "";
  }

  pointer(x: number, y: number) {
    this.ptrTo.set(x / this.w, 1 - y / this.h);
    this.hasPointer = true;
  }

  private get(i: number) {
    if (i < 0) return null;
    let s = this.structures[i];
    if (!s) {
      s = [tower, bridge, dome][i](this.cageMat, this.skin, this.opts.lite);
      this.structures[i] = s;
      s.cage.visible = s.skin.visible = false;
      this.steelGroup.add(s.cage);
      this.cityScene.add(s.skin);
    }
    return s;
  }
  /** Build one structure ahead of time. Returns false when all are ready. */
  warm() {
    const i = this.structures.findIndex((s) => !s);
    if (i < 0) return false;
    this.get(i);
    return true;
  }

  private shoot(i: number, u: number) {
    const s = SHOTS[i];
    const narrow = this.w / this.h < 0.8;
    const k = this.opts.reduced ? 0.5 : u;
    const a = THREE.MathUtils.lerp(s.from, s.to, k);
    const dist = s.dist * (narrow ? [1.85, 2, 2.3][i] : 1);
    const c = this.cam;
    c.fov = s.fov;
    c.position.set(Math.sin(a) * dist, s.height * (narrow ? [1.6, 1.7, 2.3][i] : 1), Math.cos(a) * dist);
    c.lookAt(0, s.target, 0);
    // Keep the structure clear of the caption
    if (narrow) c.setViewOffset(this.w, this.h, 0, this.h * 0.2, this.w, this.h);
    else c.setViewOffset(this.w, this.h, -this.w * (i === 0 ? 0.2 : 0.17), 0, this.w, this.h);
    c.updateProjectionMatrix();
  }

  private poseBar(f: Frame) {
    const aspect = this.w / this.h;
    const box = this.barBox(aspect);
    const size = this.barSize(aspect);
    const e = this.opts.reduced ? (f.exit > 0.5 ? 1 : 0) : f.exit;
    const un2 = smooth(span(e, 0, 0.4));
    const un1 = smooth(span(e, 0.08, 0.62));
    const turn = smooth(span(e, 0.05, 1));
    const bend1 = this.intro.b1 * (1 - un1);
    const bend2 = this.intro.b2 * (1 - un2);
    const drift = this.opts.reduced ? 0 : Math.max(0, f.t - 0.75);
    const lerp = THREE.MathUtils.lerp;
    const pose = {
      bend1,
      bend2,
      heading: Math.PI * (1 + turn * 0.5),
      anchor: [lerp(box.left + size.corner, aspect < 0.8 ? -aspect * 5 + 0.9 : 0, turn), lerp(box.top, 2 - drift * 1.4, turn)] as [number, number],
      slide: -this.intro.slide * (VIEW * aspect + 4) * 1.6,
      spin: drift * 1.3,
    };
    const id = JSON.stringify(pose, (_, v) => (typeof v === "number" ? Math.round(v * 2e3) : v));
    if (id !== this.lastPose) {
      this.lastPose = id;
      this.bar.pose(pose);
    }
    const x = (this.ptr.x - 0.5) * VIEW * aspect;
    const y = (this.ptr.y - 0.5) * VIEW;
    const idle = this.hasPointer || this.opts.reduced ? 0 : 1;
    this.barLight.position.set(x + idle * Math.sin(this.time * 0.5) * 3.2, y + idle * Math.cos(this.time * 0.37) * 1.6, 2.1);
  }

  /** Watch real frame times and trade resolution for smoothness when needed */
  private adapt(dt: number) {
    if (document.hidden || dt >= 0.05) return;
    this.frames++;
    this.slow += dt;
    if (this.frames < 45) return;
    const avg = this.slow / this.frames;
    this.frames = this.slow = 0;
    if (avg > 0.0195 && this.ratio > 0.85) {
      this.ratio = Math.max(0.85, this.ratio * 0.84);
      this.resize();
    }
  }

  /** Only draw the part of a world that is on screen */
  private clip(rt: THREE.WebGLRenderTarget, from: number, to: number) {
    const H = rt.height;
    const y0 = Math.max(0, Math.floor((1 - to) * H) - 70);
    const y1 = Math.min(H, Math.ceil((1 - from) * H) + 4);
    rt.scissor.set(0, y0, rt.width, y1 - y0);
    rt.scissorTest = true;
  }

  render(f: Frame, dt: number) {
    this.adapt(dt);
    this.time += dt;
    const ease = 1 - Math.exp(-dt * 9);
    this.ptr.lerp(this.ptrTo, ease);
    const wantLens = f.lens && this.hasPointer && !this.opts.lite ? 0.17 : 0;
    this.lens += (wantLens - this.lens) * ease;
    if (this.lens < 0.002) this.lens = 0;

    const r = this.renderer;
    const needSteel = f.line > 0 || this.lens > 0;
    const needCity = f.line < 1;

    this.structures.forEach((s, i) => {
      if (!s) return;
      s.cage.visible = i === f.steel;
      s.skin.visible = i === f.city;
    });
    if (needSteel) {
      const isBar = f.steel < 0;
      this.barGroup.visible = isBar;
      this.steelGroup.visible = !isBar;
      if (isBar) this.poseBar(f);
      else {
        this.get(f.steel)!.cage.visible = true;
        this.shoot(f.steel, f.steelU);
      }
      if (f.steel >= 0) {
        // Fog wraps tightly round the cage so the far side falls away
        const s = SHOTS[f.steel];
        const d = this.cam.position.length();
        const fog = this.steelScene.fog as THREE.Fog;
        fog.near = d + s.near;
        fog.far = d + s.far;
      }
      this.clip(this.steelRT, 0, this.lens > 0 ? 1 : f.line);
      r.setRenderTarget(this.steelRT);
      r.render(this.steelScene, isBar ? this.heroCam : this.cam);
    }
    if (needCity) {
      this.get(f.city)!.skin.visible = true;
      this.shoot(f.city, f.cityU);
      if (this.lastCity !== f.city) {
        this.lastCity = f.city;
        r.shadowMap.needsUpdate = true;
      }
      const fog = this.cityScene.fog as THREE.Fog;
      fog.near = this.cam.position.length() + 6;
      fog.far = fog.near + 85;
      this.clip(this.cityRT, f.line, 1);
      r.setRenderTarget(this.cityRT);
      r.render(this.cityScene, this.cam);
    }
    const u = this.quad.material.uniforms;
    u.uLine.value = f.line;
    u.uPtr.value.copy(this.ptr);
    u.uLens.value = this.lens;
    u.uTime.value = this.opts.reduced ? 0 : this.time;
    u.uBloom.value = f.steel < 0 ? 0.2 : 0.62;
    r.setRenderTarget(null);
    r.render(this.quadScene, this.quadCam);
  }

  dispose() {
    const drop = (o: THREE.Object3D) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      (Array.isArray(m.material) ? m.material : m.material ? [m.material] : []).forEach((x) => x.dispose());
      if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose();
    };
    [this.steelScene, this.cityScene, this.quadScene].forEach((s) => s.traverse(drop));
    this.env.dispose();
    this.steelRT.dispose();
    this.cityRT.dispose();
    this.renderer.dispose();
  }
}
