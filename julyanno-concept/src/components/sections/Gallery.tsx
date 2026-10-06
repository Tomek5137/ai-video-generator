"use client";

import { useEffect, useRef, useState } from "react";
import { site, type GalleryItem } from "@/content/site";
import RevealText from "../motion/RevealText";
import SectionLabel from "../ui/SectionLabel";

/**
 * Galerie.
 * - Avec photos (site.gallery) : grille éditoriale, rideau au scroll,
 *   parallaxe interne, visionneuse plein écran. Ratios d'origine respectés.
 * - Sans photo : compositions typographiques (aucune fausse réalisation).
 */
export default function Gallery() {
  const items = site.gallery;
  return (
    <section id="galerie" data-theme="ink" className="section overflow-hidden" aria-labelledby="galerie-title">
      <div className="container-lux">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="04">{items.length ? "Réalisations" : "Galerie"}</SectionLabel>
            <RevealText
              as="h2"
              id="galerie-title"
              className="display mt-8 text-[clamp(3.2rem,9vw,9.5rem)]"
              text={items.length ? "Le travail parle." : "Le geste, en six mots."}
              accent={items.length ? ["parle"] : ["six", "mots"]}
            />
          </div>
          <p className="lede md:col-span-4" data-reveal="fade">
            {items.length
              ? "Dégradés, contours, barbes, transformations. Sortis du fauteuil, tels quels."
              : "Dégradé, contours, texture, barbe, rasage, transformation : tout ce qui se joue au fauteuil."}
          </p>
        </div>
        {items.length ? <PhotoGrid items={items} /> : <Lexicon />}
      </div>
    </section>
  );
}

const spans = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4 md:mt-24",
  "md:col-span-4",
];

function PhotoGrid({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (active !== null && !d.open) {
      d.showModal();
      window.__lenis?.stop();
    }
    if (active === null && d.open) d.close();
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (active === null) return;
      if (e.key === "ArrowRight") setActive((a) => (a! + 1) % items.length);
      if (e.key === "ArrowLeft") setActive((a) => (a! - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, items.length]);

  return (
    <>
      <ul className="mt-20 grid grid-cols-2 gap-3 md:mt-28 md:grid-cols-12 md:gap-6">
        {items.map((img, i) => (
          <li key={img.src} className={`${i % 3 === 0 ? "col-span-2" : ""} ${spans[i % spans.length]}`}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group block w-full text-left"
              data-cursor="Voir"
              aria-label={`Agrandir : ${img.alt}`}
            >
              <div className="relative overflow-hidden bg-white/5" data-reveal="clip" style={{ aspectRatio: `${img.width} / ${img.height}` }}>
                <div data-clip-inner className="absolute inset-0">
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1.6s] ease-lux group-hover:scale-[1.06]"
                  />
                </div>
              </div>
              <span className="mt-3 flex justify-between text-xs text-muted">
                <span>{img.alt}</span>
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => {
          setActive(null);
          window.__lenis?.start();
        }}
        onClick={(e) => e.target === dialog.current && setActive(null)}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-ink/95 p-0 text-bone backdrop:bg-ink/80 backdrop:backdrop-blur"
      >
        {active !== null && (
          <figure className="flex h-full flex-col items-center justify-center gap-4 p-4 md:p-12">
            <img
              src={items[active].src}
              alt={items[active].alt}
              width={items[active].width}
              height={items[active].height}
              className="max-h-[80dvh] w-auto max-w-full object-contain"
            />
            <figcaption className="flex w-full max-w-3xl items-center justify-between text-sm text-bone/70">
              <button type="button" className="eyebrow p-3" onClick={() => setActive((active - 1 + items.length) % items.length)}>
                ← Préc.
              </button>
              <span>{items[active].alt}</span>
              <button type="button" className="eyebrow p-3" onClick={() => setActive((active + 1) % items.length)}>
                Suiv. →
              </button>
            </figcaption>
            <button type="button" onClick={() => setActive(null)} className="eyebrow absolute right-4 top-4 p-3 md:right-8 md:top-8">
              Fermer ✕
            </button>
          </figure>
        )}
      </dialog>
    </>
  );
}

const lexicon = [
  { w: "Dégradé", n: "Fondu progressif, du ras à la longueur.", cls: "md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[34rem]", light: "65% 30%" },
  { w: "Contours", n: "Le trait qui tient la coupe.", cls: "md:col-span-5 aspect-[4/3] md:aspect-auto", light: "20% 80%" },
  { w: "Texture", n: "Du mouvement, de la matière.", cls: "md:col-span-4 aspect-square", light: "80% 20%" },
  { w: "Barbe", n: "Longueur sculptée, joues nettes.", cls: "md:col-span-4 aspect-square md:translate-y-16", light: "50% 50%" },
  { w: "Rasage", n: "Crâne et barbe, au plus près.", cls: "md:col-span-4 aspect-square", light: "30% 70%" },
  { w: "Transformation", n: "Repartir avec une autre allure.", cls: "md:col-span-12 aspect-[16/10] md:aspect-[21/7] md:mt-16", light: "70% 60%" },
];

function Lexicon() {
  return (
    <ul className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-28 md:grid-cols-12 md:gap-6">
      {lexicon.map((l, i) => (
        <li key={l.w} className={`${l.cls} ${i === 5 ? "sm:col-span-2" : ""} group relative`} data-reveal="clip">
          <div
            data-clip-inner
            className="absolute inset-0 overflow-hidden border border-line bg-[#0f0f0d]"
            style={{
              backgroundImage: `radial-gradient(circle at ${l.light}, rgba(198,161,91,.22), transparent 55%), repeating-linear-gradient(115deg, rgba(236,230,218,.035) 0 1px, transparent 1px 9px)`,
            }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(198,161,91,.18),transparent_40%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          </div>
          <div className="relative flex h-full min-h-[15rem] flex-col justify-between p-6 md:p-9">
            <span className="eyebrow flex justify-between text-muted">
              <span>N° {String(i + 1).padStart(2, "0")}</span>
              <span>JULYANNO</span>
            </span>
            <div>
              <p
                className={`font-display leading-[0.9] tracking-[-0.03em] transition-transform duration-[1.2s] ease-lux group-hover:-translate-y-2 ${
                  i === 5 ? "text-[clamp(2.6rem,9vw,9rem)]" : "text-[clamp(2.6rem,4.4vw,4.6rem)]"
                } ${i % 2 ? "display-italic text-accent" : ""}`}
              >
                {l.w}
              </p>
              <p className="mt-3 text-sm text-muted">{l.n}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
