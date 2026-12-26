import type { SVGProps } from "react";
const base: SVGProps<SVGSVGElement> = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const I = (d: React.ReactNode) => (p: SVGProps<SVGSVGElement>) => <svg {...base} {...p}>{d}</svg>;

export const Arrow = I(<path d="M5 12h14M13 6l6 6-6 6" />);
export const ArrowUpRight = I(<path d="M7 17 17 7M8 7h9v9" />);
export const Menu = I(<path d="M4 8h16M4 16h16" />);
export const Close = I(<path d="M6 6l12 12M18 6 6 18" />);
export const Mail = I(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>);
export const Pin = I(<><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>);
export const Shield = I(<><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>);
export const Phone = I(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />);
export const WhatsApp = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.04-1.58A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.9-.4-4.1-1.2l-.3-.18-3 .94.98-2.9-.2-.3a8.1 8.1 0 1 1 6.62 3.64Zm4.5-6.06c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.6 6.6 0 0 1-3.28-2.87c-.25-.43.25-.4.72-1.33.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.76-1.85-.2-.48-.4-.42-.56-.42h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.2 3.7 1.56.67 2.17.73 2.95.62.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
  </svg>
);
export const serviceIcons = {
  residency: I(<><rect x="5" y="3" width="14" height="18" rx="2" /><circle cx="12" cy="10" r="3" /><path d="M9 16h6" /></>),
  tax: I(<path d="M3 21h18M5 21V10M9.7 21V10M14.3 21V10M19 21V10M2.5 10 12 4l9.5 6" />),
  import: I(<><path d="m21 8-9-5-9 5v8l9 5 9-5V8Z" /><path d="m3 8 9 5 9-5M12 13v8" /></>),
  company: I(<path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M8 8h2M8 12h2M8 16h2M3 21h18" />),
  banking: I(<><rect x="2.5" y="6" width="19" height="13" rx="2" /><path d="M2.5 10.5h19M6 15h4" /></>),
  transfers: I(<path d="m3 11 9-8 9 8M5 10v11h14V10M10 21v-6h4v6" />),
  licence: I(<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.5-1.5 1.7-2 3-2s2.5.5 3 2M15 10h3M15 13h3" /></>),
};
export const Check = I(<path d="m5 12.5 4.5 4.5L19 7.5" />);
export const Plus = I(<path d="M12 5v14M5 12h14" />);
export const ChevronDown = I(<path d="m6 9 6 6 6-6" />);
