import { site, fullAddress, mapsDirectionsUrl, mapsEmbedUrl, wazeUrl, appleMapsUrl } from "@/content/site";
import Magnetic from "../motion/Magnetic";
import SectionLabel from "../ui/SectionLabel";
import { ArrowUpRight, Pin } from "../ui/Icons";

export default function Location() {
  return (
    <section id="localisation" data-theme="bone" className="section !pt-0" aria-labelledby="loc-title">
      <div className="container-lux">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="08">Localisation</SectionLabel>
            <h2 id="loc-title" className="mt-8" data-reveal="fade">
              <span className="sr-only">Adresse du salon : </span>
              <address className="display not-italic text-[clamp(2.6rem,6.4vw,6.6rem)] leading-[0.95]">
                148 Rue
                <br />
                Loris Batignani
                <br />
                <span className="display-italic text-accent">
                  {site.address.postalCode} {site.address.city}
                </span>
              </address>
            </h2>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9" data-reveal="fade">
            <p className="lede">À Tucquegnieux, en Meurthe-et-Moselle. Un clic, et le GPS vous dépose devant la porte.</p>
            <Magnetic>
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener" className="btn btn-primary" aria-label="Itinéraire vers le salon dans Google Maps (nouvel onglet)">
                <Pin className="h-4 w-4" />
                <span className="btn-label">
                  <span>Itinéraire</span>
                  <span aria-hidden="true">Itinéraire</span>
                </span>
              </a>
            </Magnetic>
            <div className="flex gap-6 text-sm">
              <a href={wazeUrl} target="_blank" rel="noopener" className="link-underline inline-flex items-center gap-1.5">
                Waze <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a href={appleMapsUrl} target="_blank" rel="noopener" className="link-underline inline-flex items-center gap-1.5">
                Plans (Apple) <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-16 overflow-hidden md:mt-24" data-reveal="clip">
          <div data-clip-inner className="relative aspect-[4/5] w-full bg-ink sm:aspect-[16/10] md:aspect-[21/9]">
            {/* Fond affiché pendant le chargement de la carte */}
            <div
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center text-bone"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 50%, rgba(198,161,91,.25), transparent 35%), linear-gradient(rgba(236,230,218,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(236,230,218,.05) 1px, transparent 1px)",
                backgroundSize: "auto, 48px 48px, 48px 48px",
              }}
            >
              <div className="flex flex-col items-center gap-4 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brass text-ink">
                  <Pin className="h-6 w-6" />
                </span>
                <span className="eyebrow text-bone/70">{fullAddress}</span>
              </div>
            </div>
            <iframe
              title={`Carte : JULYANNO Concept, ${fullAddress}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_contrast(1.08)_sepia(.18)]"
            />
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_var(--line)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
