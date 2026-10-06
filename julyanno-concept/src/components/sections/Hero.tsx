"use client";

import { useRef } from "react";
import { site, fullAddress } from "@/content/site";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";
import HeroShader from "../HeroShader";
import Magnetic from "../motion/Magnetic";
import Logo from "../ui/Logo";
import BookingButton from "../ui/BookingButton";
import OpenStatus from "../ui/OpenStatus";
import { ArrowDown } from "../ui/Icons";

const TAGLINE = ["Le style.", "La précision.", "Le détail."];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // État initial (avant la fin de l'intro)
      gsap.set(".h-title .logo-top", { opacity: 0 });
      gsap.set(".h-title .logo-bottom", { opacity: 0, x: 60 });
      gsap.set(".h-tag", { yPercent: 110 });
      gsap.set(".h-fade", { opacity: 0, y: 24 });
      gsap.set(".h-rule", { scaleX: 0 });

      const intro = gsap.timeline({ paused: true });
      intro
        // Le logo s'allume comme un néon, puis CONCEPT glisse en place
        .to(".h-title .logo-top", { keyframes: { opacity: [0, 1, 0.2, 1, 0.55, 1] }, duration: 0.9, ease: "none" })
        .to(".h-title .logo-bottom", { opacity: 1, x: 0, duration: 1.4 }, 0.55)
        .to(".h-rule", { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0.4)
        .fromTo(".h-title .logo-sheen", { attr: { x: -180 } }, { attr: { x: 760 }, duration: 1.6, ease: "power2.inOut" }, 0.9)
        .to(".h-tag", { yPercent: 0, duration: 1.2, stagger: 0.12 }, 0.6)
        .to(".h-fade", { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.9);

      // Reflet lumineux qui repasse sur le logo toutes les quelques secondes
      const sheen = gsap.fromTo(
        ".h-title .logo-sheen",
        { attr: { x: -180 } },
        { attr: { x: 760 }, duration: 1.8, ease: "power2.inOut", repeat: -1, repeatDelay: 5, paused: true },
      );
      intro.eventCallback("onComplete", () => sheen.play());

      const play = () => intro.play();
      if (window.__introDone) play();
      else window.addEventListener("intro:done", play, { once: true });

      // Scroll : le titre s'éloigne en profondeur, les lettres s'écartent
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 } })
        .to(".h-title", { yPercent: -35, scale: 0.9, opacity: 0.15, ease: "none" }, 0)
        .to(".h-content", { yPercent: -60, opacity: 0, ease: "none" }, 0)
        .to(".h-canvas", { scale: 1.15, ease: "none" }, 0);

      return () => window.removeEventListener("intro:done", play);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      data-theme="ink"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-bone"
      aria-labelledby="hero-title"
    >
      {/* Fond cinématographique */}
      <div className="h-canvas absolute inset-0 -z-10 will-change-transform">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_30%,rgba(198,161,91,.16),transparent_55%)]" />
        {site.heroVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-60"
            src={site.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <HeroShader className="absolute inset-0" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
      </div>

      <div className="h-content container-lux relative flex flex-1 flex-col justify-end pb-8 pt-[calc(var(--nav-h)+2rem)] md:pb-10">
        <div className="mb-auto flex items-start justify-between gap-6 pt-4 md:pt-10">
          <p className="h-fade eyebrow max-w-[16rem] leading-relaxed text-bone/60">
            Coiffeur homme &amp; barbier
            <br />
            Tucquegnieux — 54
          </p>
          <a href={site.socials.instagram ?? "#contact"} target="_blank" rel="noopener" className="h-fade link-underline eyebrow hidden text-bone/60 md:inline">
            @julyanno_concept
          </a>
        </div>

        <h1 id="hero-title" className="h-title origin-left will-change-transform">
          <span className="sr-only">JULYANNO Concept — salon de coiffure homme et barbier à Tucquegnieux</span>
          <Logo id="hero-logo" glow sheen decorative className="block h-auto w-full max-w-[1240px] overflow-visible text-bone" />
          <span aria-hidden="true" className="mt-6 flex items-center gap-5 md:mt-8">
            <span className="h-rule hairline block flex-1 origin-left !bg-bone/20" />
            <span className="eyebrow text-bone/50">Coupe · Barbe · Transformation</span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
          <p className="md:col-span-6 lg:col-span-5" aria-label={site.tagline}>
            {TAGLINE.map((t, i) => (
              <span key={t} className="block overflow-hidden" aria-hidden="true">
                <span className={`h-tag block font-display text-[clamp(1.6rem,3.2vw,2.9rem)] leading-[1.12] ${i === 2 ? "display-italic text-brass" : ""}`}>
                  {t}
                </span>
              </span>
            ))}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row md:col-span-6 md:justify-end lg:col-span-7">
            <div className="h-fade">
              <Magnetic className="w-full sm:w-auto">
                <BookingButton className="w-full sm:w-auto" />
              </Magnetic>
            </div>
            <div className="h-fade">
              <Magnetic className="w-full sm:w-auto">
                <a href="#salon" className="btn btn-ghost w-full sm:w-auto">
                  <span className="btn-label">
                    <span>Découvrir le salon</span>
                    <span aria-hidden="true">Découvrir le salon</span>
                  </span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="h-fade mt-12 flex items-center justify-between gap-6 border-t border-bone/10 pt-6 text-bone/70 md:mt-16">
          <OpenStatus />
          <span className="hidden text-xs tracking-wide text-bone/50 md:block">{fullAddress}</span>
          <a href="#salon" className="flex items-center gap-3" aria-label="Défiler vers la présentation">
            <span className="eyebrow hidden sm:inline">Défiler</span>
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-bone/20">
              <ArrowDown className="h-4 w-4 animate-[bob_2.2s_var(--ease-io)_infinite]" />
            </span>
          </a>
        </div>
      </div>
      <style>{`@keyframes bob{0%{transform:translateY(-140%)}45%,55%{transform:translateY(0)}100%{transform:translateY(140%)}}`}</style>
    </section>
  );
}
