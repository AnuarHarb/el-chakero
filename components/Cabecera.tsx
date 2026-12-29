import Link from "next/link";
import { fechaDelDia } from "@/lib/fecha";
import {
  ENLACES_CABECERA_ESCRITORIO,
  ENLACES_MENU_MOVIL,
} from "@/lib/diseno/navegacion";
import { Logo } from "./Logo";
import { MenuMovil } from "./MenuMovil";

type Props = {
  seccionActiva?: string;
};

function EnlacesEscritorio({ seccionActiva }: Props) {
  return (
    <>
      {ENLACES_CABECERA_ESCRITORIO.map((enlace) => (
        <Link
          key={enlace.slug}
          href={enlace.href}
          aria-current={seccionActiva === enlace.slug ? "page" : undefined}
        >
          {enlace.etiqueta}
        </Link>
      ))}
    </>
  );
}

export function Cabecera({ seccionActiva = "portada" }: Props) {
  const hoy = new Date().toISOString().slice(0, 10);

  return (
    <header className="cabecera">
      <div className="cabecera-marca">
        <Logo />
        <p className="cabecera-lema">
          El periódico digital de San Basilio de Palenque
        </p>
      </div>
      <nav className="nav-escritorio" aria-label="Secciones">
        <EnlacesEscritorio seccionActiva={seccionActiva} />
      </nav>
      <MenuMovil enlaces={ENLACES_MENU_MOVIL} seccionActiva={seccionActiva} />
      <p className="cabecera-fecha">
        <time dateTime={hoy}>{fechaDelDia()}</time>
      </p>
    </header>
  );
}