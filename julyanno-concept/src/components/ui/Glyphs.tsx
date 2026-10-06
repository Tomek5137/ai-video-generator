/** Pictogrammes au trait fin, dessinés au scroll (stroke-dash). */
type P = { className?: string };
// pathLength=1 : chaque tracé se dessine de 0 à 1, quelle que soit sa longueur réelle
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  pathLength: 1,
};
const thin = { ...base, strokeWidth: 0.7 };

export const Conversation = ({ className }: P) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
    <circle {...base} cx="78" cy="88" r="46" />
    <circle {...base} cx="126" cy="112" r="46" />
    <path {...base} d="M60 88h36M108 112h36" />
  </svg>
);

export const Scissors = ({ className }: P) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
    <circle {...base} cx="58" cy="146" r="22" />
    <circle {...base} cx="142" cy="146" r="22" />
    <path {...base} d="M72 129 150 24M128 129 50 24" />
    <circle {...base} cx="100" cy="76" r="3" />
  </svg>
);

export const Razor = ({ className }: P) => (
  <svg viewBox="0 0 320 200" className={className} aria-hidden="true">
    {/* lame */}
    <path {...thin} d="M30 70 Q30 52 48 52 H196 Q210 52 210 66 V86 Q210 98 196 98 H62 Q36 98 30 70 Z" />
    <path {...thin} d="M44 86 H198" />
    <path {...thin} d="M196 58 Q204 62 204 72" />
    {/* pivot */}
    <circle {...thin} cx="222" cy="78" r="9" />
    <circle {...thin} cx="222" cy="78" r="2.5" />
    {/* manche */}
    <path {...thin} d="M214 70 C250 56 278 74 296 104 C304 118 300 132 288 134 C272 136 258 118 232 92" />
    <path {...thin} d="M236 82 C258 78 276 94 288 116" />
  </svg>
);

export const Mirror = ({ className }: P) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
    <ellipse {...base} cx="100" cy="82" rx="52" ry="62" />
    <ellipse {...base} cx="100" cy="82" rx="42" ry="52" />
    <path {...base} d="M100 144v40M78 184h44" />
    <path {...base} d="M80 52q10-14 26-16" />
  </svg>
);
