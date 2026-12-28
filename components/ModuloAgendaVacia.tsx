import Link from "next/link";
import { EnlaceCanal } from "@/components/EnlaceCanal";

export function ModuloAgendaVacia() {
  return (
    <aside className="agenda-vacia" aria-labelledby="agenda-vacia-titulo">
      <h2 id="agenda-vacia-titulo" className="ui">
        Agenda
      </h2>
      <p>
        No hay fechas próximas publicadas. Si organiza un evento en Palenque,
        cuéntenoslo.
      </p>
      <div className="agenda-vacia-acciones">
        <EnlaceCanal className="boton boton-oscuro">
          Avisar por WhatsApp
        </EnlaceCanal>
        <Link href="/envia-tu-noticia/" className="boton boton-secundario">
          Envía tu noticia
        </Link>
      </div>
    </aside>
  );
}