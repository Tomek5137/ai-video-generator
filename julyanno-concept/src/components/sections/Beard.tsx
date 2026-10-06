"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";
import SectionLabel from "../ui/SectionLabel";
import { Razor } from "../ui/Glyphs";

const beard = site.services.filter((s) => /barbe/i.test(s.name) && !/transformation/i.test(s.name));

export default function Beard() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Le rasoir se dessine, puis la lame "glisse" sur la ligne
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".razor-wrap", start: "top 80%", end: "bottom 30%", scrub: 0.8 },
      });
      tl.fromTo(".razor-wrap path, .razor-wrap circle", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", stagger: 0.05 })
        .fromTo(".razor-line", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0.3)
        .fromTo(".razor-wrap svg", { rotate: -18, xPercent: -6 }, { rotate: 0, xPercent: 0, ease: "none" }, 0);

      gsap.from(".beard-card", {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        scrollTrigger: { trigger: ".beard-cards", start: "top 85%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="barbe" data-theme="smoke" className="section overflow-hidden" aria-labelledby="barbe-title">
      <div className="container-lux grid gap-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <SectionLabel index="05">Barbier</SectionLabel>
          <h2 id="barbe-title" className="display mt-8 text-[clamp(3.2rem,8.5vw,8.8rem)]" data-reveal="fade">
            La barbe,
            <br />
            <span className="display-italic text-accent">sculptée.</span>
          </h2>
          <p className="lede mt-10 max-w-md" data-reveal="fade">
            Taillée, dessinée, rasée. Une barbe nette change un visage entier — c&apos;est là que la précision se voit.
          </p>
        </div>

        <div className="razor-wrap relative lg:col-span-6" aria-hidden="true">
          <div className="absolute inset-[-20%] bg-[radial-gradient(circle_at_50%_50%,rgba(198,161,91,.14),transparent_60%)]" />
          <Razor className="relative w-full text-accent" />
          <div className="razor-line mx-auto mt-6 h-px w-4/5 origin-left bg-gradient-to-r from-transparent via-brass to-transparent" />
        </div>
      </div>

      <div className="container-lux beard-cards mt-24 grid gap-4 md:mt-32 md:grid-cols-3 md:gap-6">
        {beard.map((s) => (
          <article
            key={s.name}
            className="beard-card group relative overflow-hidden border border-line p-8 transition-colors duration-700 hover:border-accent md:p-10"
          >
            <div className="absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-[rgba(198,161,91,.14)] to-transparent transition-all duration-700 ease-lux group-hover:h-full" />
            <div className="relative flex items-start justify-between gap-4">
              <h3 className="font-display text-3xl leading-tight">{s.name}</h3>
              <span className="font-display text-4xl leading-none tabular-nums">
                {s.price}
                <span className="text-xl text-accent">€</span>
              </span>
            </div>
            <p className="eyebrow relative mt-10 text-muted">{s.duration}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
