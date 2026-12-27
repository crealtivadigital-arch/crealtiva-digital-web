import Link from "next/link";
import HeroLights, { type HeroTone } from "@/components/site/HeroLights";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  crumbs?: Crumb[];
  tone?: HeroTone; // luz de fondo: cambia según la sección
  children?: React.ReactNode;
}

// Cabecera navy de las páginas internas. El H1 usa Sansation (font-display), según el manual de marca.
export default function PageHeader({ eyebrow, title, intro, crumbs, tone, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden surf-navy pt-32 pb-16 md:pb-20">
      <HeroLights tone={tone} />

      <div className="rise relative mx-auto max-w-6xl px-6">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Ruta de navegación" className="mb-6 text-xs text-cream/40">
            <ol className="flex flex-wrap items-center gap-1.5">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden>/</span>}
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-teal">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-cream/60">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <span className="mb-5 inline-block rounded-full bg-teal/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal">
            {eyebrow}
          </span>
        )}

        <h1 className="max-w-3xl font-display text-4xl leading-[1.08] text-cream md:text-6xl">{title}</h1>

        {intro && <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-cream/60">{intro}</p>}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
