"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CityScene from "@/components/home/CityScene";
import { lineHref } from "@/lib/content/links";

// Slider: la presencia digital como una ciudad. La web es la matriz y cada red una sucursal
// en un barrio distinto. La ilustración es una sola escena que se transforma en cada lámina;
// el texto se desplaza en horizontal. Avanza solo cada 5 s. El primer cambio ocurre siempre,
// para que quien llega vea cómo funciona; desde ahí, el mouse encima lo pausa.

const INTERVAL = 5000;

type IconName = "user" | "globe" | "network" | "chat" | "sparkle" | "calendar" | "megaphone" | "heart" | "rocket";

// Cada lámina: una frase corta y, según el tema, etiquetas, pares (canal → barrio) o una lista,
// para que el texto se lea rápido y no sea solo un párrafo.
type Slide = {
  kicker: string;
  title: string;
  lead: string;
  chips?: string[];
  pairs?: [string, string][];
  list?: { text: string; bad?: boolean }[];
  note?: string;
  icon: IconName;
  info?: { label: string; href: string };
};

const slides: Slide[] = [
  {
    kicker: "Tú y tu negocio",
    title: "Tú te encargas de tu negocio",
    lead: "Marketing no son solo redes: es una estrategia de posicionamiento digital. Por eso es clave entender cómo funciona un crecimiento digital real.",
    chips: ["Productos o servicios", "Cuentas", "Tu equipo"],
    note: "Tú sigue con tu negocio; nosotros construimos tu presencia.",
    icon: "user",
  },
  {
    kicker: "La matriz",
    title: "Tu web es como tu tienda principal",
    lead: "Es como tu casa en la gran ciudad digital que es internet. Ahí viven:",
    chips: ["Tu marca", "Tu catálogo", "Tu forma de atender"],
    note: "Pero un solo local cubre un solo punto del mapa.",
    icon: "globe",
    info: { label: "Sitios web", href: lineHref("diseno-web") },
  },
  {
    kicker: "Las sucursales",
    title: "Las redes son como sucursales en distintos centros comerciales",
    lead: "Cada una abre tu marca a un público diferente, con vitrinas pensadas para él.",
    chips: ["Facebook", "Instagram", "TikTok", "LinkedIn", "Google Business", "YouTube", "Aliados y otras webs"],
    icon: "network",
    info: { label: "Gestión de redes", href: lineHref("marketing-digital") },
  },
  {
    kicker: "Cada barrio, su idioma",
    title: "Cada sucursal le habla a su público",
    lead: "Cada canal tiene su público —más comercial, ejecutivo o de alto flujo— y le habla en su idioma:",
    pairs: [
      ["Instagram", "Centro comercial"],
      ["LinkedIn", "Zona de oficinas"],
      ["TikTok", "Barrio artístico"],
    ],
    icon: "chat",
    info: { label: "Contenido UGC", href: lineHref("modelos-contenido-organico") },
  },
  {
    kicker: "Calidad",
    title: "La calidad hace que tu marca se perciba por lo que vale",
    lead: "El diseño, la foto y el video deben representar la calidad real de tu negocio en cada vitrina.",
    note: "No sirve una matriz hermosa y una sucursal descuidada: el público juzga tu marca por lo que ve.",
    icon: "sparkle",
    info: { label: "Videos para redes", href: lineHref("videos-para-redes-sociales") },
  },
  {
    kicker: "Constancia",
    title: "Como una tienda sin atención: acumula polvo",
    lead: "No hay fórmula mágica: crecer es un trabajo continuo.",
    list: [
      { text: "Abrir todas las sucursales en un mes", bad: true },
      { text: "Y luego no publicar ni gestionar nada", bad: true },
    ],
    note: "El público pierde el interés y el foco de quién eres.",
    icon: "calendar",
    info: { label: "Marketing mensual", href: lineHref("marketing-digital") },
  },
  {
    kicker: "Pauta digital",
    title: "La publicidad es como la gran apertura",
    lead: "Activa e impulsa cada sucursal hasta que la tienda se establece.",
    chips: ["Google Ads", "Meta Ads", "TikTok Ads"],
    list: [{ text: "Atrae gente en la apertura" }, { text: "Ofertas especiales" }, { text: "Acciones de valor" }],
    icon: "megaphone",
    info: { label: "Pauta digital", href: lineHref("trafficker-digital") },
  },
  {
    kicker: "Contenido e interacción",
    title: "La conversación construye confianza",
    lead: "Tu marca gana credibilidad, confianza y renombre cuando:",
    list: [
      { text: "Tu público comenta, comparte y responde" },
      { text: "Deja reseñas en Google" },
      { text: "Colaboraciones e influencers cuentan su experiencia" },
    ],
    icon: "heart",
    info: { label: "Modelos e influencers", href: lineHref("modelos-contenido-organico") },
  },
  {
    kicker: "Resultado",
    title: "La ciudad digital te reconoce",
    lead: "Toda esta construcción le dice a internet que tu tienda es seria e importante y que todos deberían conocerla.",
    note: "Así se forma una red amplia que hace despegar tu marca.",
    icon: "rocket",
  },
];

export default function DigitalCityStory() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const [reduced, setReduced] = useState(false);
  // El alto del texto sigue a la lámina activa (no a la más larga): en celular cabe en pantalla
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [trackHeight, setTrackHeight] = useState<number>();

  useEffect(() => {
    const el = slideRefs.current[active];
    if (!el) return;
    const update = () => setTrackHeight(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // La pausa por mouse/foco solo aplica después del primer cambio de lámina.
  const paused = hovering && advanced;

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => {
      setActive((a) => (a + 1) % slides.length);
      setAdvanced(true);
    }, INTERVAL);
    return () => clearTimeout(t);
  }, [active, paused, reduced]);

  const go = (i: number) => {
    setActive((i + slides.length) % slides.length);
    setAdvanced(true);
  };

  return (
    <div
      className="overflow-hidden rounded-[2.5rem] bg-white/[0.04] ring-1 ring-white/10 md:grid md:grid-cols-2"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
      aria-roledescription="carrusel"
    >
      {/* Ilustración */}
      <div className="relative m-3 flex min-w-0 items-center justify-center overflow-hidden rounded-[2rem] city-panel p-2 pt-9 md:p-6 md:pt-12">
        <span className="absolute left-4 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] md:left-5 md:top-5 md:px-3 md:py-1 md:text-[11px] font-semibold text-cream/85">
          <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Ejemplo visual · una metáfora
        </span>
        <CityScene step={active} reduced={reduced} />
      </div>

      {/* Texto */}
      <div className="flex min-w-0 flex-col p-5 pt-2 md:p-8 md:pl-4 lg:p-10 lg:pl-6">
        <p className="hidden font-display text-sm text-cream/40 md:block">
          <span className="text-magenta">{String(active + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}
        </p>

        <div
          className="mt-3 overflow-hidden transition-[height] duration-500 md:mt-6"
          style={{ height: trackHeight }}
          aria-live={paused ? "polite" : "off"}
        >
          <div
            className="flex items-start transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {slides.map((s, i) => (
              <div
                key={s.kicker}
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                className="w-full shrink-0 pr-2"
                inert={i !== active}
                aria-roledescription="lámina"
                aria-label={`${i + 1} de ${slides.length}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-cream md:h-10 md:w-10 ${
                      i % 2 ? "bg-magenta" : "bg-teal"
                    }`}
                  >
                    <Icon name={s.icon} />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-widest text-teal">{s.kicker}</span>
                </div>
                <h3 className="mt-3 font-display text-xl leading-tight text-cream md:mt-5 md:text-[2rem]">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] font-light leading-relaxed text-cream/75 md:mt-4 md:text-lg">{s.lead}</p>
                {s.chips && (
                  <ul className="mt-4 flex flex-wrap gap-1.5 md:gap-2">
                    {s.chips.map((c) => (
                      <li key={c} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cream md:text-sm">
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
                {s.pairs && (
                  <ul className="mt-4 space-y-2">
                    {s.pairs.map(([a, b]) => (
                      <li key={a} className="flex items-center gap-2 text-sm md:text-base">
                        <span className="w-24 shrink-0 font-semibold text-cream">{a}</span>
                        <span aria-hidden className="text-magenta">→</span>
                        <span className="text-cream/70">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.list && (
                  <ul className="mt-4 space-y-1.5">
                    {s.list.map((it) => (
                      <li key={it.text} className="flex gap-2 text-sm text-cream/80 md:text-base">
                        <span aria-hidden className={`font-bold ${it.bad ? "text-magenta" : "text-teal"}`}>
                          {it.bad ? "✕" : "✓"}
                        </span>
                        {it.text}
                      </li>
                    ))}
                  </ul>
                )}
                {s.note && (
                  <p className="mt-4 border-l-2 border-magenta pl-3 text-sm font-semibold leading-snug text-cream md:text-base">
                    {s.note}
                  </p>
                )}
                {s.info && (
                  <Link
                    href={s.info.href}
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-teal/40 px-4 py-1.5 md:mt-6 text-sm font-semibold text-teal transition-colors hover:border-teal hover:bg-teal hover:text-cream"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v6M12 7.5v.5" strokeLinecap="round" />
                    </svg>
                    {s.info.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Controles */}
        <div className="mt-auto pt-4 md:pt-8">
          <div className="h-0.5 overflow-hidden rounded-full bg-white/10">
            <div
              key={`${active}-${paused}`}
              className="h-full origin-left bg-gradient-to-r from-teal to-magenta"
              style={{
                animation: reduced ? "none" : `story-progress ${INTERVAL}ms linear forwards`,
                animationPlayState: paused ? "paused" : "running",
                transform: reduced ? "scaleX(0)" : undefined,
              }}
            />
          </div>
          <div className="mt-3 flex items-center gap-3 md:mt-5 md:gap-4">
            <ArrowButton dir="prev" onClick={() => go(active - 1)} />
            <ArrowButton dir="next" onClick={() => go(active + 1)} />
            <div className="ml-auto flex flex-wrap justify-end gap-1.5">
              {slides.map((s, i) => (
                <button
                  key={s.kicker}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Ir a la lámina ${i + 1}: ${s.kicker}`}
                  aria-current={i === active}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    i === active ? "w-6 bg-magenta" : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Lámina anterior" : "Lámina siguiente"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-cream transition-colors hover:border-teal hover:bg-teal"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {dir === "prev" ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
      </svg>
    </button>
  );
}

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
      </>
    ),
    network: (
      <>
        <circle cx="12" cy="12" r="3" />
        <circle cx="4" cy="5" r="2" />
        <circle cx="20" cy="5" r="2" />
        <circle cx="4" cy="19" r="2" />
        <circle cx="20" cy="19" r="2" />
        <path d="M6 6.5l3.8 3.5M18 6.5l-3.8 3.5M6 17.5l3.8-3.5M18 17.5l-3.8-3.5" />
      </>
    ),
    chat: (
      <>
        <path d="M4 5h16v10H9l-5 4z" />
        <path d="M8 9h8M8 12h5" />
      </>
    ),
    sparkle: <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z" />,
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4M8 15l2.5 2.5L16 13" />
      </>
    ),
    megaphone: (
      <>
        <path d="M3 10v4h4l8 5V5L7 10z" />
        <path d="M19 9a4 4 0 010 6" />
      </>
    ),
    heart: <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />,
    rocket: (
      <>
        <path d="M12 3c3 2 5 5.5 5 10l-2 3H9l-2-3c0-4.5 2-8 5-10z" />
        <circle cx="12" cy="10" r="1.8" />
        <path d="M9 19l-1 2M15 19l1 2M12 19v3" />
      </>
    ),
  };
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
