"use client";

import { useRef } from "react";
import { site } from "@/content/site";
import { gsap, isFinePointer, prefersReducedMotion } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/useIsoLayoutEffect";
import Magnetic from "../motion/Magnetic";
import { ArrowUpRight } from "../ui/Icons";

export default function FinalCta() {
  const root = useRef<HTMLElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".cta-line > span", {
        yPercent: 110,
        stagger: 0.1,
        duration: 1.4,
        scrollTrigger: { trigger: el, start: "top 70%" },
      });
      gsap.from(".cta-btn", { scale: 0.4, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 60%" } });
      gsap.fromTo(".cta-ring", { rotate: 0 }, { rotate: 360, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    }, el);

    // Halo lumineux qui suit le curseur
    if (isFinePointer() && glow.current) {
      const g = glow.current;
      const xTo = gsap.quickTo(g, "x", { duration: 1.2, ease: "power3" });
      const yTo = gsap.quickTo(g, "y", { duration: 1.2, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo(e.clientX - r.left - r.width / 2);
        yTo(e.clientY - r.top - r.height / 2);
      };
      el.addEventListener("pointermove", move);
      return () => {
        el.removeEventListener("pointermove", move);
        ctx.revert();
      };
    }
    return () => ctx.revert();
  }, []);

  const external = Boolean(site.bookingUrl);

  return (
    <section ref={root} id="reserver" data-theme="ink" className="relative isolate overflow-hidden py-32 md:py-48" aria-labelledby="cta-title">
      <div
        ref={glow}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -ml-[30vmax] -mt-[30vmax] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,.18),transparent_60%)]"
      />
      <div className="container-lux flex flex-col items-center text-center">
        <p className="eyebrow text-muted">Prochaine étape</p>
        <h2 id="cta-title" className="display mt-8 text-[clamp(3.2rem,10.5vw,12rem)]">
          <span className="cta-line block overflow-hidden pb-[0.06em]">
            <span className="block">Votre meilleure</span>
          </span>
          <span className="cta-line block overflow-hidden pb-[0.06em]">
            <span className="display-italic block text-accent">version.</span>
          </span>
        </h2>

        <Magnetic strength={0.4} className="cta-btn mt-14 md:mt-20">
          <a
            href={site.bookingUrl ?? "#contact"}
            {...(external ? { target: "_blank", rel: "noopener" } : {})}
            className="group relative grid h-44 w-44 place-items-center rounded-full bg-bone text-ink transition-colors duration-700 hover:bg-brass md:h-56 md:w-56"
            aria-label="Prendre rendez-vous"
          >
            <svg viewBox="0 0 200 200" className="cta-ring absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]" aria-hidden="true">
              <defs>
                <path id="circ" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
              </defs>
              <text className="fill-current text-[11.5px] font-semibold uppercase tracking-[0.42em]">
                <textPath href="#circ">Prendre rendez-vous · JULYANNO Concept ·</textPath>
              </text>
            </svg>
            <ArrowUpRight className="h-10 w-10 transition-transform duration-700 ease-lux group-hover:rotate-45" />
          </a>
        </Magnetic>
      </div>
    </section>
  );
}
