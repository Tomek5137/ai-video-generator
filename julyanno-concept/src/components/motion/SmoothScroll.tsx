"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
    __motionReady?: boolean;
  }
}

/**
 * Défilement inertiel (desktop uniquement — le tactile garde son scroll natif)
 * + système global d'animations déclaratives via attributs data-*.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    let lenis: Lenis | undefined;

    if (!reduced) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // Ancres internes fluides
      const onClick = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
        if (!a) return;
        const id = a.getAttribute("href")!;
        const el = id === "#" ? document.body : document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis!.scrollTo(el as HTMLElement, { offset: id === "#top" ? 0 : -10, duration: 1.6 });
        history.replaceState(null, "", id);
      };
      document.addEventListener("click", onClick);

      const ctx = setupReveals();
      window.__motionReady = true;
      return () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(raf);
        lenis?.destroy();
        ctx.revert();
      };
    }

    document.documentElement.classList.remove("js-motion");
    window.__motionReady = true;
  }, []);

  return null;
}

function setupReveals() {
  return gsap.context(() => {
    const mm = gsap.matchMedia();

    // Mots qui montent depuis un masque
    gsap.utils.toArray<HTMLElement>('[data-reveal="words"]').forEach((el) => {
      gsap.set(el, { opacity: 1 });
      gsap.from(el.querySelectorAll(".word-inner"), {
        yPercent: 110,
        rotate: 4,
        duration: 1.3,
        stagger: 0.045,
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    });

    // Fondu + translation
    gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: "top 90%" },
        },
      );
    });

    // Groupes en cascade
    gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
      gsap.set(el, { opacity: 1 });
      gsap.from(el.children, {
        opacity: 0,
        y: 36,
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });

    // Filets qui se dessinent
    gsap.utils.toArray<HTMLElement>('[data-reveal="line"]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 1, scaleX: 0 },
        { scaleX: 1, duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 92%" } },
      );
    });

    // Rideau (images / tuiles)
    gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
      const inner = el.querySelector("[data-clip-inner]");
      gsap.set(el, { opacity: 1 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%" } });
      tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" });
      if (inner) tl.fromTo(inner, { scale: 1.35 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.1);
    });

    // Texte qui s'allume au fil du scroll
    gsap.utils.toArray<HTMLElement>('[data-reveal="scrub"]').forEach((el) => {
      gsap.set(el, { opacity: 1 });
      gsap.fromTo(
        el.querySelectorAll(".word"),
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
    });

    // Parallaxe (desktop & tablette ; réduit sur mobile)
    mm.add({ isDesktop: "(min-width: 768px)", isMobile: "(max-width: 767px)" }, (c) => {
      const factor = c.conditions?.isMobile ? 0.45 : 1;
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax) * factor;
        gsap.fromTo(
          el,
          { yPercent: -speed * 50 },
          {
            yPercent: speed * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    // Recalcul quand les polices sont prêtes
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });
}
