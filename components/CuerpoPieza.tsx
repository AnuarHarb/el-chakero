import { parsearImagenCuerpo } from "@/lib/cuerpoImagen";

type Props = {
  texto: string;
};

function esCita(bloque: string): boolean {
  return bloque.startsWith('"') && bloque.endsWith('"') && bloque.length > 1;
}

export function CuerpoPieza({ texto }: Props) {
  return texto.split(/\n\n+/).map((bloque, indice) => {
    const titulo = bloque.match(/^###\s+(.+)$/);
    if (titulo) {
      return <h2 key={indice}>{titulo[1]}</h2>;
    }

    if (esCita(bloque)) {
      return (
        <blockquote key={indice}>
          <p>{bloque.slice(1, -1)}</p>
        </blockquote>
      );
    }

    const imagen = parsearImagenCuerpo(bloque);
    if (imagen) {
      const textoAlternativo = imagen.pie || "";
      return (
        <figure key={indice} className="cuerpo-figura">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imagen.url}
            alt={textoAlternativo}
            loading="lazy"
            decoding="async"
          />
          {imagen.pie ? <figcaption>{imagen.pie}</figcaption> : null}
        </figure>
      );
    }

    return <p key={indice}>{bloque}</p>;
  });
}