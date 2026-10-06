/** Logotype typographique provisoire — remplacer par le logo officiel dès réception. */
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 leading-none ${className}`}>
      <span className="font-display text-[1.35rem] tracking-[0.18em]">JULYANNO</span>
      <span className="text-[0.55rem] font-semibold uppercase tracking-[0.5em] opacity-70">Concept</span>
    </span>
  );
}

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30.5" fill="none" stroke="currentColor" strokeWidth="1" />
      <text
        x="32"
        y="44"
        textAnchor="middle"
        fontFamily="Bodoni Moda Variable, Didot, serif"
        fontSize="34"
        fontStyle="italic"
        fill="currentColor"
      >
        J
      </text>
    </svg>
  );
}
