// Órbita del isotipo como recurso gráfico: elipse punteada, estela de luz y el avión recorriéndola.
// Con movimiento reducido solo queda la elipse.
const PLANE =
  "M195.8 41.3L131.2 147.1L111.2 134.3L91.3 147.1L91.3 125.6Q91.3 121.6 94.46 119.15L163.4 65.6L79.96 108.28Q76.4 110.1 73.14 107.78L53.4 93.7Z";
const PATH = "M10 210A400 190 0 0 1 810 210A400 190 0 0 1 10 210";

export default function Orbit({ id, className = "", seconds = 26 }: { id: string; className?: string; seconds?: number }) {
  const dur = `${seconds}s`;
  return (
    <svg aria-hidden className={`pointer-events-none absolute rotate-[-22deg] overflow-visible ${className}`} viewBox="0 0 820 420" fill="none">
      <path d={PATH} stroke="#159AA2" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="10 14" />
      <ellipse cx="410" cy="210" rx="320" ry="138" stroke="#F1F1F1" strokeOpacity="0.07" strokeWidth="1" />
      <g className="motion-reduce:hidden">
        <defs>
          <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        {[true, false].map((glow) => (
          <path
            key={String(glow)}
            d={PATH}
            pathLength={100}
            stroke="#34C0C8"
            strokeWidth={glow ? 5 : 1.8}
            strokeOpacity={glow ? 0.5 : 0.95}
            strokeLinecap="round"
            strokeDasharray="9 91"
            filter={glow ? `url(#${id})` : undefined}
          >
            <animate attributeName="stroke-dashoffset" from="9" to="-91" dur={dur} repeatCount="indefinite" />
          </path>
        ))}
        <g>
          <animateMotion dur={dur} repeatCount="indefinite" rotate="auto" path={PATH} />
          {/* rotate(38): el avión del logo apunta 38° hacia arriba; así queda alineado con la ruta */}
          <path d={PLANE} fill="#F1F1F1" transform="rotate(38) scale(0.2) translate(-120 -100)" />
        </g>
      </g>
    </svg>
  );
}
