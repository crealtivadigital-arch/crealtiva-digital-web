"use client";
import { useState } from "react";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
  bg?: "navy" | "cream";
}

export default function FAQ({ items, title = "Preguntas Frecuentes", bg = "navy" }: FAQProps) {
  const [open, setOpen] = useState<number | null>(null);
  const isDark = bg === "navy";

  return (
    <section className={`${isDark ? "surf-navy" : "surf-cream"} py-20`}>
      <div className="max-w-3xl mx-auto px-6">
        <h2
          className={`font-grotesk font-bold text-2xl md:text-3xl mb-10 ${isDark ? "text-cream" : "text-navy"}`}
        >
          {title}
        </h2>
        <div className="flex flex-col gap-3">
          {items.map((item, i) => (
            <div
              key={i}
              className={`rounded-card border ${
                isDark
                  ? "border-white/10 bg-white/[0.04]"
                  : "border-navy/10 bg-white shadow-depth"
              } overflow-hidden`}
            >
              <button
                className={`w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-grotesk font-semibold text-sm md:text-base ${
                  isDark ? "text-cream" : "text-navy"
                }`}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                // Solo se mide al abrir (ver Medicion.tsx)
                data-evento={open === i ? undefined : "faq_abierta"}
                data-pregunta={item.q}
              >
                <span>{item.q}</span>
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center text-xs transition-transform ${
                    isDark ? "border-white/20 text-cream/50" : "border-navy/20 text-navy/50"
                  } ${open === i ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              <div
                className={`grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none ${
                  open === i ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                <div
                  className={`px-6 pb-5 font-sans text-sm leading-relaxed ${
                    isDark ? "text-cream/55" : "text-navy/60"
                  }`}
                >
                  {item.a}
                </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
