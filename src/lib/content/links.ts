import { slugify } from "@/lib/sanitize";

// Videos para redes tiene su página de línea; Movie Maker (producciones de gran escala)
// muestra además esos paquetes en su formato "Redes".
export const SOCIAL_VIDEO_LINE = "videos-para-redes-sociales";

// Inmobiliario se elige por tipo de propiedad: no usa las fases de crecimiento de marca
export const REAL_ESTATE_LINE = "fotografia-video-inmobiliario";

export function lineHref(slug: string): string {
  return `/servicios/${slug}`;
}

export function tagHref(tag: string): string {
  return `/news/etiqueta/${slugify(tag)}`;
}
