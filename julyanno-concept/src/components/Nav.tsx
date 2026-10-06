"use client";

import { useEffect, useRef, useState } from "react";
import { site, fullAddress, mapsDirectionsUrl } from "@/content/site";
import { gsap } from "@/lib/gsap";
import BookingButton from "./ui/BookingButton";
import OpenStatus from "./ui/OpenStatus";
import { LogoImg } from "./ui/Logo";

const links = [
  { href: "#salon", label: "Le salon" },
  { href: "#prestations", label: "Prestations" },
  { href: "#galerie", label: "Réalisations" },
  { href: "#horaires", label: "Horaires" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Masquage au scroll descendant, réapparition au scroll montant
  useEffect(() => {
    let last = window.scrollY;
    let hidden = false;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const goingDown = y > last && y > 300;
      if (goingDown !== hidden && !open) {
        hidden = goingDown;
        gsap.to(bar.current, { yPercent: hidden ? -110 : 0, duration: 0.7, ease: "expo.out" });
      }
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // Menu plein écran (mobile / tablette)
  useEffect(() => {
    const m = menu.current;
    if (!m) return;
    if (open) {
      window.__lenis?.stop();
      document.body.style.overflow = "hidden";
      gsap.set(m, { display: "flex" });
      gsap.fromTo(m, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 1, ease: "expo.inOut" });
      gsap.fromTo(m.querySelectorAll(".menu-item"), { yPercent: 110 }, { yPercent: 0, stagger: 0.06, delay: 0.35, duration: 1 });
      gsap.fromTo(m.querySelectorAll(".menu-foot"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, delay: 0.6, stagger: 0.08 });
    } else {
      window.__lenis?.start();
      document.body.style.overflow = "";
      gsap.to(m, {
        clipPath: "circle(0% at 100% 0%)",
        duration: 0.8,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(m, { display: "none" });
        },
      });
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-700 ${
          scrolled && !open ? "border-b border-line bg-bg/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav className="container-lux flex h-[var(--nav-h)] items-center justify-between gap-6" aria-label="Navigation principale">
          <a href="#top" className="relative z-[2]" aria-label="JULYANNO Concept — accueil">
            <LogoImg alt="" className="h-[22px] w-auto md:h-[26px]" />
          </a>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-underline eyebrow whitespace-nowrap !tracking-[0.24em] pb-1 text-fg/80 transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-3">
            <span className="mr-4 hidden whitespace-nowrap text-muted min-[1440px]:block">
              <OpenStatus />
            </span>
            <BookingButton className="!hidden !min-h-11 !px-5 sm:!inline-flex" label="Rendez-vous" />
            <button
              type="button"
              className="relative z-[2] grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ${open ? "translate-y-[6px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <div
        ref={menu}
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-0 z-40 hidden flex-col justify-between bg-ink px-[var(--gutter)] pb-10 pt-[calc(var(--nav-h)+2rem)] text-bone"
      >
        <ul className="space-y-1">
          {links.map((l, i) => (
            <li key={l.href} className="overflow-hidden">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="menu-item flex items-baseline gap-4 py-1 font-display text-[clamp(2.6rem,11vw,5rem)] leading-[1.05]"
              >
                <span className="eyebrow text-brass">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-6">
          <div className="menu-foot">
            <BookingButton className="w-full" />
          </div>
          <div className="menu-foot flex items-end justify-between gap-4 text-sm text-bone/60">
            <a href={mapsDirectionsUrl} target="_blank" rel="noopener" className="max-w-[60%] leading-relaxed">
              {fullAddress}
            </a>
            <OpenStatus />
          </div>
        </div>
      </div>
      <span className="sr-only">{site.name}</span>
    </>
  );
}
