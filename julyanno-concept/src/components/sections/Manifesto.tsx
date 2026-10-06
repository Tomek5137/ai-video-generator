import { site } from "@/content/site";
import RevealText from "../motion/RevealText";
import SectionLabel from "../ui/SectionLabel";

const pillars = [
  { k: "Style", t: "Une coupe pensée pour votre visage, votre allure, votre quotidien." },
  { k: "Précision", t: "Des lignes nettes, des dégradés propres, une finition au millimètre." },
  { k: "Accueil", t: "Un fauteuil, un échange, un moment pour vous. Sans précipitation." },
];

const band = ["Coupe", "Barbe", "Transformation", "Rasage", "Dégradé", "Contours"];

export default function Manifesto() {
  return (
    <section id="salon" data-theme="ink" className="section overflow-hidden" aria-labelledby="salon-title">
      <div className="container-lux">
        <SectionLabel index="01">Le salon</SectionLabel>

        <h2 id="salon-title" className="sr-only">
          JULYANNO Concept, salon de coiffure homme à Tucquegnieux
        </h2>

        <RevealText
          as="p"
          mode="scrub"
          className="mt-12 max-w-[22ch] font-display text-[clamp(2rem,4.6vw,4.6rem)] leading-[1.08] tracking-[-0.02em] md:mt-20"
          text="Un salon où style, précision et accueil se rencontrent. Ici, chaque détail compte."
          accent={["style", "précision", "accueil", "détail"]}
        />

        <div className="mt-20 grid gap-14 md:mt-32 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="lede max-w-md" data-reveal="fade">
              {site.description}
            </p>
          </div>
          <ol className="grid gap-px md:col-span-6 md:col-start-7" data-reveal="stagger">
            {pillars.map((p, i) => (
              <li key={p.k} className="group grid grid-cols-[3rem_1fr] gap-x-4 border-t border-line py-7 md:grid-cols-[4rem_10rem_1fr]">
                <span className="eyebrow pt-2 text-accent">0{i + 1}</span>
                <h3 className="font-display text-3xl transition-transform duration-700 ease-lux group-hover:translate-x-2 md:text-4xl">{p.k}</h3>
                <p className="col-start-2 mt-2 text-sm leading-relaxed text-muted md:col-start-3 md:mt-1.5">{p.t}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Bandeau défilant */}
      <div className="mt-28 border-y border-line py-6 md:mt-40" aria-hidden="true">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {band.map((w, i) => (
                <span key={w} className="flex items-center">
                  <span className={`px-8 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-none ${i % 2 ? "display-italic text-accent" : "text-outline"}`}>
                    {w}
                  </span>
                  <span className="text-accent">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
