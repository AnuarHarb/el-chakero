"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

type Enlace = {
  href: string;
  slug: string;
  etiqueta: string;
};

type Props = {
  enlaces: Enlace[];
  seccionActiva?: string;
};

function IconoMenu({ abierto }: { abierto: boolean }) {
  return (
    <svg
      className="icono-menu"
      viewBox="0 0 24 24"
      aria-hidden="true"
      width={24}
      height={24}
    >
      {abierto ? (
        <path
          fill="currentColor"
          d="M6.4 5.3 12 10.9l5.6-5.6 1.4 1.4L13.4 12l5.6 5.6-1.4 1.4L12 13.4l-5.6 5.6-1.4-1.4L10.6 12 5 6.4z"
        />
      ) : (
        <path
          fill="currentColor"
          d="M3 6.75h18v2.25H3V6.75Zm0 5.25h18v2.25H3V12Zm0 5.25h18v2.25H3v-2.25Z"
        />
      )}
    </svg>
  );
}

export function MenuMovil({ enlaces, seccionActiva }: Props) {
  const [abierto, setAbierto] = useState(false);
  const panelId = useId();
  const botonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;

    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const enEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        setAbierto(false);
        botonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", enEscape);
    return () => {
      document.body.style.overflow = anterior;
      document.removeEventListener("keydown", enEscape);
    };
  }, [abierto]);

  return (
    <div className={`menu-movil${abierto ? " menu-movil--abierto" : ""}`}>
      <button
        ref={botonRef}
        type="button"
        className="menu-movil-disparador"
        aria-expanded={abierto}
        aria-controls={panelId}
        onClick={() => setAbierto((valor) => !valor)}
      >
        <IconoMenu abierto={abierto} />
        <span>Secciones</span>
      </button>

      {abierto ? (
        <div
          className="menu-movil-fondo"
          role="presentation"
          onClick={() => setAbierto(false)}
        />
      ) : null}

      <nav
        id={panelId}
        className={`menu-movil-panel${abierto ? " menu-movil-panel--abierto" : ""}`}
        aria-label="Secciones"
        aria-hidden={!abierto}
      >
        <div className="menu-movil-panel-cabecera">
          <p className="ui">Secciones</p>
          <button
            type="button"
            className="menu-movil-cerrar"
            onClick={() => setAbierto(false)}
          >
            <span className="sr-only">Cerrar menú</span>
            <IconoMenu abierto />
          </button>
        </div>
        {enlaces.map((enlace) => (
          <Link
            key={enlace.slug}
            href={enlace.href}
            aria-current={seccionActiva === enlace.slug ? "page" : undefined}
            onClick={() => setAbierto(false)}
          >
            {enlace.etiqueta}
          </Link>
        ))}
      </nav>
    </div>
  );
}