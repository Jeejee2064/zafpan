// Build-time geometry for the decorative backdrops (pure functions, no deps).
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

/* ───────────── Topographic contours (marching squares on a hill field) ───────────── */
type Hill = [number, number, number, number]; // x, y, radius, height

function smoothPath(pts: [number, number][], closed: boolean) {
  if (pts.length < 3) return "";
  const mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const n = pts.length;
  let d = "";
  if (closed) {
    const s = mid(pts[n - 1], pts[0]);
    d = `M${f1(s[0])} ${f1(s[1])}`;
    for (let i = 0; i < n; i++) {
      const m = mid(pts[i], pts[(i + 1) % n]);
      d += `Q${f1(pts[i][0])} ${f1(pts[i][1])} ${f1(m[0])} ${f1(m[1])}`;
    }
    return d + "Z";
  }
  d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 1; i < n - 1; i++) {
    const m = mid(pts[i], pts[i + 1]);
    d += `Q${f1(pts[i][0])} ${f1(pts[i][1])} ${f1(m[0])} ${f1(m[1])}`;
  }
  const l = pts[n - 1];
  return d + `L${f1(l[0])} ${f1(l[1])}`;
}

export function topoContours(hills: Hill[], opts: { size?: number; grid?: number; levels?: number[] } = {}) {
  const S = opts.size ?? 600;
  const G = opts.grid ?? 64;
  const levels = opts.levels ?? [0.12, 0.22, 0.32, 0.42, 0.52, 0.62, 0.74, 0.86, 0.98, 1.1];
  const cell = S / G;
  const field = (x: number, y: number) => {
    let v = 0;
    for (const [hx, hy, r, h] of hills) {
      const dx = (x - hx) / r, dy = (y - hy) / r;
      v += h * Math.exp(-(dx * dx + dy * dy));
    }
    // gentle ridges so the lines never look like perfect blobs
    return v + 0.05 * Math.sin(x / 47 + y / 83) + 0.04 * Math.sin(y / 31 - x / 71);
  };
  const val: number[][] = [];
  for (let j = 0; j <= G; j++) { val[j] = []; for (let i = 0; i <= G; i++) val[j][i] = field(i * cell, j * cell); }

  let all = "";
  for (const L of levels) {
    // edge ids: h(i,j) between (i,j)-(i+1,j); v(i,j) between (i,j)-(i,j+1)
    const pos = new Map<string, [number, number]>();
    const adj = new Map<string, string[]>();
    const link = (a: string, b: string) => { (adj.get(a) ?? adj.set(a, []).get(a)!).push(b); (adj.get(b) ?? adj.set(b, []).get(b)!).push(a); };
    const hEdge = (i: number, j: number) => {
      const id = `h${i},${j}`;
      if (!pos.has(id)) { const a = val[j][i], b = val[j][i + 1]; pos.set(id, [(i + (L - a) / (b - a)) * cell, j * cell]); }
      return id;
    };
    const vEdge = (i: number, j: number) => {
      const id = `v${i},${j}`;
      if (!pos.has(id)) { const a = val[j][i], b = val[j + 1][i]; pos.set(id, [i * cell, (j + (L - a) / (b - a)) * cell]); }
      return id;
    };
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      const a = val[j][i] >= L, b = val[j][i + 1] >= L, c = val[j + 1][i + 1] >= L, d = val[j + 1][i] >= L;
      const code = (a ? 8 : 0) | (b ? 4 : 0) | (c ? 2 : 0) | (d ? 1 : 0);
      const T = () => hEdge(i, j), R = () => vEdge(i + 1, j), B = () => hEdge(i, j + 1), Lf = () => vEdge(i, j);
      switch (code) {
        case 1: case 14: link(Lf(), B()); break;
        case 2: case 13: link(B(), R()); break;
        case 3: case 12: link(Lf(), R()); break;
        case 4: case 11: link(T(), R()); break;
        case 6: case 9: link(T(), B()); break;
        case 7: case 8: link(T(), Lf()); break;
        case 5: link(T(), Lf()); link(B(), R()); break;
        case 10: link(T(), R()); link(Lf(), B()); break;
      }
    }
    const seen = new Set<string>();
    const walk = (start: string) => {
      const chain = [start]; seen.add(start);
      let prev = "", cur = start;
      for (;;) {
        const nxt = (adj.get(cur) ?? []).find((n) => n !== prev && !seen.has(n));
        if (!nxt) break;
        seen.add(nxt); chain.push(nxt); prev = cur; cur = nxt;
      }
      return chain;
    };
    // open chains first (start at ids with a single neighbour), then closed loops
    for (const [id, ns] of adj) if (ns.length === 1 && !seen.has(id)) {
      const ch = walk(id);
      if (ch.length > 3) all += smoothPath(ch.map((k) => pos.get(k)!), false);
    }
    for (const id of adj.keys()) if (!seen.has(id)) {
      const ch = walk(id);
      if (ch.length > 4) all += smoothPath(ch.map((k) => pos.get(k)!), true);
    }
  }
  return all;
}

/* ───────────── Isthmus of Panama, dot-matrix ───────────── */
// [lon, lat] clockwise, hand-traced and deliberately a little stylised.
const PANAMA: [number, number][] = [
  [-82.56, 9.57], [-82.25, 9.2], [-81.9, 9.0], [-81.4, 8.8], [-81.0, 8.85], [-80.5, 9.05], [-80.0, 9.25], [-79.9, 9.36],
  [-79.65, 9.56], [-79.0, 9.58], [-78.5, 9.43], [-78.0, 9.33], [-77.6, 8.95], [-77.35, 8.67],
  [-77.55, 8.35], [-77.9, 7.23], [-78.2, 7.55], [-78.37, 8.06], [-78.2, 8.4], [-78.6, 8.6], [-78.9, 8.95], [-79.2, 9.0], [-79.5, 8.95],
  [-79.65, 8.65], [-79.9, 8.35], [-80.0, 7.9], [-80.0, 7.5], [-80.4, 7.25], [-80.9, 7.2], [-80.8, 7.6], [-80.5, 8.0],
  [-81.0, 7.85], [-81.4, 8.1], [-81.8, 8.2], [-82.25, 8.2], [-82.85, 8.05], [-82.95, 8.35], [-82.7, 8.9],
];

function inside(poly: [number, number][], x: number, y: number) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

const K = 100; // px per degree
const px = (lon: number, lat: number): [number, number] => [(lon + 83.2) * K, (9.85 - lat) * K];
export const ISTHMUS_VB = { w: 620, h: 280 };

export function isthmus() {
  const poly = PANAMA.map(([lo, la]) => px(lo, la));
  const step = 6.2;
  let dots = "";
  for (let y = 4; y < ISTHMUS_VB.h; y += step * 0.866) {
    const row = Math.round((y - 4) / (step * 0.866));
    for (let x = 4 + (row % 2 ? step / 2 : 0); x < ISTHMUS_VB.w; x += step) if (inside(poly, x, y)) dots += `M${f1(x)} ${f1(y)}h0`;
  }
  const canal = [px(-79.92, 9.36), px(-79.84, 9.2), px(-79.76, 9.1), px(-79.6, 9.03), px(-79.55, 8.95)];
  const [bocas, city] = [px(-82.25, 9.34), px(-79.52, 8.97)];
  return { dots, canal: smoothPath(canal, false), bocas, city };
}

/* ───────────── Orthographic globe with travel routes to Panama ───────────── */
const rad = (d: number) => (d * Math.PI) / 180;
function project(lon: number, lat: number, c0: number, c1: number, lift = 1) {
  const l = rad(lon - c0), p = rad(lat), p0 = rad(c1);
  const x = Math.cos(p) * Math.sin(l);
  const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
  const z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  return { x: x * lift, y: -y * lift, z };
}

export function globe() {
  const C = 200, R = 178, c0 = -52, c1 = 22;
  const P = (lon: number, lat: number, lift = 1) => { const p = project(lon, lat, c0, c1, lift); return { x: C + p.x * R, y: C + p.y * R, z: p.z }; };
  let grat = "";
  const line = (pts: { x: number; y: number; z: number }[]) => {
    let d = "", pen = false;
    for (const p of pts) { if (p.z > 0.02) { d += `${pen ? "L" : "M"}${f1(p.x)} ${f1(p.y)}`; pen = true; } else pen = false; }
    return d;
  };
  for (let lat = -60; lat <= 75; lat += 15) { const pts = []; for (let lon = -180; lon <= 180; lon += 4) pts.push(P(lon, lat)); grat += line(pts); }
  for (let lon = -180; lon < 180; lon += 15) { const pts = []; for (let lat = -88; lat <= 88; lat += 4) pts.push(P(lon, lat)); grat += line(pts); }

  const dest: [number, number] = [-79.5, 9];
  const origins: [number, number][] = [[-0.1, 51.5], [2.3, 48.8], [-74, 40.7], [-99.1, 19.4], [13.4, 52.5]];
  const arcs: string[] = [];
  const nodes: { x: number; y: number }[] = [];
  const toV = (lon: number, lat: number) => [Math.cos(rad(lat)) * Math.cos(rad(lon)), Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat))];
  for (const [lo, la] of origins) {
    const a = toV(lo, la), b = toV(dest[0], dest[1]);
    const om = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    let d = "", pen = false;
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const s0 = Math.sin((1 - t) * om) / Math.sin(om), s1 = Math.sin(t * om) / Math.sin(om);
      const v = [a[0] * s0 + b[0] * s1, a[1] * s0 + b[1] * s1, a[2] * s0 + b[2] * s1];
      const lon = (Math.atan2(v[1], v[0]) * 180) / Math.PI, lat = (Math.asin(v[2]) * 180) / Math.PI;
      const p = P(lon, lat, 1 + 0.16 * Math.sin(Math.PI * t) * Math.min(1, om / 0.9));
      if (p.z > 0) { d += `${pen ? "L" : "M"}${f1(p.x)} ${f1(p.y)}`; pen = true; } else pen = false;
    }
    arcs.push(d);
    const o = P(lo, la); if (o.z > 0) nodes.push({ x: o.x, y: o.y });
  }
  const pa = P(dest[0], dest[1]);
  return { grat, arcs, nodes, panama: { x: pa.x, y: pa.y }, C, R };
}

/* ───────────── Guilloché rosette (certificate / banknote engraving) ───────────── */
export function guilloche() {
  const R = 100, r = 31, dd = 74, scale = 1.28;
  const k = (R - r) / r;
  let d = "";
  const steps = 520;
  const turns = r / gcd(R, r);
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 * turns;
    const x = (R - r) * Math.cos(t) + dd * Math.cos(k * t);
    const y = (R - r) * Math.sin(t) - dd * Math.sin(k * t);
    d += `${i ? "L" : "M"}${f1(200 + x * scale * 0.9)} ${f1(200 + y * scale * 0.9)}`;
  }
  return d;
}
function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : a; }

/* ───────────── Silk ribbons (flowing sea lines) ───────────── */
export function ribbons(count = 30) {
  const paths: string[] = [];
  const W = 800, H = 240, N = 16;
  for (let k = 0; k < count; k++) {
    const u = k / (count - 1);
    const pts: [number, number][] = [];
    for (let i = 0; i <= N; i++) {
      const x = (i / N) * W;
      const t = i / N;
      const y = H * 0.5 + Math.sin(t * 5.2 + u * 2.6) * (28 + 40 * u) + Math.sin(t * 2.1 - u * 3.4) * 34 + (u - 0.5) * 120;
      pts.push([x, y]);
    }
    paths.push(smoothPath(pts, false));
  }
  return paths;
}

export const TOPO_A: Hill[] = [[190, 210, 120, 1.0], [400, 330, 150, 1.05], [250, 430, 90, 0.7], [470, 160, 70, 0.6], [90, 90, 80, 0.5]];
export const TOPO_B: Hill[] = [[300, 280, 140, 1.15], [120, 400, 100, 0.8], [480, 470, 110, 0.75], [470, 120, 90, 0.7], [180, 130, 60, 0.55]];
