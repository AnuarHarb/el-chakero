export const NOMBRE = "El Chakero";

export const DOMINIO = "elchakero.com";

/** URL canónica del sitio publicado (sitemap, canonical, JSON-LD). */
export const CANONICAL_ORIGIN = "https://www.elchakero.com";

/** Canal oficial. Si Vercel deja NEXT_PUBLIC_WHATSAPP_CHANNEL vacío, esto es el href. */
export const CANAL_WHATSAPP_RESPALDO =
  "https://whatsapp.com/channel/0029Vb8FvlmLI8YeFZWwIs23";

const ID_CANAL_WHATSAPP = /^[0-9A-Za-z]{18,32}$/;

export function urlCanalWhatsApp(
  valor: string | undefined,
  respaldo = CANAL_WHATSAPP_RESPALDO,
): string {
  const crudo = valor?.trim();
  if (!crudo || crudo === "#") return respaldo;

  if (ID_CANAL_WHATSAPP.test(crudo)) {
    return `https://whatsapp.com/channel/${crudo}`;
  }

  for (const candidato of [crudo, `https://${crudo}`]) {
    try {
      const url = new URL(candidato);
      if (url.protocol !== "http:" && url.protocol !== "https:") continue;
      const host = url.hostname.replace(/^www\./i, "").toLowerCase();
      if (host !== "whatsapp.com") continue;
      const partes = url.pathname.split("/").filter(Boolean);
      if (partes[0] !== "channel") continue;
      const id = partes[1];
      if (!id || id === "..." || !ID_CANAL_WHATSAPP.test(id)) continue;
      return `https://whatsapp.com/channel/${id}`;
    } catch {
      // hostname sin protocolo, placeholder, o valor que no es URL
    }
  }

  return respaldo;
}

// En Vercel, NEXT_PUBLIC_WHATSAPP_CHANNEL a veces llega como "" y `??` no aplica.
export const CANAL_WHATSAPP = urlCanalWhatsApp(
  process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL,
);

export const CORREO_NOTICIAS = "noticias@elchakero.com";

/** Llamado del pregón, en palenquero. El resto de la pieza va en español. */
export const LLAMADO_PREGON = "Kuchá, Ma Gende Ri Palenge";

function urlSitioAbsoluta(valor: string | undefined, respaldo: string): string {
  const crudo = valor?.trim();
  if (!crudo) return respaldo;

  for (const candidato of [crudo, `https://${crudo}`]) {
    try {
      const url = new URL(candidato);
      if (url.protocol === "http:" || url.protocol === "https:") {
        return url.origin;
      }
    } catch {
      // hostname sin protocolo, o valor que no es URL
    }
  }

  return respaldo;
}

function respaldoUrlSitio(): string {
  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercel) {
    return urlSitioAbsoluta(vercel, `https://${DOMINIO}`);
  }
  return "http://127.0.0.1:43173";
}

// `metadataBase` exige una URL absoluta. En Vercel, NEXT_PUBLIC_SITE_URL
// a veces llega vacío o como `elchakero.com` (sin https) y `new URL()` tumba el build.
export const SITE_URL = urlSitioAbsoluta(
  process.env.NEXT_PUBLIC_SITE_URL,
  respaldoUrlSitio(),
);

export const SECCIONES = [
  { slug: "comunidad", etiqueta: "Comunidad" },
  { slug: "educacion", etiqueta: "Educación" },
  { slug: "cultura", etiqueta: "Cultura" },
  { slug: "territorio", etiqueta: "Territorio" },
  { slug: "gente", etiqueta: "Gente" },
] as const;

export type SlugSeccion = (typeof SECCIONES)[number]["slug"];

export const PAGINAS_FIJAS = [
  { slug: "quienes-somos", titulo: "Quiénes somos", ruta: "/quienes-somos/" },
  {
    slug: "como-funcionan-las-noticias",
    titulo: "Cómo funcionan las noticias",
    ruta: "/como-funcionan-las-noticias/",
  },
  {
    slug: "envia-tu-noticia",
    titulo: "Envía tu noticia",
    ruta: "/envia-tu-noticia/",
  },
  { slug: "contacto", titulo: "Contacto", ruta: "/contacto/" },
  {
    slug: "datos-y-privacidad",
    titulo: "Datos y privacidad",
    ruta: "/datos-y-privacidad/",
  },
] as const;

export const RUTAS_ADMIN = [
  { href: "/admin/", etiqueta: "Inicio" },
  { href: "/admin/aportes/", etiqueta: "Aportes" },
  { href: "/admin/piezas/", etiqueta: "Piezas" },
  { href: "/admin/revision/", etiqueta: "Revisión" },
  { href: "/admin/publicar/", etiqueta: "Publicar" },
  { href: "/admin/agenda/", etiqueta: "Agenda" },
  { href: "/admin/boletin/", etiqueta: "Boletín" },
  { href: "/admin/equipo/", etiqueta: "Equipo" },
  { href: "/admin/consejo/", etiqueta: "Consejo" },
] as const;

export function esSeccion(valor: string): valor is SlugSeccion {
  return SECCIONES.some((seccion) => seccion.slug === valor);
}
