/* The EQIP "estate" WebGL scene: a particle network that morphs between four
   states (clusters → scatter → layered rings → torus) as the page scrolls.
   Ported from the version 1 site to plain three.js. */
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  LineSegments,
  MathUtils,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three';

export type SceneTarget = { state: number; x: number; tilt: number; scale: number; opacity: number; scan: number };

const MORPH = /* glsl */ `
  uniform float uState;
  uniform float uTime;
  float ease(float t) { return t * t * (3.0 - 2.0 * t); }
  vec3 morph(vec3 a, vec3 b, vec3 c, vec3 d, float seed) {
    float lag = seed * 0.35;
    float t0 = ease(clamp((uState - 0.0 - lag) / 0.65, 0.0, 1.0));
    float t1 = ease(clamp((uState - 1.0 - lag) / 0.65, 0.0, 1.0));
    float t2 = ease(clamp((uState - 2.0 - lag) / 0.65, 0.0, 1.0));
    vec3 p = mix(a, b, t0);
    p = mix(p, c, t1);
    p = mix(p, d, t2);
    float chaos = 1.0 - clamp(abs(uState - 1.0), 0.0, 1.0);
    float amp = 0.022 + chaos * 0.2;
    p += amp * vec3(
      sin(uTime * 0.6 + seed * 61.0),
      cos(uTime * 0.5 + seed * 37.0),
      sin(uTime * 0.45 + seed * 23.0)
    );
    return p;
  }
`;

const NODE_VERT = /* glsl */ `
  ${MORPH}
  attribute vec3 p0; attribute vec3 p1; attribute vec3 p2; attribute vec3 p3;
  attribute float aSeed; attribute float aSize; attribute float aSignal;
  uniform float uPR; uniform float uSize; uniform float uOpacity;
  uniform float uScanX; uniform float uScan;
  uniform vec3 uBase; uniform vec3 uSignal;
  varying vec3 vColor; varying float vAlpha;
  void main() {
    vec3 pos = morph(p0, p1, p2, p3, aSeed);
    vec4 world = modelMatrix * vec4(pos, 1.0);
    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    float hit = (1.0 - smoothstep(0.0, 0.55, abs(world.x - uScanX))) * uScan;
    float twinkle = 0.78 + 0.22 * sin(uTime * 1.6 + aSeed * 90.0);
    gl_PointSize = uSize * aSize * uPR * (7.0 / depth) * (1.0 + hit * 0.9);
    vColor = mix(uBase, uSignal, clamp(aSignal + hit, 0.0, 1.0));
    float fog = smoothstep(15.0, 6.0, depth);
    vAlpha = uOpacity * fog * twinkle * (0.66 + 0.34 * aSignal + hit * 0.9);
  }
`;

const NODE_FRAG = /* glsl */ `
  varying vec3 vColor; varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = pow(1.0 - d * 2.0, 1.7);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

const EDGE_VERT = /* glsl */ `
  ${MORPH}
  attribute vec3 p0; attribute vec3 p1; attribute vec3 p2; attribute vec3 p3;
  attribute vec3 q0; attribute vec3 q1; attribute vec3 q2; attribute vec3 q3;
  attribute float aSeed; attribute float aSeedB; attribute float aLong;
  uniform float uOpacity; uniform float uEdge; uniform float uLongAlpha;
  varying float vAlpha; varying float vLong;
  void main() {
    vec3 a = morph(p0, p1, p2, p3, aSeed);
    vec3 b = morph(q0, q1, q2, q3, aSeedB);
    float len = distance(a, b);
    float near = 1.0 - smoothstep(0.32, 0.85, len);
    vec4 mv = modelViewMatrix * vec4(a, 1.0);
    vAlpha = uOpacity * mix(uEdge * near, uLongAlpha, aLong) * smoothstep(15.0, 6.0, -mv.z);
    vLong = aLong;
    gl_Position = projectionMatrix * mv;
  }
`;

const EDGE_FRAG = /* glsl */ `
  uniform vec3 uLine; uniform vec3 uSignal;
  varying float vAlpha; varying float vLong;
  void main() { gl_FragColor = vec4(mix(uLine, uSignal, vLong * 0.7), vAlpha); }
`;

const PULSE_VERT = /* glsl */ `
  ${MORPH}
  attribute vec3 p0; attribute vec3 p1; attribute vec3 p2; attribute vec3 p3;
  attribute vec3 q0; attribute vec3 q1; attribute vec3 q2; attribute vec3 q3;
  attribute float aSeed; attribute float aSeedB; attribute float aLong;
  attribute float aOffset; attribute float aSpeed;
  uniform float uPR; uniform float uSize; uniform float uOpacity; uniform float uPulse;
  varying float vAlpha;
  void main() {
    vec3 a = morph(p0, p1, p2, p3, aSeed);
    vec3 b = morph(q0, q1, q2, q3, aSeedB);
    float ph = fract(uTime * aSpeed + aOffset);
    vec3 pos = mix(a, b, ph);
    float near = mix(1.0 - smoothstep(0.32, 0.85, distance(a, b)), 1.0, aLong);
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    gl_PointSize = uSize * uPR * (7.0 / depth);
    vAlpha = uOpacity * uPulse * near * sin(ph * 3.14159) * smoothstep(15.0, 6.0, depth);
  }
`;

const PULSE_FRAG = /* glsl */ `
  uniform vec3 uTrace;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = pow(1.0 - d * 2.0, 2.2);
    gl_FragColor = vec4(uTrace, a * vAlpha);
  }
`;

const CLUSTERS = 14;

export class EstateScene {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(40, 1, 0.1, 100);
  private group = new Group();
  private uniforms: Record<string, { value: number | Color }>;
  private current: SceneTarget;
  private pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  private reduced: boolean;
  private raf = 0;
  private last = 0;
  private time = 0;
  private spin = 0;
  private halfW = 5;
  private baseScale = 1;
  private disposables: { dispose(): void }[] = [];

  constructor(canvas: HTMLCanvasElement, private getTarget: () => SceneTarget) {
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0, 0);
    this.camera.position.set(0, 0, 9);
    this.scene.add(this.group);
    this.current = { ...getTarget(), opacity: 0 };
    const pr = Math.min(window.devicePixelRatio || 1, 2);
    this.uniforms = {
      uState: { value: this.current.state },
      uTime: { value: 0 },
      uPR: { value: pr },
      uSize: { value: 6.2 },
      uOpacity: { value: 0 },
      uScanX: { value: -20 },
      uScan: { value: 0 },
      uBase: { value: new Color('#CFC8BA') },
      uSignal: { value: new Color('#38BDF8') },
      uTrace: { value: new Color('#00E8FF') },
      uLine: { value: new Color('#9AA8BD') },
      uEdge: { value: 0.42 },
      uLongAlpha: { value: 0.13 },
      uPulse: { value: this.reduced ? 0 : 1 },
    };
    this.build(window.innerWidth < 900 ? 950 : 1700);
    this.resize();
    window.addEventListener('resize', this.resize);
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    this.loop(performance.now());
  }

  private onPointer = (e: PointerEvent) => {
    this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };

  private resize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.halfW = Math.tan((this.camera.fov / 2) * MathUtils.DEG2RAD) * this.camera.position.z * this.camera.aspect;
    this.baseScale = Math.min(1, Math.max(0.5, this.camera.aspect / 1.45));
  };

  private loop = (now: number) => {
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(this.last ? (now - this.last) / 1000 : 0, 0.05);
    this.last = now;
    const speed = this.reduced ? 0.15 : 1;
    this.time += dt * speed;

    const t = this.getTarget(), c = this.current;
    const kState = 1 - Math.exp(-1.7 * dt), k = 1 - Math.exp(-2.6 * dt);
    c.state += (t.state - c.state) * kState;
    c.x += (t.x - c.x) * k;
    c.tilt += (t.tilt - c.tilt) * k;
    c.scale += (t.scale - c.scale) * k;
    c.opacity += (t.opacity - c.opacity) * (1 - Math.exp(-1.8 * dt));
    c.scan += (t.scan - c.scan) * k;

    const kp = 1 - Math.exp(-2.2 * dt);
    this.pointer.sx += (this.pointer.x - this.pointer.sx) * kp;
    this.pointer.sy += (this.pointer.y - this.pointer.sy) * kp;
    this.spin += 0.065 * dt * speed;

    const s = c.scale * this.baseScale;
    this.group.rotation.set(c.tilt + 0.12 * this.pointer.sy, this.spin + 0.32 * this.pointer.sx, 0);
    this.group.position.x = c.x * this.halfW;
    this.group.scale.setScalar(s);

    const sweep = (this.time % 7.5) / 7.5;
    const u = this.uniforms;
    u.uTime.value = this.time;
    u.uState.value = c.state;
    u.uOpacity.value = c.opacity;
    u.uScan.value = c.scan;
    u.uScanX.value = this.group.position.x + (2.4 * sweep - 1.2) * 3.6 * s;
    this.renderer.render(this.scene, this.camera);
  };

  private build(count: number) {
    // Deterministic PRNG (mulberry32) so the network looks the same on every load.
    let seed = 0x1352905;
    const rand = () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };

    // Cluster centres on a Fibonacci sphere.
    const centres: Vector3[] = [];
    for (let i = 0; i < CLUSTERS; i++) {
      const y = 1 - ((i + 0.5) / CLUSTERS) * 2, r = Math.sqrt(1 - y * y), a = 2.399963 * i;
      centres.push(new Vector3(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(2));
    }
    const radii = centres.map(() => 0.32 + 0.28 * rand());
    const layers: number[][] = [[], [], [], []];
    for (let i = 0; i < CLUSTERS; i++) layers[i % 4].push(i);

    const pos = [0, 1, 2, 3].map(() => new Float32Array(3 * count));
    const seeds = new Float32Array(count), sizes = new Float32Array(count), signal = new Float32Array(count);
    const members: number[][] = Array.from({ length: CLUSTERS }, () => []);
    const clustered = Math.floor(0.86 * count);
    const onSphere = () => { const y = 2 * rand() - 1, t = rand() * Math.PI * 2, r = Math.sqrt(1 - y * y); return [r * Math.cos(t), y, r * Math.sin(t)]; };
    const torus = (u: number, v: number, r: number, R = 2.5) => [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)];
    const put = (arr: Float32Array, i: number, p: number[]) => { arr[3 * i] = p[0]; arr[3 * i + 1] = p[1]; arr[3 * i + 2] = p[2]; };

    for (let i = 0; i < count; i++) {
      seeds[i] = rand();
      put(pos[1], i, [(2 * rand() - 1) * 7.8, (2 * rand() - 1) * 4.4, (2 * rand() - 1) * 4.6]);
      if (i < clustered) {
        const c = i % CLUSTERS; members[c].push(i);
        const rad = radii[c], dir = onSphere(), d = rad * Math.pow(rand(), 0.75);
        const off = [dir[0] * d, dir[1] * d, dir[2] * d], ctr = centres[c];
        put(pos[0], i, [ctr.x + off[0], ctr.y + off[1], ctr.z + off[2]]);
        const layer = c % 4, ring = layers[layer], idx = ring.indexOf(c);
        const a0 = (idx / ring.length) * Math.PI * 2 + 0.1, a1 = ((idx + 1) / ring.length) * Math.PI * 2 - 0.1;
        const rr = 0.6 + (Math.round(6 * clamp01((off[0] / rad + 1) / 2)) / 6) * 2.3;
        const ang = a0 + (Math.round(12 * clamp01((off[2] / rad + 1) / 2)) / 12) * (a1 - a0);
        put(pos[2], i, [Math.cos(ang) * rr + (rand() - 0.5) * 0.03, (layer - 1.5) * 0.95 + 0.04 * off[1], Math.sin(ang) * rr + (rand() - 0.5) * 0.03]);
        const u = ((c + 0.5) / CLUSTERS + (off[0] / rad) * 0.03) * Math.PI * 2, v = Math.atan2(off[1], off[2]);
        put(pos[3], i, torus(u, v, 0.1 + (d / rad) * 0.42));
        sizes[i] = 0.55 + 0.75 * rand();
        signal[i] = rand() < 0.05 ? 1 : 0;
      } else {
        const dir = onSphere(), r = 2.4 + 0.5 * rand();
        put(pos[0], i, [dir[0] * r, dir[1] * r, dir[2] * r]);
        const layer = Math.floor(4 * rand()), a = rand() * Math.PI * 2;
        put(pos[2], i, [3.05 * Math.cos(a), (layer - 1.5) * 0.95, 3.05 * Math.sin(a)]);
        put(pos[3], i, torus(rand() * Math.PI * 2, rand() * Math.PI * 2, 0.45 + 0.75 * rand()));
        sizes[i] = 0.4 + 0.45 * rand();
        signal[i] = rand() < 0.03 ? 1 : 0;
      }
    }
    const hubs = members.map((m) => m[0]);
    hubs.forEach((h) => { sizes[h] = 2.6; signal[h] = 1; });

    // Edges: two nearest neighbours inside each cluster, plus long links between hubs.
    const edges: [number, number, number][] = [];
    const seen = new Set<number>();
    const link = (a: number, b: number, long: number) => {
      const key = a < b ? a * count + b : b * count + a;
      if (a === b || seen.has(key)) return;
      seen.add(key); edges.push([a, b, long]);
    };
    const p0 = pos[0];
    const dist2 = (a: number, b: number) => {
      const dx = p0[3 * a] - p0[3 * b], dy = p0[3 * a + 1] - p0[3 * b + 1], dz = p0[3 * a + 2] - p0[3 * b + 2];
      return dx * dx + dy * dy + dz * dz;
    };
    for (const group of members) for (const a of group) {
      let n1 = -1, n2 = -1, d1 = Infinity, d2 = Infinity;
      for (const b of group) {
        if (b === a) continue;
        const d = dist2(a, b);
        if (d < d1) { d2 = d1; n2 = n1; d1 = d; n1 = b; } else if (d < d2) { d2 = d; n2 = b; }
      }
      if (n1 >= 0) link(a, n1, 0);
      if (n2 >= 0) link(a, n2, 0);
    }
    hubs.forEach((h, k) => { for (let j = 0; j < 2; j++) link(h, hubs[(k + 1 + Math.floor(13 * rand())) % CLUSTERS], 1); });

    const matBase = { transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: this.uniforms };

    // Nodes
    const nodeGeo = new BufferGeometry();
    nodeGeo.setAttribute('position', new BufferAttribute(pos[0], 3));
    pos.forEach((p, k) => nodeGeo.setAttribute(`p${k}`, new BufferAttribute(p, 3)));
    nodeGeo.setAttribute('aSeed', new BufferAttribute(seeds, 1));
    nodeGeo.setAttribute('aSize', new BufferAttribute(sizes, 1));
    nodeGeo.setAttribute('aSignal', new BufferAttribute(signal, 1));
    const nodeMat = new ShaderMaterial({ ...matBase, vertexShader: NODE_VERT, fragmentShader: NODE_FRAG });
    const nodes = new Points(nodeGeo, nodeMat);
    nodes.frustumCulled = false;

    // Pair geometry helper (each vertex knows both endpoints in all four states)
    const pairGeo = (pairs: number[][]) => {
      const n = pairs.length;
      const A = [0, 1, 2, 3].map(() => new Float32Array(3 * n)), B = [0, 1, 2, 3].map(() => new Float32Array(3 * n));
      const sa = new Float32Array(n), sb = new Float32Array(n);
      pairs.forEach(([a, b], i) => {
        for (let k = 0; k < 4; k++) { A[k].set(pos[k].subarray(3 * a, 3 * a + 3), 3 * i); B[k].set(pos[k].subarray(3 * b, 3 * b + 3), 3 * i); }
        sa[i] = seeds[a]; sb[i] = seeds[b];
      });
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(A[0], 3));
      for (let k = 0; k < 4; k++) { g.setAttribute(`p${k}`, new BufferAttribute(A[k], 3)); g.setAttribute(`q${k}`, new BufferAttribute(B[k], 3)); }
      g.setAttribute('aSeed', new BufferAttribute(sa, 1));
      g.setAttribute('aSeedB', new BufferAttribute(sb, 1));
      return g;
    };

    // Edges as line segments (both directions so each vertex morphs to its partner)
    const segs: number[][] = [], longs: number[] = [];
    edges.forEach(([a, b, l]) => { segs.push([a, b], [b, a]); longs.push(l, l); });
    const edgeGeo = pairGeo(segs);
    edgeGeo.setAttribute('aLong', new BufferAttribute(new Float32Array(longs), 1));
    const edgeMat = new ShaderMaterial({ ...matBase, vertexShader: EDGE_VERT, fragmentShader: EDGE_FRAG });
    const lines = new LineSegments(edgeGeo, edgeMat);
    lines.frustumCulled = false;

    // Pulses travelling along edges
    const longEdges = edges.filter((e) => e[2] === 1), shortEdges = edges.filter((e) => e[2] === 0);
    const pulseCount = window.innerWidth < 900 ? 90 : 180;
    const pulsePairs: number[][] = [];
    const pLong = new Float32Array(pulseCount), pOffset = new Float32Array(pulseCount), pSpeed = new Float32Array(pulseCount);
    for (let i = 0; i < pulseCount; i++) {
      const isLong = rand() < 0.4 && longEdges.length > 0;
      const pool = isLong ? longEdges : shortEdges;
      const [a, b] = pool[Math.floor(rand() * pool.length)];
      pulsePairs.push(rand() < 0.5 ? [a, b] : [b, a]);
      pLong[i] = isLong ? 1 : 0;
      pOffset[i] = rand();
      pSpeed[i] = isLong ? 0.07 + 0.08 * rand() : 0.25 + 0.35 * rand();
    }
    const pulseGeo = pairGeo(pulsePairs);
    pulseGeo.setAttribute('aLong', new BufferAttribute(pLong, 1));
    pulseGeo.setAttribute('aOffset', new BufferAttribute(pOffset, 1));
    pulseGeo.setAttribute('aSpeed', new BufferAttribute(pSpeed, 1));
    const pulseMat = new ShaderMaterial({ ...matBase, uniforms: { ...this.uniforms, uSize: { value: 11 } }, vertexShader: PULSE_VERT, fragmentShader: PULSE_FRAG });
    const pulses = new Points(pulseGeo, pulseMat);
    pulses.frustumCulled = false;

    this.group.add(lines, nodes, pulses);
    this.disposables.push(nodeGeo, nodeMat, edgeGeo, edgeMat, pulseGeo, pulseMat);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('pointermove', this.onPointer);
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
  }
}

function clamp01(v: number) { return Math.min(1, Math.max(0, v)); }
