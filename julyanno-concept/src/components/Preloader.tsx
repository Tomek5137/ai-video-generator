"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

declare global {
  interface Window {
    __introDone?: boolean;
  }
}

const finish = () => {
  window.__introDone = true;
  window.dispatchEvent(new Event("intro:done"));
};

/**
 * Intro courte (≈1,6 s), uniquement à la première visite de la session.
 * Les visites suivantes passent directement au hero (classe html.intro-seen
 * posée avant le premier rendu, cf. layout).
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const html = document.documentElement;
    if (!el || html.classList.contains("intro-seen") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (el) el.style.display = "none";
      finish();
      return;
    }
    try {
      sessionStorage.setItem("jc-intro", "1");
    } catch {}
    window.__lenis?.stop();

    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        el.style.display = "none";
        window.__lenis?.start();
      },
    });
    tl.from(el.querySelectorAll(".pl-letter"), { yPercent: 120, duration: 0.9, stagger: 0.04, ease: "expo.out" })
      .to(counter, {
        v: 100,
        duration: 1.0,
        ease: "power2.inOut",
        onUpdate: () => {
          if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
        },
      }, 0)
      .to(el.querySelector(".pl-bar"), { scaleX: 1, duration: 1.0, ease: "power2.inOut" }, 0)
      .to(el.querySelectorAll(".pl-letter"), { yPercent: -120, duration: 0.6, stagger: 0.025, ease: "expo.in" }, 1.05)
      .add(finish, 1.45)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.0, ease: "expo.inOut" }, 1.35);

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={root}
      className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-bone"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      aria-hidden="true"
    >
      <div className="overflow-hidden">
        <div className="flex font-display text-[clamp(2.5rem,9vw,7rem)] tracking-[0.12em]">
          {"JULYANNO".split("").map((l, i) => (
            <span key={i} className="pl-letter inline-block">
              {l}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute bottom-10 left-[var(--gutter)] right-[var(--gutter)] flex items-end justify-between gap-6">
        <span className="eyebrow opacity-60">Tucquegnieux</span>
        <div className="mx-6 mb-[0.4rem] h-px flex-1 bg-white/10">
          <div className="pl-bar h-px origin-left scale-x-0 bg-brass" />
        </div>
        <span ref={count} className="font-display text-3xl tabular-nums">000</span>
      </div>
    </div>
  );
}
