import { CANAL_WHATSAPP, SECCIONES } from "@/lib/site";

export type EnlaceNav = {
  href: string;
  slug: string;
  etiqueta: string;
};

/** Orden editorial del drawer móvil (sin portada: el logo vuelve al inicio). */
export const ENLACES_MENU_MOVIL: EnlaceNav[] = [
  { href: "/territorio/", slug: "territorio", etiqueta: "Territorio" },
  { href: "/cultura/", slug: "cultura", etiqueta: "Cultura" },
  { href: "/gente/", slug: "gente", etiqueta: "Gente" },
  { href: "/comunidad/", slug: "comunidad", etiqueta: "Comunidad" },
  { href: "/educacion/", slug: "educacion", etiqueta: "Educación" },
  { href: "/agenda/", slug: "agenda", etiqueta: "Agenda" },
  { href: "/pregon/", slug: "pregon", etiqueta: "Pregón" },
];

export const ENLACES_CABECERA_ESCRITORIO: EnlaceNav[] = [
  { href: "/", slug: "portada", etiqueta: "Portada" },
  ...SECCIONES.map((seccion) => ({
    href: `/${seccion.slug}/`,
    slug: seccion.slug,
    etiqueta: seccion.etiqueta,
  })),
  { href: "/agenda/", slug: "agenda", etiqueta: "Agenda" },
];

export const ENLACE_WHATSAPP_MENU = {
  href: CANAL_WHATSAPP,
  etiqueta: "Canal de WhatsApp",
};

export const ENLACE_BOLETIN_MENU = {
  href: "/envia-tu-noticia/",
  etiqueta: "Envía tu noticia y boletín",
};