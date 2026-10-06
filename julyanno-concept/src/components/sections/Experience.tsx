"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";
import SectionLabel from "../ui/SectionLabel";
import { Conversation, Mirror, Razor, Scissors } from "../ui/Glyphs";

const steps = [
  { t: "L'échange", d: "Avant la première mèche, on parle. Votre style, votre rythme, l'image que vous voulez renvoyer.", G: Conversation },
  { t: "La coupe", d: "Lignes nettes, dégradés maîtrisés, volumes travaillés. La précision n'est pas une option, c'est la base.", G: Scissors },
  { t: "La barbe", d: "Contours dessinés, longueur sculptée, rasage net. La barbe termine le visage, elle mérite le même soin.", G: Razor },
  { t: "La finition", d: "Le dernier détail est celui qu'on remarque. Vous repartez prêt, pas simplement coiffé.", G: Mirror },
];

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop : défilement horizontal épinglé
      mm.add("(min-width: 1024px)", () => {
        const distance = () => tr.scrollWidth - window.innerWidth;
        const tween = gsap.to(tr, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: reduced ? true : 0.8,
            invalidateOnRefresh: true,
          },
        });
        if (reduced) return;
        gsap.utils.toArray<HTMLElement>(".xp-card").forEach((card) => {
          gsap.fromTo(card.querySelectorAll("path, circle, ellipse"), { strokeDasharray: 1, strokeDashoffset: 1 }, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 85%", end: "left 35%", scrub: true },
          });
          gsap.from(card.querySelector(".xp-num"), {
            xPercent: 40,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          });
        });
        gsap.to(".xp-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      });

      // Mobile / tablette : tracé des pictos à l'apparition
      mm.add("(max-width: 1023px)", () => {
        if (reduced) return;
        gsap.utils.toArray<HTMLElement>(".xp-card").forEach((card) => {
          gsap.fromTo(card.querySelectorAll("path, circle, ellipse"), { strokeDasharray: 1, strokeDashoffset: 1 }, {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: "power2.inOut",
            scrollTrigger: { trigger: card, start: "top 80%", horizontal: false },
          });
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="experience" data-theme="smoke" className="relative overflow-hidden lg:h-[100svh]" aria-labelledby="xp-title">
      <div ref={track} className="flex flex-col lg:h-full lg:w-max lg:flex-row lg:items-stretch">
        {/* Intro */}
        <div className="container-lux flex flex-col justify-center pb-10 pt-28 lg:w-[46vw] lg:max-w-none lg:py-0 lg:pr-0">
          <SectionLabel index="02">L&apos;expérience</SectionLabel>
          <h2 id="xp-title" className="display mt-8 text-[clamp(3rem,7vw,7.5rem)]">
            Le savoir
            <br />
            <span className="display-italic text-accent">faire.</span>
          </h2>
          <p className="lede mt-8 max-w-sm">
            Quatre temps, un seul fil conducteur : vous faire ressortir au meilleur de vous-même.
          </p>
          <span className="eyebrow mt-10 hidden items-center gap-3 text-muted lg:flex">
            Faites défiler <span className="inline-block h-px w-12 bg-current" />
          </span>
        </div>

        {/* Étapes — défilement horizontal au doigt sur mobile */}
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-28 [scrollbar-width:none] lg:snap-none lg:gap-0 lg:overflow-visible lg:p-0">
          {steps.map(({ t, d, G }, i) => (
            <article
              key={t}
              className="xp-card relative flex w-[82vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[2px] border border-line bg-[color-mix(in_oklab,var(--fg)_3%,transparent)] p-7 sm:w-[60vw] lg:h-full lg:w-[38vw] lg:rounded-none lg:border-y-0 lg:border-r-0 lg:bg-transparent lg:p-14"
            >
              <span
                aria-hidden="true"
                className="xp-num text-outline pointer-events-none absolute -right-4 top-4 font-display text-[clamp(8rem,18vw,20rem)] leading-none opacity-60"
              >
                0{i + 1}
              </span>
              <G className="relative h-28 w-auto self-start text-accent lg:mt-[12vh] lg:h-40" />
              <div className="relative mt-16">
                <span className="eyebrow text-muted">Étape 0{i + 1}</span>
                <h3 className="mt-4 font-display text-4xl md:text-5xl">{t}</h3>
                <p className="mt-5 max-w-sm leading-relaxed text-muted">{d}</p>
              </div>
            </article>
          ))}
          <div className="hidden w-[10vw] shrink-0 lg:block" />
        </div>
      </div>
      <div className="absolute bottom-8 left-[var(--gutter)] right-[var(--gutter)] hidden h-px bg-line lg:block" aria-hidden="true">
        <div className="xp-progress h-px origin-left scale-x-0 bg-accent" />
      </div>
    </section>
  );
}
