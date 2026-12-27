import Orbit from "@/components/site/Orbit";

export type HeroTone = "teal" | "magenta" | "green";

const lights: Record<HeroTone, [string, string]> = {
  teal: ["bg-teal/30", "bg-magenta/[0.14]"],
  magenta: ["bg-magenta/20", "bg-teal/25"],
  green: ["bg-green/50", "bg-teal/20"],
};

// Fondo de las cabeceras navy: dos luces de marca y la órbita. El tono cambia según la sección.
export default function HeroLights({ tone = "teal", orbit = "-right-40 top-2 w-[720px]" }: { tone?: HeroTone; orbit?: string }) {
  const [a, b] = lights[tone];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`drift absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full blur-[110px] ${a}`} />
      <div className={`drift absolute -bottom-56 left-[8%] h-[26rem] w-[26rem] rounded-full blur-[110px] [animation-delay:-8s] ${b}`} />
      <Orbit id={`orbita-${tone}`} className={orbit} />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-teal/60 to-transparent" />
    </div>
  );
}
