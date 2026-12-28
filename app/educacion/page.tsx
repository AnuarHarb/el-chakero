import { ListadoSeccion } from "@/components/ListadoSeccion";
import { metadatosRuta } from "@/lib/seo";

export const metadata = metadatosRuta({
  title: "Educación",
  description: "Escuelas, sala de cómputo, becas y docentes en San Basilio de Palenque.",
  path: "/educacion/",
});
export const revalidate = 120;

export default function Educacion() {
  return (
    <ListadoSeccion
      seccion="educacion"
      queHay="Las escuelas, la sala de cómputo, becas, egresados, docentes."
    />
  );
}
