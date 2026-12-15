/**
 * Discreet decorative backdrops. Drop as the first child of a section that has
 * `relative isolate overflow-hidden`. Geometry lives in <DecoDefs/> (rendered once
 * in the layout) and is referenced here through <use>, so the HTML stays light.
 * Colour is currentColor: sand on dark sections, navy on light ones.
 */
export type DecoKind = "topo" | "topo2" | "isthmus" | "globe" | "guilloche" | "ribbons" | "compass" | "arcs" | "halftone" | "rays" | "plus" | "spiral" | "truchet";

const META: Record<DecoKind, { id: string; vb: string; fade?: string }> = {
  topo: { id: "topo-a", vb: "0 0 600 600", fade: "closest-side, #000 35%, transparent 100%" },
  topo2: { id: "topo-b", vb: "0 0 600 600", fade: "closest-side, #000 35%, transparent 100%" },
  isthmus: { id: "isthmus", vb: "0 0 620 280" },
  globe: { id: "globe", vb: "0 0 400 400" },
  guilloche: { id: "guilloche", vb: "0 0 400 400" },
  ribbons: { id: "ribbons", vb: "0 0 800 240" },
  compass: { id: "compass", vb: "0 0 400 400" },
  arcs: { id: "arcs", vb: "0 0 400 400" },
  halftone: { id: "halftone", vb: "0 0 400 400", fade: "closest-side, #000 30%, transparent 100%" },
  rays: { id: "rays", vb: "0 0 400 400", fade: "closest-side, #000 30%, transparent 100%" },
  plus: { id: "plus", vb: "0 0 400 400", fade: "closest-side, #000 30%, transparent 100%" },
  spiral: { id: "spiral", vb: "0 0 400 400", fade: "closest-side, #000 30%, transparent 100%" },
  truchet: { id: "truchet", vb: "0 0 400 400", fade: "closest-side, #000 30%, transparent 100%" },
};

type Props = {
  kind: DecoKind;
  tone?: "dark" | "light";
  /** Tailwind classes for position/size, e.g. "-right-32 top-10 w-[34rem]" */
  className?: string;
  spin?: boolean;
};

export function Deco({ kind, tone = "dark", className = "", spin = false }: Props) {
  const m = META[kind];
  const [, , w, h] = m.vb.split(" ").map(Number);
  const mask = m.fade ? `radial-gradient(${m.fade})` : undefined;
  return (
    <div
      aria-hidden
      style={{ aspectRatio: `${w} / ${h}`, maskImage: mask, WebkitMaskImage: mask }}
      className={`pointer-events-none absolute -z-10 select-none ${tone === "dark" ? "text-sand opacity-[.1]" : "text-navy opacity-[.05]"} ${className}`}
    >
      <svg viewBox={m.vb} preserveAspectRatio={kind === "ribbons" ? "none" : "xMidYMid meet"} className={`block size-full ${spin ? "motion-safe:animate-[deco-spin_240s_linear_infinite]" : ""}`}>
        <use href={`#deco-${m.id}`} width="100%" height="100%" />
      </svg>
    </div>
  );
}
