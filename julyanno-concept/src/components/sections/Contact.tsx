import { site, fullAddress, mapsDirectionsUrl } from "@/content/site";
import { faq } from "@/lib/schema";
import RevealText from "../motion/RevealText";
import BookingButton from "../ui/BookingButton";
import SectionLabel from "../ui/SectionLabel";
import { ArrowUpRight, Facebook, Instagram, Mail, Phone, Pin, TikTok } from "../ui/Icons";

export default function Contact() {
  const { phone, email } = site.contact;
  const socials = [
    { href: site.socials.instagram, label: "Instagram", Icon: Instagram },
    { href: site.socials.facebook, label: "Facebook", Icon: Facebook },
    { href: site.socials.tiktok, label: "TikTok", Icon: TikTok },
  ].filter((s): s is { href: string; label: string; Icon: typeof Instagram } => Boolean(s.href));

  const rows = [
    { k: "Adresse", v: fullAddress, href: mapsDirectionsUrl, Icon: Pin, ext: true },
    ...(phone ? [{ k: "Téléphone", v: phone, href: `tel:${phone.replace(/\s/g, "")}`, Icon: Phone, ext: false }] : []),
    ...(email ? [{ k: "E-mail", v: email, href: `mailto:${email}`, Icon: Mail, ext: false }] : []),
  ];

  return (
    <section id="contact" data-theme="ink" className="section" aria-labelledby="contact-title">
      <div className="container-lux grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel index="09">Contact</SectionLabel>
          <RevealText as="h2" id="contact-title" className="display mt-8 text-[clamp(3rem,7.5vw,7.5rem)]" text="On se voit au salon." accent={["salon"]} />

          <div className="mt-12 space-y-6" data-reveal="fade">
            <p className="text-sm uppercase tracking-[0.2em] text-muted">Réservation</p>
            {site.bookingUrl ? (
              <p className="lede max-w-md">
                Réservez en ligne{site.bookingProvider ? ` sur ${site.bookingProvider}` : ""} : choisissez votre prestation et votre créneau, en quelques secondes.
              </p>
            ) : (
              <p className="lede max-w-md">
                Pour prendre rendez-vous, passez au salon aux heures d&apos;ouverture : on trouve le créneau ensemble.
              </p>
            )}
            <div className="flex flex-wrap gap-3 pt-2">
              {site.bookingUrl && <BookingButton />}
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener" className="btn btn-ghost">
                <Pin className="h-4 w-4" />
                <span className="btn-label">
                  <span>Itinéraire</span>
                  <span aria-hidden="true">Itinéraire</span>
                </span>
              </a>
              <a href="#horaires" className="btn btn-ghost">
                <span className="btn-label">
                  <span>Voir les horaires</span>
                  <span aria-hidden="true">Voir les horaires</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <ul className="border-t border-line" data-reveal="stagger">
            {rows.map(({ k, v, href, Icon, ext }) => (
              <li key={k}>
                <a
                  href={href}
                  {...(ext ? { target: "_blank", rel: "noopener" } : {})}
                  className="group flex items-center gap-5 border-b border-line py-7"
                >
                  <Icon className="h-5 w-5 shrink-0 text-accent" />
                  <span className="flex-1">
                    <span className="eyebrow block text-muted">{k}</span>
                    <span className="mt-1.5 block font-display text-xl md:text-2xl">{v}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener" className="group flex items-center gap-5 border-b border-line py-7">
                  <Icon className="h-5 w-5 shrink-0 text-accent" />
                  <span className="flex-1 font-display text-xl md:text-2xl">{label}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>

          {/* FAQ — utile aux visiteurs et au référencement local */}
          <div className="mt-16">
            <h3 className="eyebrow text-muted">Questions fréquentes</h3>
            <div className="mt-6 border-t border-line">
              {faq.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                    <span className="text-base font-medium leading-snug">{f.q}</span>
                    <span className="relative h-3 w-3 shrink-0" aria-hidden="true">
                      <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                      <span className="absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-500 group-open:rotate-90" />
                    </span>
                  </summary>
                  <p className="pb-6 pr-8 text-sm leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
