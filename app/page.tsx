import { BloqueParticipacion } from "@/components/BloqueParticipacion";
import { ModuloAgendaVacia } from "@/components/ModuloAgendaVacia";
import { Kombilesa } from "@/components/Kombilesa";
import { LlamadoWhatsApp } from "@/components/LlamadoWhatsApp";
import { Pregon } from "@/components/Pregon";
import { SitioShell } from "@/components/SitioShell";
import { Tarjeta } from "@/components/Tarjeta";
import { cargarPortada } from "@/lib/contenido";
import { fechaCorta } from "@/lib/fecha";

export const revalidate = 120;

export default async function Portada() {
  const { pregon, tarjetas, gente, agenda } = await cargarPortada();
  const sinAgenda = agenda.length === 0;

  return (
    <SitioShell seccionActiva="portada">
      <main>
        <Pregon pieza={pregon} titularComoH1 />

        <div className="doc">
          <section className="bloque bloque-recientes" aria-labelledby="recientes">
            <h2 id="recientes" className="ui titulo-bloque">
              Lo reciente
            </h2>
            {tarjetas.length === 0 ? (
              <div className="vacio">
                <h3>Hoy no hay más piezas en portada</h3>
                <p>Las noticias del día van debajo del pregón, en esta misma página.</p>
              </div>
            ) : (
              <div className="rejilla-tres">
                {tarjetas.slice(0, 3).map((pieza) => (
                  <Tarjeta key={pieza.id} pieza={pieza} />
                ))}
              </div>
            )}
          </section>

          <BloqueParticipacion />

          <section
            className={`bloque rejilla-gente${sinAgenda ? " rejilla-gente--ancho-completo" : ""}`}
            aria-labelledby="gente-agenda"
          >
            <div className="kombilesa-bloque">
              <h2 id="gente-agenda" className="ui titulo-bloque">
                <span lang="pal">Kombilesa</span>
              </h2>
              <p className="meta kombilesa-subtitulo">El vecino de esta semana</p>
              {gente ? (
                <Kombilesa pieza={gente} />
              ) : (
                <div className="vacio">
                  <h3>Esta semana no hay perfil</h3>
                  <p>Aquí va una persona de Palenque: foto y una cita.</p>
                </div>
              )}
              {sinAgenda ? <ModuloAgendaVacia /> : null}
            </div>
            {!sinAgenda ? (
              <aside className="agenda-portada">
                <h2 className="ui titulo-bloque">Agenda</h2>
                <ol className="agenda-lista">
                  {agenda.map((evento) => (
                    <li key={evento.id}>
                      <strong>{evento.que}</strong>
                      <br />
                      <time dateTime={evento.fecha}>{fechaCorta(evento.fecha)}</time>
                      {evento.donde ? ` · ${evento.donde}` : ""}
                    </li>
                  ))}
                </ol>
              </aside>
            ) : null}
          </section>

          {tarjetas.length > 3 ? (
            <section className="bloque" aria-label="Más noticias">
              <div className="rejilla-tres">
                {tarjetas.slice(3).map((pieza) => (
                  <Tarjeta key={pieza.id} pieza={pieza} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <LlamadoWhatsApp />
      </main>
    </SitioShell>
  );
}