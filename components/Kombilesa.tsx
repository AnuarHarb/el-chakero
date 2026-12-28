import Link from "next/link";
import { fechaCorta } from "@/lib/fecha";
import type { PiezaPublica } from "@/lib/supabase/tipos";

type Props = {
  pieza: PiezaPublica;
};

export function Kombilesa({ pieza }: Props) {
  const href = pieza.slug ? `/${pieza.seccion}/${pieza.slug}/` : "/gente/";

  return (
    <article className="kombilesa">
      <Link href={href} className="kombilesa-enlace">
        <p className="kombilesa-sello">
          <span lang="pal">Kombilesa</span>
          <span className="kombilesa-sello-detalle">· El vecino de esta semana</span>
        </p>
        <div className="kombilesa-cuerpo">
          {pieza.foto_url ? (
            <figure className="kombilesa-retrato">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pieza.foto_url} alt={pieza.pie_foto ?? pieza.titulo} />
            </figure>
          ) : null}
          <div className="kombilesa-texto">
            <h3>{pieza.titulo}</h3>
            {pieza.cita?.texto ? (
              <blockquote className="kombilesa-cita">
                <p>{pieza.cita.texto}</p>
                {pieza.cita.fuente ? <cite>{pieza.cita.fuente}</cite> : null}
              </blockquote>
            ) : pieza.entradilla ? (
              <p className="kombilesa-entradilla">{pieza.entradilla}</p>
            ) : null}
            <p className="kombilesa-cta">
              Leer el perfil
              {pieza.fecha_publicacion ? (
                <>
                  {" "}
                  ·{" "}
                  <time dateTime={pieza.fecha_publicacion}>
                    {fechaCorta(pieza.fecha_publicacion)}
                  </time>
                </>
              ) : null}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}