import Link from "next/link";
import { fechaCorta } from "@/lib/fecha";
import { EnlaceCanal } from "@/components/EnlaceCanal";
import { ReproductorPregon } from "@/components/ReproductorPregon";
import { LLAMADO_PREGON } from "@/lib/site";
import type { PiezaPublica } from "@/lib/supabase/tipos";
import { EtiquetaSeccion, nombreSeccion } from "./EtiquetaSeccion";

type Props = {
  pieza?: PiezaPublica | null;
  /** En portada el titular del pregón es el único h1 visible. */
  titularComoH1?: boolean;
};

function OndasFondo() {
  return (
    <svg className="ondas-fondo" viewBox="0 0 34 24" aria-hidden="true">
      <path d="M14 6.5a8 8 0 0 1 0 11M19.5 3.2a13 13 0 0 1 0 17.6M25 0.8a17.6 17.6 0 0 1 0 22.4" />
    </svg>
  );
}

export function Pregon({ pieza, titularComoH1 = false }: Props) {
  if (!pieza) {
    const Titular = titularComoH1 ? "h1" : "h2";
    return (
      <section className="pregon" aria-labelledby="pregon-titulo">
        <OndasFondo />
        <div className="pregon-cuerpo pregon-vacio">
          <p className="llamado" lang="pal">
            {LLAMADO_PREGON}
          </p>
          <Titular id="pregon-titulo" className="pregon-titular">
            El pregón de Palenque
          </Titular>
          <p className="pregon-entradilla">
            Las noticias se oyen primero: un audio corto por el canal de WhatsApp.
            En esta web queda el archivo y la pieza del día.
          </p>
          <p className="meta">
            <EnlaceCanal className="boton boton-oscuro">Oírlo en el canal</EnlaceCanal>
          </p>
        </div>
      </section>
    );
  }

  const href = pieza.slug ? `/${pieza.seccion}/${pieza.slug}/` : "/";
  const Titular = titularComoH1 ? "h1" : "h2";

  return (
    <article className="pregon">
      <OndasFondo />
      <div className="pregon-cuerpo pregon-grid">
        <div className="pregon-texto">
          <div className="pregon-etiquetas">
            <span className="etiqueta-pregon">Pregón</span>
            <EtiquetaSeccion seccion={pieza.seccion} formato={pieza.formato} />
          </div>
          <p className="llamado" lang="pal">
            {LLAMADO_PREGON}
          </p>
          <Titular className="pregon-titular">
            <Link href={href}>{pieza.titulo}</Link>
          </Titular>
          {pieza.entradilla ? (
            <p className="pregon-entradilla">{pieza.entradilla}</p>
          ) : null}
          {pieza.audio_url ? (
            <ReproductorPregon src={pieza.audio_url} duracion={pieza.duracion} />
          ) : null}
          <footer className="pregon-pie">
            <p className="meta">
              {nombreSeccion(pieza.seccion)}
              {pieza.fecha_publicacion
                ? ` · ${fechaCorta(pieza.fecha_publicacion)}`
                : ""}
              {pieza.duracion && !pieza.audio_url
                ? ` · Escúchalo en ${pieza.duracion}`
                : ""}
            </p>
            <Link href={href} className="boton boton-oscuro">
              Leer la nota
            </Link>
          </footer>
        </div>
        {pieza.foto_url ? (
          <div className="pregon-media">
            <Link href={href} className="pregon-foto-enlace">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pieza.foto_url} alt={pieza.pie_foto ?? pieza.titulo} />
                {pieza.pie_foto ? <figcaption>{pieza.pie_foto}</figcaption> : null}
              </figure>
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}