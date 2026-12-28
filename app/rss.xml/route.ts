import { cargarPiezasIndiceSeo } from "@/lib/contenido";
import { generarRss } from "@/lib/rss";

export const revalidate = 300;

export async function GET() {
  const piezas = await cargarPiezasIndiceSeo();
  const cuerpo = generarRss(piezas);
  return new Response(cuerpo, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}