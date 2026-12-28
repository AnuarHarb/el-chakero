import Link from "next/link";
import { EnlaceCanal } from "@/components/EnlaceCanal";

export function BloqueParticipacion() {
  return (
    <section className="participa" aria-labelledby="participa-titulo">
      <div className="participa-celda participa-whatsapp">
        <h2 id="participa-titulo" className="ui">
          El Chakero por WhatsApp
        </h2>
        <p>
          Un audio cada mañana con el pregón y las noticias del pueblo. Únase al
          canal oficial y cuente si algo pasó en Palenque.
        </p>
        <EnlaceCanal className="boton">Ir al canal de WhatsApp</EnlaceCanal>
      </div>
      <div className="participa-celda participa-boletin">
        <h2 className="ui">Boletín semanal</h2>
        <p>
          Cada semana el equipo arma un resumen de lo publicado. La suscripción
          por correo se activa desde el equipo editorial; mientras tanto, el{" "}
          <Link href="/pregon/">archivo del pregón</Link> y el canal reunen lo
          esencial.
        </p>
        <Link href="/envia-tu-noticia/" className="boton boton-secundario">
          Envía tu noticia
        </Link>
      </div>
    </section>
  );
}