import type { PiezaIndiceSeo } from "@/lib/contenido";
import { urlArticulo, urlAbsoluta } from "@/lib/seo";
import { CANONICAL_ORIGIN, CORREO_NOTICIAS, NOMBRE } from "@/lib/site";

function escaparXml(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function generarRss(piezas: PiezaIndiceSeo[]): string {
  const ahora = new Date().toUTCString();
  const items = piezas
    .slice(0, 30)
    .map((pieza) => {
      const link = urlArticulo(pieza.seccion, pieza.slug);
      const pub =
        pieza.fecha_publicacion &&
        !Number.isNaN(Date.parse(pieza.fecha_publicacion))
          ? new Date(pieza.fecha_publicacion).toUTCString()
          : ahora;
      const descripcion = pieza.entradilla?.trim() ?? "";
      const imagen = urlAbsoluta(pieza.foto_url);
      const enclosure = imagen
        ? `<enclosure url="${escaparXml(imagen)}" type="image/jpeg" />`
        : "";

      return `    <item>
      <title>${escaparXml(pieza.titulo)}</title>
      <link>${escaparXml(link)}</link>
      <guid isPermaLink="true">${escaparXml(link)}</guid>
      <pubDate>${pub}</pubDate>
      <description>${escaparXml(descripcion)}</description>
      ${enclosure}
    </item>`;
    })
  .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escaparXml(NOMBRE)}</title>
    <link>${CANONICAL_ORIGIN}/</link>
    <description>Noticias de San Basilio de Palenque. Las noticias se oyen antes de leerse.</description>
    <language>es-co</language>
    <lastBuildDate>${ahora}</lastBuildDate>
    <atom:link href="${CANONICAL_ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
    <managingEditor>${escaparXml(CORREO_NOTICIAS)} (${escaparXml(NOMBRE)})</managingEditor>
${items}
  </channel>
</rss>`;
}