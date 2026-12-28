import { cargarPiezasIndiceSeo } from "@/lib/contenido";
import { urlArticulo } from "@/lib/seo";
import { NOMBRE } from "@/lib/site";

function escaparXml(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function haceDosDias(): Date {
  const limite = new Date();
  limite.setDate(limite.getDate() - 2);
  return limite;
}

export const revalidate = 300;

export async function GET() {
  const limite = haceDosDias();
  const piezas = (await cargarPiezasIndiceSeo()).filter((pieza) => {
    if (!pieza.fecha_publicacion) return false;
    const fecha = new Date(pieza.fecha_publicacion);
    return !Number.isNaN(fecha.getTime()) && fecha >= limite;
  });

  const urls = piezas
    .map((pieza) => {
      const loc = urlArticulo(pieza.seccion, pieza.slug);
      const publicacion = new Date(pieza.fecha_publicacion as string);
      const fecha = publicacion.toISOString().slice(0, 10);
      const titulo = escaparXml(pieza.titulo);
      return `  <url>
    <loc>${escaparXml(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>${escaparXml(NOMBRE)}</news:name>
        <news:language>es</news:language>
      </news:publication>
      <news:publication_date>${fecha}</news:publication_date>
      <news:title>${titulo}</news:title>
    </news:news>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}