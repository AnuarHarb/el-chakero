import type { MetadataRoute } from "next";
import { cargarPiezasIndiceSeo } from "@/lib/contenido";
import { urlArticulo, urlCanonica, rutasEstaticasSitemap } from "@/lib/seo";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const estaticas: MetadataRoute.Sitemap = rutasEstaticasSitemap().map((ruta) => ({
    url: urlCanonica(ruta),
    changeFrequency: ruta === "/" ? "hourly" : "weekly",
    priority: ruta === "/" ? 1 : 0.6,
  }));

  const piezas = await cargarPiezasIndiceSeo();
  const articulos: MetadataRoute.Sitemap = piezas.map((pieza) => ({
    url: urlArticulo(pieza.seccion, pieza.slug),
    lastModified: pieza.actualizado_en ?? pieza.fecha_publicacion ?? undefined,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...estaticas, ...articulos];
}