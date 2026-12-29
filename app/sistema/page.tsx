import type { Metadata } from "next";
import Link from "next/link";
import { Aviso } from "@/components/Aviso";
import { BloqueParticipacion } from "@/components/BloqueParticipacion";
import { Cita } from "@/components/Cita";
import { EtiquetaSeccion } from "@/components/EtiquetaSeccion";
import { Figura } from "@/components/Figura";
import { Kombilesa } from "@/components/Kombilesa";
import { SitioShell } from "@/components/SitioShell";
import { Tarjeta } from "@/components/Tarjeta";
import { piezasSemillaPublicadas } from "@/lib/semilla";
import { ROBOTS_NOINDEX } from "@/lib/seo";
import { NOMBRE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sistema de diseño · ${NOMBRE}`,
  robots: ROBOTS_NOINDEX,
};

const PALETA = [
  { nombre: "pechiche", var: "--color-pechiche", uso: "Texto principal, bordes fuertes" },
  { nombre: "papel", var: "--color-papel", uso: "Fondo" },
  { nombre: "pregón", var: "--color-pregon", uso: "Acento, foco, gente" },
  { nombre: "tierra", var: "--color-tierra", uso: "Cultura, alertas" },
  { nombre: "arroyo", var: "--color-arroyo", uso: "Enlaces, educación" },
  { nombre: "sabana", var: "--color-sabana", uso: "Territorio" },
  { nombre: "humo", var: "--color-humo", uso: "Texto secundario" },
  { nombre: "ceniza", var: "--color-ceniza", uso: "Fondos suaves" },
] as const;

export default function PaginaSistema() {
  const ejemplos = piezasSemillaPublicadas().filter((p) => p.slug);
  const destacada = ejemplos[0];
  const estandar = ejemplos[1];
  const compacta = ejemplos[2];
  const lista = ejemplos[3];
  const kombi = ejemplos.find((p) => p.seccion === "gente" && p.formato === "perfil");

  return (
    <SitioShell seccionActiva="portada">
      <main className="doc sistema-doc">
        <h1>Sistema de diseño</h1>
        <p>
          Referencia interna para el equipo de {NOMBRE}. Tokens en{" "}
          <code>app/diseno/tokens.css</code>; resumen en <code>DESIGN.md</code>.
        </p>

        <h2>Color</h2>
        <p>
          Paleta con roles semánticos. Contraste de texto sobre papel: pechiche y humo cumplen
          WCAG AA; los acentos de sección van sobre papel o en etiquetas con texto claro.
        </p>
        <ul className="sistema-paleta">
          {PALETA.map((item) => (
            <li key={item.nombre}>
              <figure>
                <div
                  className="muestra"
                  style={{ background: `var(${item.var})` }}
                  aria-hidden="true"
                />
                <figcaption>
                  <strong>{item.nombre}</strong>
                  <br />
                  {item.uso}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <h2>Tipografía</h2>
        <div className="sistema-tipografia">
          <p className="ui" style={{ fontSize: "var(--t-56)" }}>
            Big Shoulders — titulares
          </p>
          <p style={{ fontSize: "var(--t-17)", lineHeight: "var(--leading-lectura)" }}>
            Atkinson Hyperlegible Next — cuerpo de lectura larga en celular, 17px y
            interlineado 1.65 en artículos.
          </p>
        </div>

        <h2>Etiquetas de sección</h2>
        <div className="sistema-muestra">
          <EtiquetaSeccion seccion="comunidad" />
          <EtiquetaSeccion seccion="educacion" />
          <EtiquetaSeccion seccion="cultura" />
          <EtiquetaSeccion seccion="territorio" />
          <EtiquetaSeccion seccion="gente" formato="perfil" />
        </div>

        <h2>Cabecera y menú móvil</h2>
        <p>
          En celular, una fila: logo (tamaño <code>--t-28</code>) + botón «Secciones». El drawer se
          monta en <code>body</code> (portal), lista vertical con objetivos ≥44px, overlay oscuro y
          scroll del documento bloqueado. El nav de escritorio usa solo la clase{" "}
          <code>.nav-escritorio</code> para no heredar flex horizontal al panel.
        </p>
        <Aviso>
          En esta página puede abrir el menú con el botón del header para probar el drawer.
        </Aviso>

        <h2>Botones y enlaces</h2>
        <div className="sistema-muestra">
          <Link href="/" className="boton">
            Primario
          </Link>
          <Link href="/" className="boton boton-secundario">
            Secundario
          </Link>
          <Link href="/" className="boton boton-oscuro">
            Sobre oscuro
          </Link>
          <Link href="/" className="enlace-texto">
            Enlace en texto
          </Link>
        </div>

        <h2>Tarjetas de nota</h2>
        {destacada ? (
          <>
            <h3 className="ui titulo-bloque">Destacada</h3>
            <Tarjeta pieza={destacada} variante="destacada" />
          </>
        ) : null}
        {estandar ? (
          <>
            <h3 className="ui titulo-bloque">Estándar</h3>
            <Tarjeta pieza={estandar} variante="estandar" />
          </>
        ) : null}
        {compacta ? (
          <>
            <h3 className="ui titulo-bloque">Compacta</h3>
            <Tarjeta pieza={compacta} variante="compacta" />
          </>
        ) : null}
        {lista ? (
          <>
            <h3 className="ui titulo-bloque">Lista</h3>
            <Tarjeta pieza={lista} variante="lista" />
          </>
        ) : null}

        <h2>Cita y figura</h2>
        <Cita texto="Palenque es memoria que camina." fuente="Equipo editorial" />
        {destacada?.foto_url ? (
          <Figura
            src={destacada.foto_url}
            alt={destacada.pie_foto ?? destacada.titulo}
            pie={destacada.pie_foto}
          />
        ) : null}

        <h2>Audio</h2>
        <div className="audio-pregon">
          {ejemplos.find((p) => p.audio_url)?.audio_url ? (
            <audio
              controls
              preload="none"
              src={ejemplos.find((p) => p.audio_url)!.audio_url!}
            >
              <track kind="captions" />
            </audio>
          ) : (
            <p className="aviso">Sin audio de ejemplo.</p>
          )}
          <p className="audio-pregon-dur">Ejemplo de reproductor nativo en pregón</p>
        </div>

        <h2>Kombilesa</h2>
        {kombi ? <Kombilesa pieza={kombi} /> : <Aviso>Sin perfil de ejemplo en semilla.</Aviso>}

        <h2>Participación</h2>
        <BloqueParticipacion />

        <h2>Aviso</h2>
        <Aviso titulo="Nota:">
          Los bloques vacíos en portada usan la clase <code>vacio</code>; los errores,{" "}
          <code>error</code>.
        </Aviso>
      </main>
    </SitioShell>
  );
}