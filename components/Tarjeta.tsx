import Link from "next/link";
import { fechaCorta } from "@/lib/fecha";
import type { PiezaPublica } from "@/lib/supabase/tipos";
import { EtiquetaSeccion } from "./EtiquetaSeccion";

export type VarianteTarjeta = "estandar" | "destacada" | "compacta" | "lista";

type Props = {
  pieza: PiezaPublica;
  variante?: VarianteTarjeta;
};

export function Tarjeta({ pieza, variante = "estandar" }: Props) {
  const href = pieza.slug ? `/${pieza.seccion}/${pieza.slug}/` : "/";
  const Titulo = variante === "lista" ? "h4" : "h3";

  return (
    <article
      className={`tarjeta ${pieza.seccion} tarjeta--${variante}`}
    >
      <Link href={href} className="tarjeta-enlace">
        {variante !== "lista" ? (
          <EtiquetaSeccion seccion={pieza.seccion} formato={pieza.formato} />
        ) : null}
        <div className="img">
          {pieza.foto_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pieza.foto_url} alt={pieza.pie_foto ?? pieza.titulo} />
          ) : null}
        </div>
        <div className="tarjeta-cuerpo">
          {variante === "lista" ? (
            <EtiquetaSeccion seccion={pieza.seccion} formato={pieza.formato} />
          ) : null}
          <Titulo>{pieza.titulo}</Titulo>
          {pieza.entradilla ? (
            <p className="tarjeta-entradilla">{pieza.entradilla}</p>
          ) : null}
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
        </div>
      </Link>
    </article>
  );
}