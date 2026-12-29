import Link from "next/link";
import { DESCRIPCION_SECCION } from "@/lib/diseno/secciones";
import type { PiezaPublica, Seccion } from "@/lib/supabase/tipos";
import { SECCIONES } from "@/lib/site";

type Props = {
  ultimaPorSeccion: Partial<Record<Seccion, PiezaPublica>>;
};

export function RecorridoSecciones({ ultimaPorSeccion }: Props) {
  return (
    <section className="bloque recorrido-secciones" aria-labelledby="recorrido-secciones">
      <h2 id="recorrido-secciones" className="ui titulo-bloque">
        Las secciones
      </h2>
      <p className="recorrido-secciones-intro">
        El Chakero organiza el relato del pueblo en cinco frentes. Entre y lea el archivo
        de cada uno.
      </p>
      <ul className="recorrido-secciones-rejilla">
        {SECCIONES.map(({ slug, etiqueta }) => {
          const ultima = ultimaPorSeccion[slug];
          return (
            <li key={slug}>
              <Link
                href={`/${slug}/`}
                className={`recorrido-seccion-enlace ${slug}`}
              >
                <h3>{etiqueta}</h3>
                <p>{DESCRIPCION_SECCION[slug]}</p>
                {ultima?.titulo ? (
                  <p className="recorrido-ultima">
                    Última: {ultima.titulo}
                  </p>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}