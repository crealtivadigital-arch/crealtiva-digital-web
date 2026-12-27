import { finalPrice } from "@/lib/content/format";
import type { Price } from "@/lib/content/types";

// "+ IVA · Precio final incluido IVA: $X". No muestra nada mientras IVA_ACTIVO esté apagado (constants.ts).
export default function IvaNote({ price, className = "" }: { price: Price; className?: string }) {
  const total = finalPrice(price);
  if (!total) return null;
  return (
    <span className={`block text-xs font-normal leading-snug ${className}`}>
      + IVA · Precio final incluido IVA: <strong className="font-semibold">{total}</strong>
    </span>
  );
}
