import { site, servicesBy, minPrice, type Service } from "@/content/site";
import RevealText from "../motion/RevealText";
import BookingButton from "../ui/BookingButton";
import SectionLabel from "../ui/SectionLabel";
import { ArrowUpRight } from "../ui/Icons";

const groups: { key: Service["category"]; title: string; sub: string }[] = [
  { key: "coupe", title: "Coupes", sub: "La base, exécutée parfaitement." },
  { key: "barbe", title: "Barbe & rasage", sub: "Le contour qui change tout." },
  { key: "transformation", title: "Transformations", sub: "Pour ceux qui veulent tourner la page." },
];

function Row({ s, index }: { s: Service; index: number }) {
  const inner = (
    <>
      <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-fg transition-transform duration-700 ease-lux group-hover:scale-x-100" />
      <span className="eyebrow hidden w-10 shrink-0 text-accent transition-colors duration-500 group-hover:text-brass sm:block">
        {String(index).padStart(2, "0")}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[clamp(1.45rem,2.6vw,2.4rem)] leading-tight transition-transform duration-700 ease-lux group-hover:translate-x-3">
          {s.name}
        </span>
        <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8rem] tracking-wide text-muted transition-colors duration-500 group-hover:text-bg/60">
          <span className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" aria-hidden="true">
              <circle cx="8" cy="8" r="6.5" />
              <path d="M8 4.5V8l2.5 1.5" />
            </svg>
            {s.duration}
          </span>
          {s.detail && (
            <>
              <span className="opacity-40">/</span>
              <span>{s.detail}</span>
            </>
          )}
        </span>
      </span>
      <span className="flex shrink-0 items-baseline gap-1 font-display text-[clamp(1.9rem,3.4vw,3.2rem)] leading-none tabular-nums">
        {s.price}
        <span className="text-[0.5em] text-accent transition-colors duration-500 group-hover:text-brass">€</span>
      </span>
      {site.bookingUrl && (
        <ArrowUpRight className="hidden h-5 w-5 shrink-0 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block" />
      )}
    </>
  );
  const cls =
    "group relative isolate flex items-center gap-5 overflow-hidden border-b border-line px-1 py-6 transition-colors duration-500 hover:text-bg md:gap-8 md:px-4 md:py-7";
  return site.bookingUrl ? (
    <a href={site.bookingUrl} target="_blank" rel="noopener" className={cls} data-cursor="Réserver" aria-label={`Réserver : ${s.name}, ${s.duration}, ${s.price} €`}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export default function Services() {
  let n = 0;
  return (
    <section id="prestations" data-theme="bone" className="section" aria-labelledby="prestations-title">
      <div className="container-lux">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel index="03">Prestations &amp; tarifs</SectionLabel>
            <RevealText
              as="h2"
              id="prestations-title"
              className="display mt-8 text-[clamp(3.2rem,9vw,9.5rem)]"
              text="La carte."
              accent={["carte"]}
            />
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="lede" data-reveal="fade">
              Sept prestations, zéro superflu. Des tarifs clairs, à partir de {minPrice} €.
            </p>
          </div>
        </div>

        <div className="mt-20 space-y-20 md:mt-28 md:space-y-28">
          {groups.map((g) => (
            <div key={g.key} className="grid gap-8 lg:grid-cols-12">
              <header className="lg:col-span-3">
                <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]" data-reveal="fade">
                  <h3 className="display-italic text-4xl md:text-5xl">{g.title}</h3>
                  <p className="mt-3 text-sm text-muted">{g.sub}</p>
                </div>
              </header>
              <div className="lg:col-span-9">
                <div className="hairline" data-reveal="line" />
                <div data-reveal="stagger">
                  {servicesBy(g.key).map((s) => (
                    <Row key={s.name} s={s} index={++n} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-8 border-t border-line pt-10 sm:flex-row sm:items-center md:mt-28" data-reveal="fade">
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Durées indicatives. Prix en euros.
          </p>
          <BookingButton />
        </div>
      </div>
    </section>
  );
}
