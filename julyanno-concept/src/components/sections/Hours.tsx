"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { fmt, getOpenStatus, parisNow, type OpenStatus } from "@/lib/hours";
import RevealText from "../motion/RevealText";
import SectionLabel from "../ui/SectionLabel";

// Affichage du lundi au dimanche
const order = [1, 2, 3, 4, 5, 6, 0];

export default function Hours() {
  const [today, setToday] = useState<number | null>(null);
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const tick = () => {
      setToday(parisNow().day);
      setStatus(getOpenStatus());
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="horaires" data-theme="bone" className="section" aria-labelledby="horaires-title">
      <div className="container-lux grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="07">Horaires</SectionLabel>
          <RevealText as="h2" id="horaires-title" className="display mt-8 text-[clamp(3.2rem,8vw,8rem)]" text="Le fauteuil vous attend." accent={["attend"]} />

          <div className="mt-12 inline-flex flex-col gap-2 border-l border-accent pl-6" data-reveal="fade">
            <span className="eyebrow text-muted">En ce moment</span>
            <span className="font-display text-4xl md:text-5xl">
              {status ? status.label : "—"}
              {status?.open && <span className="ml-3 inline-block h-2.5 w-2.5 rounded-full bg-emerald-600 align-middle" />}
            </span>
            <span className="text-sm text-muted">{status?.detail}</span>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="hairline" data-reveal="line" />
          <dl data-reveal="stagger">
            {order.map((d) => {
              const h = site.hours[d];
              const isToday = d === today;
              return (
                <div
                  key={h.day}
                  className={`relative flex items-center justify-between gap-6 border-b border-line py-5 transition-colors md:py-6 ${
                    h.slot ? "" : "text-muted"
                  }`}
                >
                  <dt className="flex items-center gap-4">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${isToday ? "bg-accent" : "bg-transparent"}`}
                      aria-hidden="true"
                    />
                    <span className={`font-display text-2xl md:text-3xl ${isToday ? "display-italic" : ""}`}>{h.day}</span>
                    {isToday && <span className="eyebrow hidden text-accent sm:inline">Aujourd&apos;hui</span>}
                  </dt>
                  <dd className="text-right font-sans text-base tabular-nums tracking-wide md:text-lg">
                    {h.slot ? (
                      <>
                        {fmt(h.slot.open)} <span className="mx-1 text-accent">—</span> {fmt(h.slot.close)}
                      </>
                    ) : (
                      <span className="eyebrow">Fermé</span>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className="mt-6 text-sm text-muted" data-reveal="fade">
            Vendredi en nocturne jusqu&apos;à 21h — idéal après le travail.
          </p>
        </div>
      </div>
    </section>
  );
}
