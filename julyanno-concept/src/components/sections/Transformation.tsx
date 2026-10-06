"use client";

import { useRef } from "react";
import { servicesBy } from "@/content/site";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";
import BookingButton from "../ui/BookingButton";
import SectionLabel from "../ui/SectionLabel";

/**
 * Section épinglée : « AVANT » au contour se fait recouvrir par « APRÈS »
 * en laiton plein, piloté par le scroll — métaphore visuelle de la
 * transformation, sans photo inventée.
 */
export default function Transformation() {
  const root = useRef<HTMLElement>(null);
  const offers = servicesBy("transformation");

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top top", end: "+=140%", pin: true, scrub: 0.8 },
          })
          .fromTo(".tf-after", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" })
          .fromTo(".tf-blade", { left: "0%" }, { left: "100%", ease: "none" }, 0)
          .to(".tf-before", { opacity: 0.12, ease: "none" }, 0)
          .from(".tf-copy", { opacity: 0, y: 50, ease: "power2.out", duration: 0.4 }, 0.6);
      });
      mm.add("(max-width: 767px)", () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ".tf-stage", start: "top 75%", end: "bottom 35%", scrub: 0.6 } })
          .fromTo(".tf-after", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" })
          .fromTo(".tf-blade", { left: "0%" }, { left: "100%", ease: "none" }, 0);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="transformation"
      data-theme="ink"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-28"
      aria-labelledby="tf-title"
    >
      <div className="container-lux">
        <SectionLabel index="06">Transformation</SectionLabel>

        <div className="tf-stage relative mt-12 select-none md:mt-16" aria-hidden="true">
          <p className="tf-before text-outline display pt-[0.18em] text-[clamp(4.5rem,21vw,22rem)] leading-[0.8]">AVANT</p>
          <p className="tf-after display absolute inset-0 pt-[0.18em] text-[clamp(4.5rem,21vw,22rem)] leading-[0.8] text-accent">APRÈS</p>
          <span className="tf-blade absolute -bottom-4 -top-4 w-px bg-gradient-to-b from-transparent via-bone to-transparent shadow-[0_0_24px_rgba(236,230,218,.6)]" />
        </div>

        <div className="tf-copy mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="tf-title" className="font-display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.05]">
              Changer de coupe,
              <br />
              <span className="display-italic text-accent">changer d&apos;allure.</span>
            </h2>
            <p className="lede mt-6 max-w-md">
              Longueur aux épaules, barbe fournie : on repart de la matière pour construire une nouvelle allure.
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            {offers.map((s) => (
              <div key={s.name} className="flex items-end justify-between gap-6 border-b border-line py-6">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl">{s.name}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {s.duration}
                    {s.detail ? ` · ${s.detail}` : ""}
                  </p>
                </div>
                <span className="font-display text-4xl leading-none tabular-nums md:text-5xl">
                  {s.price}
                  <span className="text-xl text-accent">€</span>
                </span>
              </div>
            ))}
            <div className="mt-10">
              <BookingButton label="Réserver ma transformation" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
