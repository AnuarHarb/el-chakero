import type { Metadata } from "next";
import type { FuentePublica, PiezaPublica, Seccion } from "@/lib/supabase/tipos";
import { CANONICAL_ORIGIN, NOMBRE, SECCIONES, PAGINAS_FIJAS } from "@/lib/site";

function etiquetaSeccion(seccion: Seccion): string {
  return SECCIONES.find((item) => item.slug === seccion)?.etiqueta ?? seccion;
}

export { CANONICAL_ORIGIN };

export const ROBOTS_NOINDEX: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
};

const RUTAS_PUBLICAS_EXTRA = [
  "/",
  "/agenda/",
  "/pregon/",
  ...SECCIONES.map((s) => `/${s.slug}/`),
  ...PAGINAS_FIJAS.map((p) => p.ruta),
] as const;

export function rutasEstaticasSitemap(): string[] {
  return [...RUTAS_PUBLICAS_EXTRA];
}

export function urlCanonica(ruta: string): string {
  if (ruta === "/" || ruta === "") {
    return `${CANONICAL_ORIGIN}/`;
  }
  const conBarra = ruta.startsWith("/") ? ruta : `/${ruta}`;
  const normalizada = conBarra.endsWith("/") ? conBarra : `${conBarra}/`;
  return `${CANONICAL_ORIGIN}${normalizada}`;
}

export function urlArticulo(seccion: Seccion, slug: string): string {
  return urlCanonica(`/${seccion}/${slug}`);
}

export function urlAbsoluta(recurso: string | null | undefined): string | undefined {
  if (!recurso?.trim()) return undefined;
  const crudo = recurso.trim();
  if (crudo.startsWith("http://") || crudo.startsWith("https://")) {
    return crudo;
  }
  const path = crudo.startsWith("/") ? crudo : `/${crudo}`;
  return `${CANONICAL_ORIGIN}${path}`;
}

export function metadatosRuta(opts: {
  title: string;
  description?: string;
  path: string;
}): Metadata {
  const canonical = urlCanonica(opts.path);
  const description = opts.description;
  return {
    title: opts.title,
    description,
    alternates: { canonical },
    openGraph: {
      title: opts.title,
      description,
      url: canonical,
      locale: "es_CO",
      siteName: NOMBRE,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description,
    },
  };
}

export function metadatosArticulo(
  pieza: PiezaPublica,
  seccion: Seccion,
  slug: string,
): Metadata {
  const canonical = urlArticulo(seccion, slug);
  const imagen = urlAbsoluta(pieza.foto_url);
  const modificado = pieza.actualizado_en ?? pieza.fecha_publicacion ?? undefined;
  const publicado = pieza.fecha_publicacion ?? undefined;

  return {
    title: pieza.titulo,
    description: pieza.entradilla ?? undefined,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: pieza.titulo,
      description: pieza.entradilla ?? undefined,
      url: canonical,
      locale: "es_CO",
      siteName: NOMBRE,
      publishedTime: publicado,
      modifiedTime: modificado,
      section: etiquetaSeccion(pieza.seccion),
      images: imagen ? [{ url: imagen, alt: pieza.pie_foto ?? pieza.titulo }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: pieza.titulo,
      description: pieza.entradilla ?? undefined,
      images: imagen ? [imagen] : undefined,
    },
  };
}

export function jsonLdOrganizacion(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: NOMBRE,
    url: `${CANONICAL_ORIGIN}/`,
    logo: {
      "@type": "ImageObject",
      url: `${CANONICAL_ORIGIN}/icon.svg`,
    },
    areaServed: {
      "@type": "Place",
      name: "San Basilio de Palenque, Bolívar, Colombia",
    },
    publishingPrinciples: urlCanonica("/como-funcionan-las-noticias/"),
    sameAs: [],
  };
}

export function jsonLdWebSite(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: NOMBRE,
    url: `${CANONICAL_ORIGIN}/`,
    inLanguage: "es-CO",
    publisher: { "@id": `${CANONICAL_ORIGIN}/#organizacion` },
  };
}

function citasDesdeFuentes(fuentes: FuentePublica[] | null | undefined): string[] | undefined {
  if (!fuentes?.length) return undefined;
  const urls = fuentes
    .map((f) => f.url?.trim())
    .filter((u): u is string => Boolean(u));
  return urls.length > 0 ? urls : undefined;
}

export function jsonLdNewsArticle(
  pieza: PiezaPublica,
  seccion: Seccion,
  slug: string,
): Record<string, unknown> {
  const url = urlArticulo(seccion, slug);
  const imagen = urlAbsoluta(pieza.foto_url);
  const publicado = pieza.fecha_publicacion ?? undefined;
  const modificado = pieza.actualizado_en ?? pieza.fecha_publicacion ?? undefined;
  const citation = citasDesdeFuentes(pieza.fuentes);

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: pieza.titulo,
    description: pieza.entradilla ?? undefined,
    image: imagen ? [imagen] : undefined,
    datePublished: publicado,
    dateModified: modificado,
    author: pieza.autor?.nombre
      ? { "@type": "Person", name: pieza.autor.nombre }
      : { "@type": "Organization", name: NOMBRE },
    publisher: {
      "@type": "Organization",
      name: NOMBRE,
      logo: {
        "@type": "ImageObject",
        url: `${CANONICAL_ORIGIN}/icon.svg`,
      },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: etiquetaSeccion(pieza.seccion),
    inLanguage: "es-CO",
    url,
    ...(citation ? { citation } : {}),
  };
}

export function jsonLdBreadcrumbArticulo(
  pieza: PiezaPublica,
  seccion: Seccion,
  slug: string,
): Record<string, unknown> {
  const articulo = urlArticulo(seccion, slug);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Portada",
        item: `${CANONICAL_ORIGIN}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: etiquetaSeccion(seccion),
        item: urlCanonica(`/${seccion}/`),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: pieza.titulo,
        item: articulo,
      },
    ],
  };
}

export function serializarJsonLd(datos: Record<string, unknown>): string {
  return JSON.stringify(datos).replace(/</g, "\\u003c");
}