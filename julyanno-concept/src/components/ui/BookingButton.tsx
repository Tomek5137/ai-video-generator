import { site } from "@/content/site";
import { ArrowUpRight } from "./Icons";

type Props = {
  variant?: "primary" | "ghost";
  label?: string;
  className?: string;
};

/**
 * Bouton de réservation.
 * - Lien de réservation configuré → ouvre le système officiel du salon.
 * - Sinon → renvoie vers la section Contact (aucune fausse réservation).
 */
export default function BookingButton({ variant = "primary", label = "Prendre rendez-vous", className = "" }: Props) {
  const external = Boolean(site.bookingUrl);
  return (
    <a
      href={site.bookingUrl ?? "#contact"}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`btn ${variant === "primary" ? "btn-primary" : "btn-ghost"} ${className}`}
      aria-label={external ? `${label} (nouvel onglet)` : label}
    >
      <span className="btn-label">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0" />
    </a>
  );
}
