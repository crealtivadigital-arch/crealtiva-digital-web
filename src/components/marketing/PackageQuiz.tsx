"use client";

import { useEffect, useRef, useState } from "react";
import QuizIcon, { Bulb } from "@/components/marketing/QuizIcon";
import QuizScene from "@/components/marketing/QuizScene";
import { contentMix, familyOf, questions, recommend, type Answers } from "@/content/marketing";
import { wa } from "@/lib/constants";

export type QuizPackage = { name: string; tagline?: string; price: string; final: string | null; family: string };

// Quiz de 7 preguntas, una a la vez: orienta hacia el plan de marketing ideal.
// La escena de al lado construye el negocio con cada respuesta (QuizScene).
export default function PackageQuiz({ pkgs }: { pkgs: Record<string, QuizPackage> }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [reduced, setReduced] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const done = step >= questions.length;
  const family = done ? familyOf(recommend(answers).slug).id : undefined;

  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  // Al cambiar de pregunta, el foco va al nuevo título (teclado y lectores de pantalla)
  useEffect(() => {
    const el = heading.current;
    if (!moved.current || !el) return;
    el.focus({ preventScroll: true });
    // En celular, si el título quedó arriba de la pantalla, la vista vuelve a él
    if (el.getBoundingClientRect().top < 80) el.scrollIntoView({ block: "center" });
  }, [step]);

  const go = (to: number) => {
    moved.current = true;
    setStep(to);
  };
  const q = questions[Math.min(step, questions.length - 1)];

  const choose = (value: string) => {
    if (q.multi) {
      const list = (answers[q.id] as string[] | undefined) ?? [];
      setAnswers({ ...answers, [q.id]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] });
      return;
    }
    setAnswers({ ...answers, [q.id]: value });
    // Destino fijo: un doble clic no se salta preguntas
    const next = step + 1;
    setTimeout(() => go(next), 420);
  };

  const restart = () => {
    setAnswers({});
    go(0);
  };

  return (
    <section id="quiz" className="relative scroll-mt-20 overflow-hidden surf-navy py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-magenta/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-teal/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal">Quiz · 1 minuto</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-cream md:text-5xl">Orientemos el servicio ideal para ti</h2>
          <p className="mt-4 text-base font-light leading-relaxed text-cream/70 md:text-lg">
            Responde 7 preguntas rápidas y te decimos qué plan de marketing encaja con tu negocio hoy, y por qué.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-[2rem] bg-white/[0.04] ring-1 ring-white/10 md:mt-12 lg:grid lg:grid-cols-[1fr_1.1fr]">
          {/* Escena */}
          <div className="relative m-2.5 flex items-center justify-center overflow-hidden rounded-[1.5rem] city-panel px-2 pb-2 pt-9 md:m-3 md:p-6 md:pt-12">
            <span className="absolute left-4 top-3 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-cream/85 md:left-5 md:top-5">
              {done ? "Tu nivel dentro de los 4 planes" : "Así se construye tu negocio"}
            </span>
            <QuizScene answers={answers} family={family} reduced={reduced} />
          </div>

          <div className="flex min-w-0 flex-col p-5 pt-3 md:p-8 lg:min-h-[34rem]">
            <Route step={step} onGo={go} />

            {!done ? (
              <div key={step} className="flex flex-1 flex-col animate-[quiz-in_0.35s_ease-out] motion-reduce:animate-none">
                <h3 ref={heading} tabIndex={-1} className="mt-6 font-display text-2xl leading-tight text-cream outline-none md:text-[1.75rem]">
                  {q.title}
                </h3>
                {q.hint && <p className="mt-1.5 text-sm text-cream/60">{q.hint}</p>}
                <div className={`mt-5 grid gap-2.5 md:gap-3 ${q.options.length > 3 ? "sm:grid-cols-2" : ""}`}>
                  {q.options.map((o) => {
                    const current = answers[q.id];
                    const selected = Array.isArray(current) ? current.includes(o.value as never) : current === o.value;
                    return (
                      <button
                        key={o.value}
                        type="button"
                        onClick={() => choose(o.value)}
                        aria-pressed={selected}
                        className={`spot spot-light group flex items-center gap-3.5 rounded-2xl px-3.5 py-3 text-left font-semibold text-cream ring-1 transition duration-300 ${
                          selected
                            ? "bg-teal/25 ring-teal shadow-[0_14px_34px_-16px_rgba(52,192,200,0.8)]"
                            : "bg-white/[0.06] ring-white/10 hover:-translate-y-0.5 hover:bg-white/10 hover:ring-teal/60"
                        }`}
                      >
                        <span
                          aria-hidden
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-cream shadow-lg transition ${
                            selected ? "grad-magenta" : "grad-teal"
                          }`}
                        >
                          <QuizIcon name={o.icon} />
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{o.label}</span>
                        <span
                          aria-hidden
                          className={`flex h-6 w-6 shrink-0 items-center justify-center border transition ${q.multi ? "rounded-md" : "rounded-full"} ${
                            selected ? "border-transparent bg-magenta" : "border-white/25"
                          }`}
                        >
                          <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition ${selected ? "scale-100" : "scale-0"}`} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-auto flex min-h-11 items-center justify-between pt-5">
                  <button
                    type="button"
                    onClick={() => go(Math.max(0, step - 1))}
                    disabled={step === 0}
                    className="py-2 text-sm font-semibold text-cream/60 hover:text-cream disabled:invisible"
                  >
                    ← Atrás
                  </button>
                  {(q.multi || answers[q.id]) && (
                    <button
                      type="button"
                      onClick={() => go(step + 1)}
                      disabled={!answers[q.id]?.length}
                      className="rounded-full btn-magenta px-6 py-2.5 text-sm font-semibold text-cream disabled:pointer-events-none disabled:opacity-35 disabled:grayscale"
                    >
                      Continuar →
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <Result answers={answers} pkgs={pkgs} onRestart={restart} headingRef={heading} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Avance como ruta de vuelo: una parada por pregunta. Las ya respondidas permiten volver.
function Route({ step, onGo }: { step: number; onGo: (i: number) => void }) {
  const total = questions.length;
  const at = Math.min(step, total);
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-8 flex-1">
        <div aria-hidden className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/15" />
        <div
          aria-hidden
          className="absolute left-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-teal to-magenta transition-[width] duration-700"
          style={{ width: `${(at / total) * 100}%` }}
        />
        {questions.map((q, i) => (
          <button
            key={q.id}
            type="button"
            onClick={() => onGo(i)}
            disabled={i >= at}
            aria-label={`Volver a la pregunta ${i + 1}: ${q.title}`}
            className="absolute top-0 flex h-8 w-7 -translate-x-1/2 items-center justify-center"
            style={{ left: `${(i / total) * 100}%` }}
          >
            <span className={`h-2.5 w-2.5 rounded-full ring-4 ring-navy transition-colors duration-500 ${i < at ? "bg-teal" : "bg-[#4a4a66]"}`} />
          </button>
        ))}
        <span
          aria-hidden
          className="pointer-events-none absolute top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full grad-magenta text-cream shadow-lg transition-[left] duration-700 ease-[cubic-bezier(0.3,0.7,0.2,1)]"
          style={{ left: `${(at / total) * 100}%` }}
        >
          <QuizIcon name="plane" className="h-4 w-4" />
        </span>
      </div>
      <span className="w-12 shrink-0 text-right text-xs font-semibold text-cream/70">{step >= total ? "Listo" : `${step + 1} / ${total}`}</span>
    </div>
  );
}

function Result({
  answers,
  pkgs,
  onRestart,
  headingRef,
}: {
  answers: Answers;
  pkgs: Record<string, QuizPackage>;
  onRestart: () => void;
  headingRef: React.Ref<HTMLHeadingElement>;
}) {
  const rec = recommend(answers);
  const pkg = pkgs[rec.slug];
  const alt = rec.alternative ? pkgs[rec.alternative] : undefined;

  const summary = questions
    .map((q) => {
      const v = answers[q.id];
      const labels = (Array.isArray(v) ? v : [v]).map((x) => q.options.find((o) => o.value === x)?.label).filter(Boolean);
      return labels.length ? `${q.title.replace(/[¿?]/g, "")}: ${labels.join(", ")}` : null;
    })
    .filter(Boolean)
    .join("\n");
  const message = `Hola, hice el quiz de Marketing Digital y me recomendó el plan ${pkg?.name}.\n\n${summary}\n\n¿Podemos conversar?`;

  const compare = () => {
    if (!rec.alternative) return;
    window.dispatchEvent(new CustomEvent("compare:set", { detail: { a: rec.slug, b: rec.alternative } }));
    document.getElementById("comparar")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="animate-[quiz-in_0.35s_ease-out] motion-reduce:animate-none">
      <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-magenta-light">Tu plan ideal es</p>
      <h3 ref={headingRef} tabIndex={-1} className="mt-2 font-display text-3xl leading-tight text-cream outline-none md:text-4xl">{pkg?.name}</h3>
      <p className="mt-2 text-lg font-semibold text-[#86D3D7]">{pkg?.price}</p>
      {pkg?.final && <p className="text-xs text-cream/65">Precio final incluido IVA: {pkg.final}</p>}

      {/* Lo que recibe cada mes, según el catálogo */}
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Contenido al mes">
        {(contentMix[rec.slug] ?? []).map((c, i) => (
          <li key={c.label} className={`min-w-[5.25rem] flex-1 rounded-xl px-3 py-2.5 text-center text-cream ${i % 2 ? "grad-magenta" : "grad-teal"}`}>
            <span className="block font-display text-2xl leading-none">{c.n}</span>
            <span className="mt-1 block text-[11px] font-semibold">{c.label} al mes</span>
          </li>
        ))}
      </ul>

      <ul className="mt-5 space-y-2">
        {rec.reasons.map((r) => (
          <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-cream/80">
            <span aria-hidden className="font-bold text-teal">✓</span>
            {r}
          </li>
        ))}
      </ul>

      {rec.tips.length > 0 && (
        <ul className="mt-5 space-y-2">
          {rec.tips.map((t) => (
            <li key={t.href} className="flex flex-wrap items-center gap-x-2 rounded-xl bg-white/[0.06] px-4 py-3 text-sm text-cream/80 ring-1 ring-white/10">
              <Bulb />
              <span>{t.text}</span>
              <a href={t.href} className="font-semibold text-magenta-light hover:underline">
                {t.label} →
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-7 flex flex-wrap gap-3">
        <a
          href={`#${rec.slug}`}
          className="rounded-full btn-magenta px-6 py-3 text-sm font-semibold text-cream"
        >
          Ver el plan {pkg?.name.replace("Crealtiva ", "")}
        </a>
        {alt && (
          <button
            type="button"
            onClick={compare}
            className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-teal hover:bg-teal/20"
          >
            Comparar con {alt.name.replace("Crealtiva ", "")}
          </button>
        )}
        <a
          href={wa(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:border-teal hover:bg-teal/20"
        >
          Hablar por WhatsApp
        </a>
      </div>
      <button type="button" onClick={onRestart} className="mt-5 text-sm font-semibold text-cream/60 hover:text-cream">
        ↺ Repetir el quiz
      </button>
    </div>
  );
}
