import { globe, guilloche, isthmus, ISTHMUS_VB, ribbons, topoContours, TOPO_A, TOPO_B } from "@/lib/deco-geo";

// Computed once at build time; every <Deco/> references these through <use>.
const topoA = topoContours(TOPO_A);
const topoB = topoContours(TOPO_B);
const map = isthmus();
const gl = globe();
const guil = guilloche();
const rib = ribbons();
const ticks = Array.from({ length: 72 }, (_, i) => {
  const a = (i * 5 * Math.PI) / 180, long = i % 6 === 0, r2 = long ? 170 : 180;
  return `M${(200 + Math.cos(a) * 190).toFixed(1)} ${(200 + Math.sin(a) * 190).toFixed(1)}L${(200 + Math.cos(a) * r2).toFixed(1)} ${(200 + Math.sin(a) * r2).toFixed(1)}`;
}).join("");

// ── extra abstract motifs ──
const f1 = (n: number) => Math.round(n * 10) / 10;
const halftone = (() => {
  let s = "";
  for (let j = 0; j < 20; j++) for (let i = 0; i < 20; i++) {
    const x = 10 + i * 20, y = 10 + j * 20, dist = Math.hypot(x - 400, y - 400) / 560;
    const r = Math.max(0, 5.2 * (1 - dist) ** 1.6 + 0.2 * (1 - dist));
    if (r > 0.45) s += `M${x - r} ${y}a${f1(r)} ${f1(r)} 0 1 0 ${f1(r * 2)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(-r * 2)} 0`;
  }
  return s;
})();
const rays = Array.from({ length: 96 }, (_, i) => {
  const a = (i / 96) * Math.PI * 2, r1 = 60 + (i % 4 === 0 ? 0 : 22), r2 = 120 + ((i * 37) % 80);
  return `M${f1(200 + Math.cos(a) * r1)} ${f1(200 + Math.sin(a) * r1)}L${f1(200 + Math.cos(a) * r2)} ${f1(200 + Math.sin(a) * r2)}`;
}).join("");
const plus = (() => {
  let s = "";
  for (let j = 0; j < 11; j++) for (let i = 0; i < 11; i++) { const x = 20 + i * 36, y = 20 + j * 36; s += `M${x - 5} ${y}h10M${x} ${y - 5}v10`; }
  return s;
})();
const spiral = (() => {
  let s = "";
  for (let i = 0; i <= 620; i++) { const t = i / 620 * Math.PI * 2 * 7.5, r = 6 + t * 4.1; s += `${i ? "L" : "M"}${f1(200 + Math.cos(t) * r)} ${f1(200 + Math.sin(t) * r)}`; }
  return s;
})();
const truchet = (() => {
  let s = "";
  const n = 7, T = 400 / n, h = T / 2;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * T, y = j * T, flip = ((i * 7 + j * 13 + i * j) % 3) === 0;
    s += flip
      ? `M${f1(x + h)} ${f1(y)}A${f1(h)} ${f1(h)} 0 0 0 ${f1(x)} ${f1(y + h)}M${f1(x + T)} ${f1(y + h)}A${f1(h)} ${f1(h)} 0 0 0 ${f1(x + h)} ${f1(y + T)}`
      : `M${f1(x + h)} ${f1(y)}A${f1(h)} ${f1(h)} 0 0 1 ${f1(x + T)} ${f1(y + h)}M${f1(x)} ${f1(y + h)}A${f1(h)} ${f1(h)} 0 0 1 ${f1(x + h)} ${f1(y + T)}`;
  }
  return s;
})();

export function DecoDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="deco-defs pointer-events-none absolute size-0 overflow-hidden" focusable="false">
      <defs>
        <linearGradient id="deco-fadeX" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".18" stopColor="#fff" /><stop offset=".82" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id="deco-ribbon-mask" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#deco-fadeX)" /></mask>
        <path id="deco-guil" d={guil} />
      </defs>

      <symbol id="deco-topo-a" viewBox="0 0 600 600"><path d={topoA} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></symbol>
      <symbol id="deco-topo-b" viewBox="0 0 600 600"><path d={topoB} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></symbol>

      <symbol id="deco-isthmus" viewBox={`0 0 ${ISTHMUS_VB.w} ${ISTHMUS_VB.h}`}>
        <path d={map.dots} stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity=".75" />
        <path d={map.canal} stroke="currentColor" strokeWidth="1.4" fill="none" strokeDasharray="3 4" />
        {[map.bocas, map.city].map(([x, y], i) => (
          <g key={i} fill="none" stroke="currentColor">
            <circle cx={x} cy={y} r="14" strokeWidth="1" strokeDasharray="2 3" />
            <circle cx={x} cy={y} r="5" strokeWidth="1" />
            <circle cx={x} cy={y} r="2" fill="currentColor" stroke="none" />
          </g>
        ))}
        <path d={`M${map.bocas[0]} ${map.bocas[1] - 14}V${map.bocas[1] - 50}M${map.city[0]} ${map.city[1] + 14}V${map.city[1] + 50}`} stroke="currentColor" strokeWidth="1" fill="none" />
      </symbol>

      <symbol id="deco-globe" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r={gl.R} fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="200" cy="200" r={gl.R + 9} fill="none" stroke="currentColor" strokeWidth=".8" strokeDasharray="1 5" />
        <path d={gl.grat} fill="none" stroke="currentColor" strokeWidth=".7" opacity=".8" />
        {gl.arcs.map((d, i) => <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 5" className="deco-flow" />)}
        {gl.nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r="2.6" fill="currentColor" />)}
        <circle cx={gl.panama.x} cy={gl.panama.y} r="12" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx={gl.panama.x} cy={gl.panama.y} r="4" fill="currentColor" />
      </symbol>

      <symbol id="deco-guilloche" viewBox="0 0 400 400">
        <g fill="none" stroke="currentColor" strokeWidth=".6">
          {Array.from({ length: 5 }, (_, i) => <use key={i} href="#deco-guil" transform={`rotate(${i * 7.2} 200 200)`} />)}
        </g>
        <circle cx="200" cy="200" r="198" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth=".6" strokeDasharray="1 4" />
      </symbol>

      <symbol id="deco-ribbons" viewBox="0 0 800 240" preserveAspectRatio="none">
        <g fill="none" stroke="currentColor" strokeWidth=".8" mask="url(#deco-ribbon-mask)">
          {rib.map((d, i) => <path key={i} d={d} />)}
        </g>
      </symbol>

      <symbol id="deco-arcs" viewBox="0 0 400 400">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={200 + i * 7} cy={200} r={34 + i * 20} />)}
        </g>
      </symbol>

      <symbol id="deco-halftone" viewBox="0 0 400 400"><path d={halftone} fill="currentColor" /></symbol>
      <symbol id="deco-rays" viewBox="0 0 400 400"><path d={rays} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></symbol>
      <symbol id="deco-plus" viewBox="0 0 400 400"><path d={plus} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></symbol>
      <symbol id="deco-spiral" viewBox="0 0 400 400"><path d={spiral} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></symbol>
      <symbol id="deco-truchet" viewBox="0 0 400 400"><path d={truchet} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></symbol>

      <symbol id="deco-compass" viewBox="0 0 400 400">
        <g fill="none" stroke="currentColor" strokeWidth=".8">
          <circle cx="200" cy="200" r="196" />
          <circle cx="200" cy="200" r="150" strokeDasharray="1 6" />
          <circle cx="200" cy="200" r="104" />
          <path d={ticks} />
          <path d="M200 14 L211 189 L386 200 L211 211 L200 386 L189 211 L14 200 L189 189 Z" />
          <path d="M200 14 L200 200 L211 189 Z M200 386 L200 200 L189 211 Z M14 200 L200 200 L189 189 Z M386 200 L200 200 L211 211 Z" fill="currentColor" stroke="none" opacity=".7" />
          <path d="M200 84 L206 194 L316 200 L206 206 L200 316 L194 206 L84 200 L194 194 Z" transform="rotate(45 200 200)" />
          <circle cx="200" cy="200" r="4" fill="currentColor" />
        </g>
      </symbol>
    </svg>
  );
}
