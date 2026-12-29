"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import {
  ENLACE_BOLETIN_MENU,
  ENLACE_WHATSAPP_MENU,
  type EnlaceNav,
} from "@/lib/diseno/navegacion";

type Props = {
  enlaces: EnlaceNav[];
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

function useEsCliente() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

function selectoresEnfocables(root: HTMLElement): HTMLElement[] {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => !el.hasAttribute("disabled"));
}

export function MenuMovil({ enlaces, seccionActiva }: Props) {
  const [abierto, setAbierto] = useState(false);
  const esCliente = useEsCliente();
  const panelId = useId();
  const tituloId = `${panelId}-titulo`;
  const botonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const scrollGuardado = useRef(0);

  const cerrar = useCallback((devolverFoco = true) => {
    setAbierto(false);
    if (devolverFoco) {
      requestAnimationFrame(() => botonRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!abierto) return;

    scrollGuardado.current = window.scrollY;
    document.documentElement.classList.add("menu-movil-bloqueado");
    document.body.style.top = `-${scrollGuardado.current}px`;

    const enEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") cerrar();
    };

    document.addEventListener("keydown", enEscape);
    requestAnimationFrame(() => cerrarRef.current?.focus());

    return () => {
      document.documentElement.classList.remove("menu-movil-bloqueado");
      document.body.style.top = "";
      window.scrollTo(0, scrollGuardado.current);
      document.removeEventListener("keydown", enEscape);
    };
  }, [abierto, cerrar]);

  useEffect(() => {
    if (!abierto || !panelRef.current) return;

    const panel = panelRef.current;
    const onTab = (evento: KeyboardEvent) => {
      if (evento.key !== "Tab") return;
      const focusables = selectoresEnfocables(panel);
      if (focusables.length === 0) return;
      const primero = focusables[0];
      const ultimo = focusables[focusables.length - 1];
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    };

    panel.addEventListener("keydown", onTab);
    return () => panel.removeEventListener("keydown", onTab);
  }, [abierto]);

  const capa =
    esCliente && abierto
      ? createPortal(
          <div className="menu-movil-capas">
            <button
              type="button"
              className="menu-movil-fondo"
              aria-label="Cerrar menú"
              onClick={() => cerrar()}
            />
            <div
              ref={panelRef}
              id={panelId}
              className="menu-movil-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby={tituloId}
            >
              <div className="menu-movil-panel-cabecera">
                <p className="ui" id={tituloId}>
                  Secciones
                </p>
                <button
                  ref={cerrarRef}
                  type="button"
                  className="menu-movil-cerrar"
                  onClick={() => cerrar(false)}
                >
                  <span className="sr-only">Cerrar menú</span>
                  <IconoMenu abierto />
                </button>
              </div>
              <nav className="menu-movil-nav" aria-label="Secciones del medio">
                <ul className="menu-movil-lista">
                  {enlaces.map((enlace) => (
                    <li key={enlace.slug}>
                      <Link
                        href={enlace.href}
                        aria-current={seccionActiva === enlace.slug ? "page" : undefined}
                        className="menu-movil-enlace"
                        onClick={() => cerrar(false)}
                      >
                        {enlace.etiqueta}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <footer className="menu-movil-pie">
                <a
                  className="menu-movil-enlace menu-movil-enlace--utilidad"
                  href={ENLACE_WHATSAPP_MENU.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => cerrar(false)}
                >
                  {ENLACE_WHATSAPP_MENU.etiqueta}
                </a>
                <Link
                  href={ENLACE_BOLETIN_MENU.href}
                  className="menu-movil-enlace menu-movil-enlace--utilidad"
                  onClick={() => cerrar(false)}
                >
                  {ENLACE_BOLETIN_MENU.etiqueta}
                </Link>
              </footer>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div className="menu-movil">
      <button
        ref={botonRef}
        type="button"
        className="menu-movil-disparador"
        aria-expanded={abierto}
        aria-controls={panelId}
        aria-haspopup="dialog"
        onClick={() => setAbierto((valor) => !valor)}
      >
        <IconoMenu abierto={abierto} />
        <span className="menu-movil-disparador-texto">Secciones</span>
      </button>
      {capa}
    </div>
  );
}