import { site, fullAddress, mapsDirectionsUrl } from "@/content/site";
import BookingButton from "../ui/BookingButton";

const nav = [
  { href: "#salon", label: "Le salon" },
  { href: "#experience", label: "L'expérience" },
  { href: "#prestations", label: "Prestations & tarifs" },
  { href: "#galerie", label: "Galerie" },
  { href: "#barbe", label: "Barbier" },
  { href: "#transformation", label: "Transformation" },
  { href: "#horaires", label: "Horaires" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const socials = Object.entries(site.socials).filter(([, v]) => v) as [string, string][];
  return (
    <footer data-theme="ink" className="relative overflow-hidden border-t border-line pb-28 pt-20 md:pb-10 md:pt-28">
      <div className="container-lux">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-display text-3xl leading-tight">
              Le style. La précision.
              <br />
              <span className="display-italic text-accent">Le détail.</span>
            </p>
            <div className="mt-8">
              <BookingButton variant="ghost" />
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-6">
            <h2 className="eyebrow text-muted">Salon</h2>
            <a href={mapsDirectionsUrl} target="_blank" rel="noopener" className="link-underline mt-5 inline-block leading-relaxed">
              {site.address.street}
              <br />
              {site.address.postalCode} {site.address.city}
            </a>
            <h2 className="eyebrow mt-10 text-muted">Horaires</h2>
            <ul className="mt-5 space-y-1.5 text-sm">
              <li className="flex justify-between gap-4"><span>Mar — Jeu</span><span className="tabular-nums">10h — 19h</span></li>
              <li className="flex justify-between gap-4"><span>Vendredi</span><span className="tabular-nums">12h — 21h</span></li>
              <li className="flex justify-between gap-4"><span>Samedi</span><span className="tabular-nums">10h — 18h</span></li>
              <li className="flex justify-between gap-4 text-muted"><span>Dim — Lun</span><span>Fermé</span></li>
            </ul>
          </div>

          <nav className="md:col-span-2 md:col-start-10" aria-label="Plan du site">
            <h2 className="eyebrow text-muted">Navigation</h2>
            <ul className="mt-5 space-y-2 text-sm">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {socials.length > 0 && (
            <div className="md:col-span-1">
              <h2 className="eyebrow text-muted">Suivre</h2>
              <ul className="mt-5 space-y-2 text-sm capitalize">
                {socials.map(([k, v]) => (
                  <li key={k}><a href={v} target="_blank" rel="noopener" className="link-underline">{k}</a></li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <p
          aria-hidden="true"
          className="display mt-24 select-none whitespace-nowrap text-center text-[17.6vw] leading-[0.78] tracking-[-0.04em] text-bone/[0.06] md:mt-32"
          data-parallax="-0.12"
        >
          JULYANNO
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} — Coiffeur homme &amp; barbier à Tucquegnieux · {fullAddress}
          </p>
          <a href="#top" className="link-underline eyebrow self-start md:self-auto">Haut de page ↑</a>
        </div>
      </div>
    </footer>
  );
}
