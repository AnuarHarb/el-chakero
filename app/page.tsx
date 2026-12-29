import { BloqueParticipacion } from "@/components/BloqueParticipacion";
import { ModuloAgendaVacia } from "@/components/ModuloAgendaVacia";
import { Kombilesa } from "@/components/Kombilesa";
import { LlamadoWhatsApp } from "@/components/LlamadoWhatsApp";
import { Pregon } from "@/components/Pregon";
import { RecorridoSecciones } from "@/components/RecorridoSecciones";
import { SitioShell } from "@/components/SitioShell";
import { Tarjeta } from "@/components/Tarjeta";
import { cargarPortada } from "@/lib/contenido";
import { ultimaPiezaPorSeccion, repartirTarjetasPortada } from "@/lib/diseno/portada";
import { fechaCorta } from "@/lib/fecha";
import type { PiezaPublica } from "@/lib/supabase/tipos";

export const revalidate = 120;

function piezasParaRecorrido(
  pregon: PiezaPublica | null,
  tarjetas: PiezaPublica[],
  gente: PiezaPublica | null,
): PiezaPublica[] {
  const lista: PiezaPublica[] = [...tarjetas];
  if (pregon) lista.unshift(pregon);
  if (gente) lista.push(gente);
  return lista;
}

export default async function Portada() {
  const { pregon, tarjetas, gente, agenda } = await cargarPortada();
  const sinAgenda = agenda.length === 0;
  const { destacada, secundarias, resto } = repartirTarjetasPortada(tarjetas);
  const ultimaPorSeccion = ultimaPiezaPorSeccion(
    piezasParaRecorrido(pregon, tarjetas, gente),
  );

  return (
    <SitioShell seccionActiva="portada">
      <main>
        <Pregon pieza={pregon} titularComoH1 />

        <div className="doc">
          <section className="portada-editorial" aria-labelledby="noticias-portada">
            <h2 id="noticias-portada" className="ui titulo-bloque">
              Noticias del pueblo
            </h2>
            {tarjetas.length === 0 ? (
              <div className="vacio">
                <h3>Hoy no hay más piezas en portada</h3>
                <p>
                  Las noticias del día van debajo del pregón. Cuando el equipo publique,
                  aparecen aquí con foto y fecha.
                </p>
              </div>
            ) : (
              <>
                <div className="portada-editorial-principal">
                  {destacada ? <Tarjeta pieza={destacada} variante="destacada" /> : null}
                  {secundarias.length > 0 ? (
                    <div className="portada-editorial-secundarias">
                      {secundarias.map((pieza) => (
                        <Tarjeta key={pieza.id} pieza={pieza} variante="compacta" />
                      ))}
                    </div>
                  ) : null}
                </div>
                {resto.length > 0 ? <MasNoticias piezas={resto} /> : null}
              </>
            )}
          </section>

          <RecorridoSecciones ultimaPorSeccion={ultimaPorSeccion} />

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

          <BloqueParticipacion />
        </div>

        <LlamadoWhatsApp />
      </main>
    </SitioShell>
  );
}

function MasNoticias({ piezas }: { piezas: PiezaPublica[] }) {
  return (
    <section aria-labelledby="mas-noticias" className="bloque">
      <h2 id="mas-noticias" className="ui titulo-bloque">
        Más noticias
      </h2>
      <div className="portada-lista">
        {piezas.map((pieza) => (
          <Tarjeta key={pieza.id} pieza={pieza} variante="lista" />
        ))}
      </div>
    </section>
  );
}