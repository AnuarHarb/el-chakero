import { notFound } from "next/navigation";
import { BloqueAudio } from "@/components/BloqueAudio";
import { Cita } from "@/components/Cita";
import { CuerpoPieza } from "@/components/CuerpoPieza";
import { EtiquetaSeccion, nombreSeccion } from "@/components/EtiquetaSeccion";
import { JsonLd } from "@/components/JsonLd";
import { LlamadoWhatsApp } from "@/components/LlamadoWhatsApp";
import { SitioShell } from "@/components/SitioShell";
import { cargarPieza, cargarSlugsPiezasPublicadas } from "@/lib/contenido";
import { fechaCorta } from "@/lib/fecha";
import { SEMILLA_PIEZAS } from "@/lib/semilla";
import {
  jsonLdBreadcrumbArticulo,
  jsonLdNewsArticle,
  metadatosArticulo,
} from "@/lib/seo";
import { esSeccion } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ seccion: string; slug: string }>;
};

/** Misma ventana que portada y secciones: contenido fresco sin redeploy. */
export const revalidate = 120;

export async function generateStaticParams() {
  if (isSupabaseConfigured()) {
    return cargarSlugsPiezasPublicadas();
  }
  return SEMILLA_PIEZAS.filter((pieza) => pieza.slug).map((pieza) => ({
    seccion: pieza.seccion,
    slug: pieza.slug as string,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { seccion, slug } = await params;
  if (!esSeccion(seccion)) {
    return { title: "No está" };
  }
  const pieza = await cargarPieza(seccion, slug);
  if (!pieza) {
    return { title: "No está" };
  }
  return metadatosArticulo(pieza, seccion, slug);
}

export default async function Articulo({ params }: Props) {
  const { seccion, slug } = await params;
  if (!esSeccion(seccion)) {
    notFound();
  }

  const pieza = await cargarPieza(seccion, slug);
  if (!pieza) {
    notFound();
  }

  const jsonLd =
    pieza.estado === "publicada"
      ? [jsonLdNewsArticle(pieza, seccion, slug), jsonLdBreadcrumbArticulo(pieza, seccion, slug)]
      : [jsonLdBreadcrumbArticulo(pieza, seccion, slug)];

  return (
    <SitioShell seccionActiva={seccion}>
      <JsonLd data={jsonLd} />
      <main>
        <article className="doc bloque articulo">
          <EtiquetaSeccion seccion={pieza.seccion} formato={pieza.formato} />
          <h1>{pieza.titulo}</h1>
          {pieza.entradilla ? <p className="entradilla">{pieza.entradilla}</p> : null}
          <p className="meta">
            {pieza.autor?.nombre ? `Por ${pieza.autor.nombre} · ` : ""}
            {nombreSeccion(pieza.seccion)}
            {pieza.fecha_publicacion ? (
              <>
                {" · "}
                <time dateTime={pieza.fecha_publicacion}>{fechaCorta(pieza.fecha_publicacion)}</time>
              </>
            ) : null}
            {pieza.duracion ? ` · Escúchalo en ${pieza.duracion}` : ""}
          </p>
          {pieza.estado === "retirada" ? (
            <p className="error" role="status">
              Esta pieza fue retirada
              {pieza.motivo_retiro ? `: ${pieza.motivo_retiro}` : "."}
            </p>
          ) : null}
          {pieza.audio_url ? (
            <BloqueAudio src={pieza.audio_url} duracion={pieza.duracion} />
          ) : null}
          {pieza.foto_url ? (
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pieza.foto_url} alt={pieza.pie_foto ?? pieza.titulo} />
              {pieza.pie_foto ? <figcaption>{pieza.pie_foto}</figcaption> : null}
            </figure>
          ) : null}
          {pieza.galeria && pieza.galeria.length > 0 ? (
            <section className="galeria" aria-label="Más fotos">
              {pieza.galeria.map((foto, indice) => (
                <figure key={`${foto.url}-${indice}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={foto.url} alt={foto.pie ?? pieza.titulo} />
                  {foto.pie ? <figcaption>{foto.pie}</figcaption> : null}
                </figure>
              ))}
            </section>
          ) : null}
          {pieza.cita ? <Cita texto={pieza.cita.texto} fuente={pieza.cita.fuente} /> : null}
          {pieza.cuerpo ? <CuerpoPieza texto={pieza.cuerpo} /> : null}
          {pieza.fuentes && pieza.fuentes.length > 0 ? (
            <footer className="fuentes">
              <h2>De dónde salió</h2>
              <ul>
                {pieza.fuentes.map((fuente, indice) => {
                  const clave = fuente.id ?? fuente.url ?? `fuente-${indice}`;
                  const enlace = fuente.url?.trim();
                  return (
                    <li key={clave}>
                      {enlace ? (
                        <a href={enlace} rel="noopener noreferrer">
                          {fuente.texto}
                        </a>
                      ) : (
                        fuente.texto
                      )}
                    </li>
                  );
                })}
              </ul>
            </footer>
          ) : null}
        </article>
        <LlamadoWhatsApp />
      </main>
    </SitioShell>
  );
}