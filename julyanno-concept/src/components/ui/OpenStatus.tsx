"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type OpenStatus as S } from "@/lib/hours";

/** Statut d'ouverture en temps réel (heure de Paris). */
export default function OpenStatus({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<S | null>(null);
  useEffect(() => {
    const tick = () => setStatus(getOpenStatus());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-live="polite">
      <span className={status?.open ? "text-emerald-400" : "text-brass"}>
        <span className={`block ${status?.open ? "pulse-dot" : "h-[7px] w-[7px] rounded-full bg-current opacity-80"}`} />
      </span>
      <span className="eyebrow !tracking-[0.22em]">
        {status ? (
          <>
            {status.label} <span className="opacity-60">· {status.detail}</span>
          </>
        ) : (
          <span className="opacity-0">Statut</span>
        )}
      </span>
    </span>
  );
}
