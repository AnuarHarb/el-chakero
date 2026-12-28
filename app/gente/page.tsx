import { ListadoSeccion } from "@/components/ListadoSeccion";

import { metadatosRuta } from "@/lib/seo";

export const metadata = metadatosRuta({
  title: "Gente",
  description: "Perfiles y voces de quienes hacen Palenque.",
  path: "/gente/",
});
export const revalidate = 120;

export default function Gente() {
  return (
    <ListadoSeccion
      seccion="gente"
      queHay="Kombilesa: un vecino cada semana."
    />
  );
}
