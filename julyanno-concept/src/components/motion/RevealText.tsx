import { createElement, type ElementType, type ReactNode } from "react";

type Props = {
  as?: ElementType;
  text: string;
  className?: string;
  /** "words" : montée masquée — "scrub" : s'allume au scroll */
  mode?: "words" | "scrub";
  /** Mots (sans ponctuation) à mettre en italique/accent */
  accent?: string[];
  id?: string;
};

/** Découpe un texte en mots animables, sans casser l'accessibilité. */
export default function RevealText({ as = "p", text, className, mode = "words", accent = [], id }: Props) {
  const words = text.split(" ");
  const children: ReactNode = (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const clean = w.replace(/[.,;:!?«»]/g, "");
          const isAccent = accent.includes(clean);
          const content = (
            <span className={isAccent ? "display-italic text-accent" : undefined}>{w}</span>
          );
          return mode === "words" ? (
            <span key={i} className="word overflow-hidden align-top pb-[0.1em] -mb-[0.1em]">
              <span className="word-inner inline-block will-change-transform">{content}</span>
              {i < words.length - 1 ? " " : ""}
            </span>
          ) : (
            <span key={i} className="word">
              {content}
              {i < words.length - 1 ? " " : ""}
            </span>
          );
        })}
      </span>
    </>
  );
  return createElement(as, { className, "data-reveal": mode, id }, children);
}
