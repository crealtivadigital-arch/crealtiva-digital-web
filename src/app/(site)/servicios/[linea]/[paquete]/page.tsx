import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/site/PageHeader";
import PackageCard from "@/components/site/PackageCard";
import ProjectCard from "@/components/site/ProjectCard";
import IvaNote from "@/components/site/IvaNote";
import SectionTitle from "@/components/site/SectionTitle";
import AddonCard from "@/components/site/AddonCard";
import NaturalImage from "@/components/site/NaturalImage";
import ExclusionList from "@/components/site/ExclusionList";
import KeySlider from "@/components/marketing/KeySlider";
import { keySlides, pitches } from "@/content/marketing";
import { IVA_LABEL, STAGES } from "@/lib/content/format";
import { formatPrice, getPackage, getPackages, getProjects, getServiceLine, getServiceLines } from "@/lib/content";
import { REAL_ESTATE_LINE } from "@/lib/content/links";
import { IVA_ACTIVO, wa } from "@/lib/constants";

type Props = { params: Promise<{ linea: string; paquete: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPackages()).map((p) => ({ linea: p.lineSlug, paquete: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { linea, paquete } = await params;
  const [line, pkg] = await Promise.all([getServiceLine(linea), getPackage(linea, paquete)]);
  if (!line || !pkg) return {};
  return {
    title: `${pkg.name} — ${line.name}`,
    description: pkg.summary,
    alternates: { canonical: `/servicios/${line.slug}/${pkg.slug}` },
  };
}

export default async function PaquetePage({ params }: Props) {
  const { linea, paquete } = await params;
  const [line, pkg] = await Promise.all([getServiceLine(linea), getPackage(linea, paquete)]);
  if (!line || !pkg) notFound();

  const [siblings, allProjects, lines] = await Promise.all([
    getPackages(line.slug),
    getProjects({ lineSlug: line.slug }),
    getServiceLines(),
  ]);
  const lineNames = Object.fromEntries(lines.map((l) => [l.slug, l.name]));
  // Primero los trabajos hechos con este paquete exacto, luego el resto de la línea.
  const projects = [...allProjects].sort((a, b) => Number(b.packageSlug === pkg.slug) - Number(a.packageSlug === pkg.slug)).slice(0, 3);
  const others = siblings.filter((p) => p.slug !== pkg.slug);
  const addonCols = ["", "lg:grid-cols-1", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"][Math.min(pkg.addons.length, 4)];
  const extraImg =
    projects[0]?.cover ??
    (line.slug === "marketing-digital"
      ? { src: "https://res.cloudinary.com/dhua4dpza/image/upload/v1792392806/creacion-d-econtenido.webp", alt: "Creadora de contenido grabando un video en un restaurante" }
      : line.slug === REAL_ESTATE_LINE
        ? { src: "https://res.cloudinary.com/dhua4dpza/image/upload/v1782262346/drone_4_catmuf.jpg", alt: "Conjunto de casas visto desde un dron" }
        : undefined);
  const showStage = line.slug !== REAL_ESTATE_LINE;
  const price = formatPrice(pkg.price);
  const quote = wa(`Hola, quiero cotizar el paquete "${pkg.name}" (${line.name}) con Crealtiva Digital.`);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pkg.name,
    description: pkg.summary,
    serviceType: line.name,
    areaServed: "Ecuador",
    provider: { "@type": "Organization", name: "Crealtiva Digital", url: "https://crealtivadigital.com" },
    ...(pkg.price.amount !== null && {
      offers: { "@type": "Offer", price: pkg.price.amount, priceCurrency: pkg.price.currency,
        ...(IVA_ACTIVO && {
          priceSpecification: {
            "@type": "PriceSpecification",
            price: pkg.price.amount,
            priceCurrency: pkg.price.currency,
            valueAddedTaxIncluded: false,
          },
        }),
      },
    }),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      <PageHeader
        eyebrow={pkg.badge ?? line.name}
        title={pkg.name}
        intro={pitches[pkg.slug] ?? pkg.solves}
        crumbs={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: line.name, href: `/servicios/${line.slug}` },
          { label: pkg.name },
        ]}
      />

      <section className="surf-cream py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_360px]">
          {/* Detalle (min-w-0: el slider no debe ensanchar la columna en celular) */}
          <div className="min-w-0 space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              {showStage && <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STAGES[pkg.stage].tone}`}>{STAGES[pkg.stage].label}</span>}
              {pkg.tagline && <p className="text-lg font-semibold text-teal">{pkg.tagline}</p>}
            </div>
            <p className="-mt-4 text-lg font-light leading-relaxed text-navy/70">{pkg.summary}</p>

            {/* Qué resuelve + para quién es, junto a la foto de la línea */}
            <div className={`grid items-center gap-6 ${line.cover ? "md:grid-cols-[1.25fr_1fr]" : ""}`}>
              <div className="space-y-4">
                <div className="rounded-card border-l-4 border-magenta bg-magenta/[0.05] px-6 py-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-magenta">Qué resuelve</p>
                  <p className="mt-1 text-lg text-navy/80">{pkg.solves}</p>
                  {showStage && <p className="mt-2 text-sm font-light text-navy/55">{STAGES[pkg.stage].description}</p>}
                </div>
                {pkg.idealFor.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-navy/50">Ideal para</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {pkg.idealFor.map((x) => (
                        <li key={x} className="rounded-full bg-teal/[0.1] px-3 py-1.5 text-xs font-semibold text-teal">
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              {line.cover && (
                <div className="relative mx-auto w-fit max-w-full p-2">
                  <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-block bg-teal/80" />
                  <NaturalImage
                    img={line.cover}
                    sizes="(min-width: 1024px) 300px, 100vw"
                    maxHeight={320}
                    className="mx-auto rounded-block shadow-[0_20px_40px_-15px_rgba(26,26,46,0.45)]"
                  />
                </div>
              )}
            </div>

            {pkg.includes.length > 0 && (
              <div className="rounded-block bg-white p-6 shadow-depth ring-1 ring-navy/5 md:p-8">
                <h2 className="font-display text-2xl text-navy">Qué entrega</h2>
                <div className={`mt-6 grid items-center gap-6 ${extraImg ? "md:grid-cols-[1.4fr_1fr]" : ""}`}>
                  <ul className="grid gap-3">
                    {pkg.includes.map((x, i) => (
                      <li key={x} className="flex items-start gap-3 rounded-card bg-cream/60 p-3 text-sm leading-snug text-navy/80">
                        <span
                          aria-hidden
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-xs font-bold text-cream shadow-sm ${
                            i % 2 ? "from-magenta to-magenta-light" : "from-teal to-teal-dark"
                          }`}
                        >
                          ✓
                        </span>
                        <span className="pt-1">{x}</span>
                      </li>
                    ))}
                  </ul>
                  {/* Foto de producción junto a lo que se entrega */}
                  {extraImg && (
                    <div className="relative mx-auto w-fit max-w-full p-2">
                      <div aria-hidden className="absolute inset-0 -translate-x-3 translate-y-3 rounded-block bg-magenta/80" />
                      <NaturalImage
                        img={extraImg}
                        sizes="(min-width: 1024px) 260px, 100vw"
                        maxHeight={360}
                        className="mx-auto rounded-block shadow-[0_20px_40px_-15px_rgba(26,26,46,0.45)]"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {pkg.excludes.length > 0 && (
              <div className="rounded-card bg-white p-6 shadow-depth ring-1 ring-navy/5">
                <h3 className="font-bold text-navy">No incluye</h3>
                <div className="mt-4">
                  <ExclusionList items={pkg.excludes} />
                </div>
              </div>
            )}

          </div>

          {/* Precio y CTA */}
          <aside className="min-w-0 space-y-6 lg:self-start">
            <div className="panel-navy edge rounded-block p-8 text-cream">
              {price.prefix && <span className="block text-xs font-semibold uppercase tracking-wide text-cream/50">{price.prefix}</span>}
              <span className="font-display text-5xl">{price.main}</span>
              {price.suffix && <span className="ml-1 text-cream/60">{price.suffix}</span>}
              <IvaNote price={pkg.price} className="mt-2 text-sm text-cream/75" />
              {pkg.price.note && <p className="mt-2 text-sm text-cream/50">{pkg.price.note}{pkg.price.note.includes("$") && IVA_LABEL}</p>}

              {pkg.details.length > 0 && (
                <dl className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
                  {pkg.details.map((d) => (
                    <div key={d.label} className="flex justify-between gap-4">
                      <dt className="text-cream/50">{d.label}</dt>
                      <dd className="text-right font-semibold">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <a
                href={quote}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex justify-center rounded-full btn-magenta px-6 py-3.5 font-semibold"
              >
                Cotizar este paquete
              </a>
              <Link href="/contactanos" className="mt-3 flex justify-center text-sm text-cream/60 hover:text-teal">
                o escríbenos por el formulario
              </Link>
            </div>

            {/* Las 3 claves del plan (Marketing Digital), bajo el precio */}
            {line.slug === "marketing-digital" && <KeySlider slides={keySlides(pkg.slug)} />}
          </aside>
        </div>

        {/* A todo el ancho: complementos en una fila y condiciones desplegables */}
      <div className="mx-auto mt-14 max-w-6xl space-y-14 px-6">
          {pkg.addons.length > 0 && (
            <div>
              <h2 className="font-display text-2xl text-navy">Complementos opcionales</h2>
              <p className="mt-1 text-sm font-light text-navy/60">Súmalos a tu paquete cuando los necesites.</p>
              <ul className={`mt-5 grid items-start gap-4 sm:grid-cols-2 ${addonCols}`}>
                {pkg.addons.map((a, i) => (
                  <li key={a.name} className="rounded-card bg-white">
                    <AddonCard addon={a} index={i} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {line.conditions.length > 0 && (
            <div>
              <h2 className="font-display text-2xl text-navy">Condiciones del servicio</h2>
              <p className="mt-1 text-sm font-light text-navy/60">Toca cada una para ver el detalle.</p>
              {/* Desplegables, como preguntas frecuentes: la lista queda corta */}
              <div className="mt-4 grid items-start gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {line.conditions.map((c, i) => (
                  <details key={`${c.title}-${i}`} className="group rounded-card bg-white ring-1 ring-navy/5 open:ring-teal/40">
                    <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 text-sm font-semibold text-navy [&::-webkit-details-marker]:hidden">
                      <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${i % 2 ? "bg-magenta" : "bg-teal"}`} />
                      <span className="flex-1">{c.title}</span>
                      <span aria-hidden className="text-lg leading-none text-navy/40 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="px-4 pb-4 pl-9 text-[0.8125rem] leading-relaxed text-navy/65">{c.detail}</p>
                  </details>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {projects.length > 0 && (
        <section className="surf-navy py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle dark eyebrow="Portafolio" title="Trabajos relacionados" />
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} lineNames={lineNames} />
              ))}
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="surf-cream py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle
              eyebrow={line.name}
              title="Otros paquetes de esta línea"
              action={
                <Link href={`/servicios/${line.slug}`} className="text-sm font-semibold text-teal hover:text-navy">
                  Ver la línea completa →
                </Link>
              }
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.slice(0, 3).map((p) => (
                <PackageCard key={p.slug} pkg={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
