import type { Metadata } from "next";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource-variable/atkinson-hyperlegible-next/wght-italic.css";
import "@fontsource-variable/big-shoulders";
import { JsonLd } from "@/components/JsonLd";
import { jsonLdOrganizacion, jsonLdWebSite, metadatosRuta } from "@/lib/seo";
import { CANONICAL_ORIGIN, NOMBRE } from "@/lib/site";
import "./globals.css";

const descripcionPortada =
  "Medio de Palenque. Las noticias se oyen antes de leerse: un pregón por WhatsApp y el archivo en elchakero.com.";

export const metadata: Metadata = {
  ...metadatosRuta({
    title: NOMBRE,
    description: descripcionPortada,
    path: "/",
  }),
  metadataBase: new URL(CANONICAL_ORIGIN),
  title: {
    default: NOMBRE,
    template: `%s · ${NOMBRE}`,
  },
  applicationName: NOMBRE,
  alternates: {
    canonical: `${CANONICAL_ORIGIN}/`,
    types: {
      "application/rss+xml": `${CANONICAL_ORIGIN}/rss.xml`,
    },
  },
  openGraph: {
    locale: "es_CO",
    siteName: NOMBRE,
    type: "website",
    url: `${CANONICAL_ORIGIN}/`,
    title: NOMBRE,
    description: descripcionPortada,
  },
  twitter: {
    card: "summary_large_image",
    title: NOMBRE,
    description: descripcionPortada,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const organizacion = {
    ...jsonLdOrganizacion(),
    "@id": `${CANONICAL_ORIGIN}/#organizacion`,
  };

  return (
    <html lang="es-CO">
      <body>
        <JsonLd data={[organizacion, jsonLdWebSite()]} />
        {children}
      </body>
    </html>
  );
}
