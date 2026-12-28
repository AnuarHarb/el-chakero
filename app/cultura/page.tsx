import { ListadoSeccion } from "@/components/ListadoSeccion";

import { metadatosRuta } from "@/lib/seo";

export const metadata = metadatosRuta({
  title: "Cultura",
  description: "Cultura palenquera, festivales y expresiones del pueblo.",
  path: "/cultura/",
});
export const revalidate = 120;

export default function Cultura() {
  return (
    <ListadoSeccion
      seccion="cultura"
      queHay="Tambores, festival, lengua palenquera, cocina, kuagros, lumbalú, memoria."
    />
  );
}
