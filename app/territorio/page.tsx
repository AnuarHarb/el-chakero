import { ListadoSeccion } from "@/components/ListadoSeccion";

import { metadatosRuta } from "@/lib/seo";

export const metadata = metadatosRuta({
  title: "Territorio",
  description: "Tierra, ambiente y decisiones sobre el territorio de Palenque.",
  path: "/territorio/",
});
export const revalidate = 120;

export default function Territorio() {
  return (
    <ListadoSeccion
      seccion="territorio"
      queHay="Consejo Comunitario, municipalización, obras, tierra, agua, gobierno."
    />
  );
}
