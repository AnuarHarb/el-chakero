import { serializarJsonLd } from "@/lib/seo";

type Props = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: Props) {
  const payload = Array.isArray(data) ? data : [data];
  return (
    <>
      {payload.map((bloque, indice) => (
        <script
          key={indice}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializarJsonLd(bloque) }}
        />
      ))}
    </>
  );
}