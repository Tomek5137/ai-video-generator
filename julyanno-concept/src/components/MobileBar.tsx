"use client";

import { useEffect, useState } from "react";
import { site, mapsDirectionsUrl } from "@/content/site";
import { Pin } from "./ui/Icons";

/** Barre d'action collante, pensée pour le pouce (mobile uniquement). */
export default function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const external = Boolean(site.bookingUrl);

  return (
    <div
      className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex gap-2 rounded-full border border-white/10 bg-ink/80 p-1.5 text-bone shadow-[0_20px_60px_rgba(0,0,0,.5)] backdrop-blur-xl transition-all duration-700 ease-lux md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[140%] opacity-0"
      }`}
    >
      <a
        href={site.bookingUrl ?? "#contact"}
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
        className="flex h-12 flex-1 items-center justify-center rounded-full bg-bone text-[0.7rem] font-bold uppercase tracking-[0.22em] text-ink active:scale-[0.98]"
      >
        Prendre rendez-vous
      </a>
      <a
        href={mapsDirectionsUrl}
        target="_blank"
        rel="noopener"
        className="grid h-12 w-12 place-items-center rounded-full border border-white/15 active:scale-95"
        aria-label="Itinéraire vers le salon"
      >
        <Pin className="h-5 w-5" />
      </a>
    </div>
  );
}
