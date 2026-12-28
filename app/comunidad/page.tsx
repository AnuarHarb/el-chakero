import { ListadoSeccion } from "@/components/ListadoSeccion";

import { metadatosRuta } from "@/lib/seo";

export const metadata = metadatosRuta({
  title: "Comunidad",
  description: "Noticias de la vida comunitaria en San Basilio de Palenque.",
  path: "/comunidad/",
});
export const revalidate = 120;

export default function Comunidad() {
  return (
    <ListadoSeccion
      seccion="comunidad"
      queHay="Lo que pasa en el pueblo: servicios, salud, seguridad, convocatorias, avisos."
    />
  );
}
