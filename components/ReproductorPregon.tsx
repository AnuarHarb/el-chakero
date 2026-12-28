type Props = {
  src: string;
  duracion?: string | null;
};

export function ReproductorPregon({ src, duracion }: Props) {
  return (
    <figure className="audio-pregon">
      <figcaption className="sr-only">Audio del pregón</figcaption>
      <audio controls preload="metadata" src={src}>
        Su navegador no reproduce audio embebido.{" "}
        <a href={src}>Descargar el audio</a>.
      </audio>
      {duracion ? (
        <p className="audio-pregon-dur" aria-hidden="true">
          {duracion}
        </p>
      ) : null}
    </figure>
  );
}