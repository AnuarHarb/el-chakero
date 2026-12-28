import Link from "next/link";
import { fechaCorta } from "@/lib/fecha";
import type { PiezaPublica } from "@/lib/supabase/tipos";
import { EtiquetaSeccion } from "./EtiquetaSeccion";

type Props = {
  pieza: PiezaPublica;
};

export function Tarjeta({ pieza }: Props) {
  const href = pieza.slug ? `/${pieza.seccion}/${pieza.slug}/` : "/";

  return (
    <article className={`tarjeta ${pieza.seccion}`}>
      <Link href={href} className="tarjeta-enlace">
        <EtiquetaSeccion seccion={pieza.seccion} formato={pieza.formato} />
        <div className="img">
          {pieza.foto_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pieza.foto_url} alt={pieza.pie_foto ?? pieza.titulo} />
          ) : null}
        </div>
        <h3>{pieza.titulo}</h3>
        {pieza.entradilla ? <p className="tarjeta-entradilla">{pieza.entradilla}</p> : null}
        {pieza.fecha_publicacion ? (
          <p className="meta tarjeta-pie">
            <time dateTime={pieza.fecha_publicacion}>
              {fechaCorta(pieza.fecha_publicacion)}
            </time>
          </p>
        ) : (
          <p className="meta tarjeta-pie" aria-hidden="true">
            &nbsp;
          </p>
        )}
      </Link>
    </article>
  );
}