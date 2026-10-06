import { LOGO_BOTTOM, LOGO_TOP, LOGO_VIEWBOX } from "@/content/logo-paths";

type Props = {
  className?: string;
  /** Halo lumineux, fidèle au logo officiel */
  glow?: boolean;
  /** Reflet lumineux qui balaie les lettres (animé par le parent via .logo-sheen) */
  sheen?: boolean;
  id?: string;
  /** Masqué aux lecteurs d'écran (texte équivalent fourni à côté) */
  decorative?: boolean;
};

/** Logo officiel JULYANNO Concept, vectorisé (inline pour pouvoir l'animer). */
export default function Logo({ className = "", glow = false, sheen = false, id = "logo", decorative = false }: Props) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={`${glow ? "logo-glow " : ""}${className}`} {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "JULYANNO Concept" })} fill="currentColor">
      {sheen && (
        <defs>
          <clipPath id={`${id}-clip`}>
            <path d={LOGO_TOP} fillRule="evenodd" />
            <path d={LOGO_BOTTOM} fillRule="evenodd" />
          </clipPath>
          <linearGradient id={`${id}-sheen`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#c6a15b" stopOpacity="0" />
            <stop offset=".5" stopColor="#f3dfb4" stopOpacity=".95" />
            <stop offset="1" stopColor="#c6a15b" stopOpacity="0" />
          </linearGradient>
        </defs>
      )}
      <g>
        <path className="logo-top" d={LOGO_TOP} fillRule="evenodd" />
        <path className="logo-bottom" d={LOGO_BOTTOM} fillRule="evenodd" />
      </g>
      {sheen && (
        <g clipPath={`url(#${id}-clip)`} aria-hidden="true">
          <rect className="logo-sheen" x="-180" y="-10" width="140" height="150" fill={`url(#${id}-sheen)`} transform="skewX(-18)" />
        </g>
      )}
    </svg>
  );
}

/** Version image (mise en cache, idéale pour les petites tailles répétées). */
export function LogoImg({ className = "", alt = "JULYANNO Concept" }: { className?: string; alt?: string }) {
  return <img src="/logo.svg" alt={alt} width={634} height={130} className={className} decoding="async" />;
}
