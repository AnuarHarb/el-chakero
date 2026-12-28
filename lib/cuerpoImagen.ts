const IMAGEN_MARKDOWN = /^!\[([^\]]*)\]\(([^)]+)\)\s*$/;

export type ImagenCuerpo = {
  pie: string;
  url: string;
};

/** Solo https, http o rutas relativas que empiezan por /. */
export function urlImagenCuerpoSegura(url: string): string | null {
  const limpia = url.trim();
  if (!limpia) return null;

  const esquema = limpia.toLowerCase();
  if (
    esquema.startsWith("javascript:") ||
    esquema.startsWith("data:") ||
    esquema.startsWith("vbscript:")
  ) {
    return null;
  }

  if (limpia.startsWith("/") && !limpia.startsWith("//")) {
    return limpia;
  }

  if (esquema.startsWith("https://") || esquema.startsWith("http://")) {
    return limpia;
  }

  return null;
}

export function parsearImagenCuerpo(bloque: string): ImagenCuerpo | null {
  const coincidencia = bloque.match(IMAGEN_MARKDOWN);
  if (!coincidencia) return null;

  const url = urlImagenCuerpoSegura(coincidencia[2]);
  if (!url) return null;

  return {
    pie: coincidencia[1].trim(),
    url,
  };
}