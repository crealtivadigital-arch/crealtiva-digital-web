// Ondas de marca en versión lineal: curvas de nivel finas para dar profundidad a los paneles.
const lines = Array.from({ length: 11 }, (_, i) => {
  const y = 60 + i * 24;
  const a = 70 - i * 4;
  return `M-20 ${y + a} C 220 ${y + a * 1.9}, 420 ${y + a}, 640 ${y} S 1010 ${y - a}, 1220 ${y + a * 0.4}`;
});

export default function Contours({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden className={`pointer-events-none absolute ${className}`} viewBox="0 0 1200 360" preserveAspectRatio="none" fill="none">
      {lines.map((d, i) => (
        <path key={d} d={d} stroke="currentColor" strokeOpacity={0.05 + i * 0.02} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
