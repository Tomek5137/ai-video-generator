"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Le site « se transforme » en descendant : chaque section porteuse de
 * data-theme recolore l'ensemble de la page quand elle passe au centre.
 */
export default function ThemeShift() {
  useEffect(() => {
    const root = document.documentElement;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
    const triggers = sections.map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => {
          if (self.isActive) root.dataset.theme = el.dataset.theme!;
        },
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);
  return null;
}
