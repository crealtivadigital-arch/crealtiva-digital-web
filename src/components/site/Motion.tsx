"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Movimiento de todo el sitio público, sin librerías y sin tocar cada página:
// - transición entre páginas  - aparición de bloques al bajar  - luz de tarjetas que sigue al cursor
// Nada se oculta de antemano: si este código no corre, el contenido se ve igual.
export default function Motion() {
  const pathname = usePathname();
  const first = useRef(true);
  const bar = useRef<HTMLDivElement>(null);

  // Página nueva: aparece desde transparente y la línea superior se completa
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced()) return;
    document.querySelector("main")?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: "ease-out" });
    const el = bar.current;
    el?.getAnimations().forEach((a) => a.cancel());
    el?.animate(
      [
        { transform: "scaleX(0.6)", opacity: 1 },
        { transform: "scaleX(1)", opacity: 1, offset: 0.6 },
        { transform: "scaleX(1)", opacity: 0 },
      ],
      { duration: 550, easing: "ease-out" },
    );
  }, [pathname]);

  // Al tocar un enlace interno, la línea superior avanza mientras carga
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced()) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank" || a.origin !== location.origin || a.pathname === location.pathname) return;
      bar.current?.animate(
        [
          { transform: "scaleX(0)", opacity: 1 },
          { transform: "scaleX(0.6)", opacity: 1 },
        ],
        { duration: 1200, easing: "ease-out" },
      );
    };
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const fine = window.matchMedia("(hover: hover)").matches;
    document.addEventListener("click", onClick);
    if (fine) document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  // Bloques que entran al bajar; los de una misma fila entran por turnos
  useEffect(() => {
    if (reduced()) return;
    const io = new IntersectionObserver((entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          io.unobserve(e.target);
          e.target.animate(
            [
              { opacity: 0, transform: "translateY(26px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 650, delay: Math.min(i, 5) * 70, easing: EASE, fill: "backwards" },
          );
        });
    });
    for (const el of targets()) {
      // Lo que ya está a la vista (o por encima) no se anima
      if (el.getBoundingClientRect().top > window.innerHeight) io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div
      ref={bar}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-teal via-[#34C0C8] to-magenta opacity-0"
    />
  );
}

function targets(): Element[] {
  const out: Element[] = [];
  document.querySelectorAll("main section > .mx-auto").forEach((box) => {
    for (const child of box.children) {
      const group = child.matches(".grid, ul, ol, [class*='columns-']") && child.children.length > 1 && child.children.length <= 16;
      out.push(...(group ? child.children : [child]));
    }
  });
  return out;
}
