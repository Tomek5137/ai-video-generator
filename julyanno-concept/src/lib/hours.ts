import { site } from "@/content/site";

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export const fmt = (hhmm: string) => {
  const [h, m] = hhmm.split(":");
  return `${Number(h)}h${m}`;
};

/** Heure locale du salon (Europe/Paris), quel que soit le fuseau du visiteur. */
export function parisNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return { day: days.indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type OpenStatus =
  | { open: true; label: string; detail: string }
  | { open: false; label: string; detail: string };

export function getOpenStatus(date = new Date()): OpenStatus {
  const { day, minutes } = parisNow(date);
  const today = site.hours[day].slot;
  if (today && minutes >= toMin(today.open) && minutes < toMin(today.close)) {
    return { open: true, label: "Ouvert", detail: `jusqu'à ${fmt(today.close)}` };
  }
  if (today && minutes < toMin(today.open)) {
    return { open: false, label: "Fermé", detail: `ouvre aujourd'hui à ${fmt(today.open)}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const slot = site.hours[d].slot;
    if (slot) {
      const when = i === 1 ? "demain" : site.hours[d].day.toLowerCase();
      return { open: false, label: "Fermé", detail: `ouvre ${when} à ${fmt(slot.open)}` };
    }
  }
  return { open: false, label: "Fermé", detail: "" };
}
