import SectionTitle from "@/components/site/SectionTitle";
import { finalPrice, formatPrice, IVA_LABEL } from "@/lib/content/format";
import type { Package } from "@/lib/content/types";

// Guía de la línea inmobiliaria: elegir por tipo de propiedad y comparar los paquetes.
// La tabla se arma con lo que dice cada paquete (incluye / complementos), así no se desactualiza.
const ROWS: { label: string; test: RegExp; addon?: RegExp }[] = [
  { label: "Tomas con dron", test: /dron/i },
  { label: "Fotografías", test: /fotograf/i },
  { label: "Filmación del espacio", test: /filmaci/i },
  { label: "Video promocional", test: /video promocional/i },
  { label: "Video explicativo extendido", test: /video explicativo/i },
  { label: "Modelo que habla a cámara", test: /^modelo/i, addon: /modelo/i },
  { label: "Recorrido virtual 360 (6 meses)", test: /recorrido/i, addon: /recorrido/i },
];

export default function RealEstateGuide({ packages }: { packages: Package[] }) {
  return (
    <section className="surf-cream pb-8 pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          eyebrow="¿Qué propiedad quieres vender?"
          title="Elige según el tipo de inmueble"
          intro="Ubica tu propiedad y salta directo a la ficha con todo lo que incluye."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {packages.map((p, i) => (
            <a
              key={p.slug}
              href={`#${p.slug}`}
              className="spot group flex flex-col rounded-card bg-white p-6 shadow-depth ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1"
            >
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-cream ${i % 2 ? "bg-magenta" : "bg-teal"}`}>
                <PropertyIcon level={i} />
              </span>
              <h3 className="mt-4 text-lg font-bold leading-snug text-navy">{p.tagline}</h3>
              <p className="mt-1 text-sm text-navy/60">{p.name}</p>
              <p className="mt-4 text-2xl font-bold text-navy">
                {formatPrice(p.price).main}
                <span className="text-sm font-semibold text-navy/60">{IVA_LABEL} por propiedad</span>
              </p>
              {finalPrice(p.price) && <p className="mt-0.5 text-xs text-navy/60">Precio final incluido IVA: {finalPrice(p.price)}</p>}
              <span className="mt-auto pt-4 text-sm font-semibold text-teal transition-transform group-hover:translate-x-1">Ver qué incluye →</span>
            </a>
          ))}
        </div>

        <h3 className="mb-5 mt-14 font-display text-2xl text-navy">Compara los {packages.length} paquetes</h3>
        <div className="overflow-hidden rounded-block bg-white shadow-depth ring-1 ring-navy/5">
          <table className="w-full table-fixed text-left text-xs md:text-sm">
            <thead className="panel-navy text-cream">
              <tr>
                <th scope="col" className="w-[37%] px-3 py-4 font-semibold md:px-6">Qué incluye</th>
                {packages.map((p) => (
                  <th key={p.slug} scope="col" className="px-1 py-4 text-center font-semibold md:px-4">
                    {p.name.replace(/^Inmobiliario /, "")}
                    <span className="block font-display text-base text-teal md:text-xl">{formatPrice(p.price).main}</span>
                    <span className="block text-[0.6875rem] font-normal text-cream/60">{IVA_LABEL}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-navy/5">
              {ROWS.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="px-3 py-3 font-semibold leading-snug text-navy md:px-6">{r.label}</th>
                  {packages.map((p) => (
                    <td key={p.slug} className="px-1 py-3 text-center md:px-4">
                      <Cell pkg={p} row={r} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Cell({ pkg, row }: { pkg: Package; row: (typeof ROWS)[number] }) {
  if (pkg.includes.some((x) => row.test.test(x)))
    return (
      <span className="font-bold text-teal">
        <span aria-hidden>✓</span>
        <span className="sr-only">Incluido</span>
      </span>
    );
  const extra = row.addon && pkg.addons.find((a) => row.addon!.test(a.name));
  if (extra?.price)
    return (
      <span className="inline-block rounded-full bg-magenta/[0.1] px-2 py-0.5 text-[0.6875rem] font-semibold text-magenta md:text-xs">
        +{formatPrice(extra.price).main}
        {IVA_LABEL}
      </span>
    );
  return (
    <span className="text-navy/40">
      <span aria-hidden>—</span>
      <span className="sr-only">No incluido</span>
    </span>
  );
}

// Terreno/departamento, casa y propiedad de alto valor
function PropertyIcon({ level }: { level: number }) {
  const paths = [
    <path key="0" d="M5 21V4h9v17M14 10h5v11M3 21h18M8 8h3M8 12h3M8 16h3" />,
    <path key="1" d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-6h4v6" />,
    <path key="2" d="M2 21h20M4 21V11l6-5 6 5v10M16 13h4v8M8 21v-5h4v5M18 4v4M16 6h4" />,
  ];
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[level] ?? paths[1]}
    </svg>
  );
}
