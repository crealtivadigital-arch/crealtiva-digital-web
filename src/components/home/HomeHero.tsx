import NaturalImage from "@/components/site/NaturalImage";
import HeroLights from "@/components/site/HeroLights";
import Link from "next/link";
import { WA_DIAGNOSTICO } from "@/lib/constants";

const proof = ["Equipo de 5 especialistas", "Sin contratos forzosos", "Tus cuentas siempre a tu nombre"];

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden surf-navy pt-28 md:pt-32">
      <HeroLights orbit="-left-52 top-16 w-[900px] lg:-right-40 lg:left-auto lg:top-28 lg:w-[980px]" />

      <div className="relative mx-auto grid max-w-6xl items-end gap-12 px-6 lg:grid-cols-[1.05fr_1fr]">
        <div className="rise pb-16 md:pb-24">
          <span className="inline-block rounded-full bg-teal/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal">
            Departamento de marketing externo · Quito, Ecuador
          </span>
          <h1 className="mt-6 font-display text-4xl leading-[1.05] text-cream md:text-6xl">
            ¿Tu marca proyecta el éxito que tu empresa <span className="text-grad">ya alcanzó?</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-cream/65">
            Integramos estrategia, producción, pauta y web en un solo equipo que opera como tu propio
            departamento de marketing: con orden, criterio y resultados medibles.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={WA_DIAGNOSTICO}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full btn-magenta px-7 py-3.5 font-semibold text-cream"
            >
              Agenda tu diagnóstico gratuito
            </a>
            <Link
              href="/servicios"
              className="inline-flex rounded-full border border-white/20 px-7 py-3.5 font-semibold text-cream/85 transition-colors hover:border-teal hover:text-teal"
            >
              Ver servicios →
            </Link>
          </div>
        </div>

        {/* Mismo padding inferior que la columna de texto: la base del recuadro queda alineada con la de los botones */}
        <div className="relative pb-16 md:pb-24">
          <div aria-hidden className="absolute left-1/2 top-[38%] aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(52_192_200/0.42),rgb(21_154_162/0.16)_48%,transparent_70%)]" />
          <NaturalImage
            img={{
              src: "https://res.cloudinary.com/dhua4dpza/image/upload/v1792392799/equipo-crealtiva-digital.png",
              alt: "Equipo de Crealtiva Digital: estrategia, producción, diseño, pauta y contenido",
            }}
            sizes="(min-width: 1024px) 760px, 110vw"
            priority
            className="z-10 mx-auto !overflow-visible bg-transparent"
            imgClassName="-translate-y-[12%] scale-110 lg:translate-x-[6%] lg:-translate-y-[24%] lg:scale-[1.4]"
          />

          {/* Pruebas de confianza al pie de la foto */}
          <ul className="relative z-20 mx-auto -mt-14 flex w-fit max-w-full flex-wrap justify-center gap-x-6 gap-y-2 rounded-2xl border border-white/25 bg-white/15 px-6 py-4 text-sm text-cream shadow-xl backdrop-blur-md lg:-mt-24 lg:translate-x-[6%]">
            {proof.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-teal" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
