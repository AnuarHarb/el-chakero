import { revalidatePath } from "next/cache";
import { esSeccion } from "@/lib/site";

/** Invalida caché de portada, listados, feeds y una pieza concreta. Solo servidor. */
export function revalidarSitioPorPieza(opts: {
  seccion?: string | null;
  slug?: string | null;
  portada?: boolean;
}) {
  if (opts.portada !== false) {
    revalidatePath("/");
    revalidatePath("/pregon/");
  }

  revalidatePath("/sitemap.xml");
  revalidatePath("/rss.xml");
  revalidatePath("/news-sitemap.xml");
  revalidatePath("/llms.txt");

  const seccion = opts.seccion?.trim();
  if (!seccion || !esSeccion(seccion)) {
    return;
  }

  revalidatePath(`/${seccion}/`);
  const slug = opts.slug?.trim();
  if (slug) {
    revalidatePath(`/${seccion}/${slug}/`);
  }
}