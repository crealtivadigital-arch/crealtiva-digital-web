import { IVA_ACTIVO, IVA_TASA } from "@/lib/constants";
import type { Package, Price, Stage } from "./types";

// Etiqueta corta para precios en línea (chips, selectores, listas)
export const IVA_LABEL = IVA_ACTIVO ? " + IVA" : "";

// Precio con IVA incluido, o null si no aplica (IVA apagado o precio a cotizar)
export function finalPrice(price: Price): string | null {
  if (!IVA_ACTIVO || price.amount === null) return null;
  const total = Math.round(price.amount * (1 + IVA_TASA) * 100) / 100;
  const decimals = Number.isInteger(total) ? 0 : 2;
  const main = `$${total.toLocaleString("es-EC", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
  const { prefix, suffix } = formatPrice(price);
  return [prefix?.toLowerCase(), main, suffix].filter(Boolean).join(" ");
}

// Precios escritos dentro de textos del catálogo (mantenimiento anual, valor por video).
// La inversión en pauta no pasa por aquí: se paga a la plataforma, no a Crealtiva.
export function withIvaInTexts(p: Package): Package {
  if (!IVA_ACTIVO) return p;
  return {
    ...p,
    includes: p.includes.map((t) => t.replace(/(\$\d+ al año)(?! \+ IVA)/g, `$1${IVA_LABEL}`)),
    details: p.details?.map((d) =>
      d.label === "Valor por video" && d.value.includes("$") && !d.value.includes("IVA") ? { ...d, value: d.value + IVA_LABEL } : d
    ),
  };
}

export function formatPrice(price: Price): { main: string; prefix?: string; suffix?: string } {
  if (price.amount === null) return { main: "A cotizar" };
  const main = `$${price.amount.toLocaleString("es-EC")}`;
  switch (price.mode) {
    case "desde":
      return { main, prefix: "Desde" };
    case "mensual":
      return { main, suffix: "/ mes" };
    case "por-lote":
      return { main, suffix: "/ lote" };
    default:
      return { main };
  }
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("es-EC", { day: "numeric", month: "long", year: "numeric" });
}

export const STAGES: Record<Stage, { label: string; short: string; description: string; tone: string }> = {
  arranque: {
    label: "Fase de arranque",
    short: "Arranque",
    description: "Estás empezando o necesitas ordenar tu presencia digital.",
    tone: "bg-teal/[0.12] text-teal",
  },
  crecimiento: {
    label: "Fase de crecimiento",
    short: "Crecimiento",
    description: "Ya tienes presencia y quieres más alcance, clientes y ventas.",
    tone: "bg-magenta/[0.12] text-magenta",
  },
  consolidacion: {
    label: "Fase de consolidación",
    short: "Consolidación",
    description: "Quieres operar como marca líder, con un sistema completo y escalable.",
    tone: "bg-green/[0.14] text-green",
  },
};

export const STAGE_ORDER: Stage[] = ["arranque", "crecimiento", "consolidacion"];
