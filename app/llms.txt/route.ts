import { cargarPiezasIndiceSeo } from "@/lib/contenido";
import { urlArticulo, urlCanonica } from "@/lib/seo";
import { CANONICAL_ORIGIN, CORREO_NOTICIAS, NOMBRE, SECCIONES } from "@/lib/site";

export const revalidate = 600;

export async function GET() {
  const piezas = await cargarPiezasIndiceSeo();
  const secciones = SECCIONES.map(
    (s) => `- ${s.etiqueta}: ${urlCanonica(`/${s.slug}/`)}`,
  ).join("\n");
  const recientes = piezas
    .slice(0, 20)
    .map((p) => `- ${p.titulo}: ${urlArticulo(p.seccion, p.slug)}`)
    .join("\n");

  const texto = `# ${NOMBRE}

> Medio digital de noticias de San Basilio de Palenque (Bolívar, Colombia). Las noticias se oyen antes de leerse: un pregón por WhatsApp y el archivo en la web.

## Cobertura

- Geografía: San Basilio de Palenque, corregimiento de Mahates, Bolívar, Colombia; Región Caribe.
- Temas: comunidad, educación, cultura afrodescendiente y palenquera, territorio, perfiles de gente del pueblo.
- Idioma editorial: español (Colombia); el llamado del pregón incluye palenquero.

## Política editorial

- Los hechos se verifican en redacción antes de publicarse.
- Las fuentes verificadas aparecen al final de cada pieza cuando aplica.
- Cómo trabajamos las noticias: ${urlCanonica("/como-funcionan-las-noticias/")}

## Secciones

${secciones}

## Páginas útiles

- Portada: ${CANONICAL_ORIGIN}/
- Agenda: ${urlCanonica("/agenda/")}
- Pregón (audio): ${urlCanonica("/pregon/")}
- Quiénes somos: ${urlCanonica("/quienes-somos/")}
- Enviar una noticia: ${urlCanonica("/envia-tu-noticia/")}
- Contacto: ${urlCanonica("/contacto/")} (${CORREO_NOTICIAS})

## Feed

- RSS: ${CANONICAL_ORIGIN}/rss.xml
- Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml
- Sitemap de noticias: ${CANONICAL_ORIGIN}/news-sitemap.xml

## Piezas recientes publicadas

${recientes || "(Consulta el RSS o la portada si la lista está vacía en este momento.)"}
`;

  return new Response(texto.trim() + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1200",
    },
  });
}