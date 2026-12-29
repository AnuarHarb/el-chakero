type Props = {
  src: string;
  alt: string;
  pie?: string | null;
  className?: string;
};

export function Figura({ src, alt, pie, className }: Props) {
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      {pie ? <figcaption>{pie}</figcaption> : null}
    </figure>
  );
}