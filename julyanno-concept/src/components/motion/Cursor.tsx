"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, isFinePointer, prefersReducedMotion } from "@/lib/gsap";

/**
 * Curseur personnalisé : point + anneau, qui grossit sur les éléments
 * interactifs et affiche un libellé sur [data-cursor="…"].
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    setEnabled(isFinePointer() && !prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    const d = dot.current;
    const r = ring.current;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, x: -100, y: -100 });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.55, ease: "power3" });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>("[data-cursor]");
      const interactive = t.closest("a, button, [role='button'], summary");
      if (labelled) {
        setLabel(labelled.dataset.cursor || "");
        gsap.to(r, { scale: 2.6, backgroundColor: "rgba(198,161,91,.92)", borderColor: "transparent", duration: 0.5 });
        gsap.to(d, { scale: 0, duration: 0.3 });
      } else if (interactive) {
        setLabel("");
        gsap.to(r, { scale: 1.6, backgroundColor: "rgba(236,230,218,.08)", borderColor: "rgba(198,161,91,.8)", duration: 0.5 });
        gsap.to(d, { scale: 0.5, duration: 0.3 });
      } else {
        setLabel("");
        gsap.to(r, { scale: 1, backgroundColor: "rgba(0,0,0,0)", borderColor: "rgba(198,161,91,.45)", duration: 0.5 });
        gsap.to(d, { scale: 1, duration: 0.3 });
      }
    };
    const hide = () => gsap.to([d, r], { opacity: 0, duration: 0.3 });
    const show = () => gsap.to([d, r], { opacity: 1, duration: 0.3 });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    document.documentElement.addEventListener("pointerenter", show);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.documentElement.removeEventListener("pointerenter", show);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={ring}
        className="fixed left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-[rgba(198,161,91,.45)] mix-blend-normal"
      >
        <span className="text-[4px] font-bold uppercase tracking-[0.2em] text-ink">{label}</span>
      </div>
      <div ref={dot} className="fixed left-0 top-0 h-[6px] w-[6px] rounded-full bg-brass" />
    </div>
  );
}
