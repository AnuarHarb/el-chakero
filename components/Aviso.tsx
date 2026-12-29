import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  titulo?: string;
};

export function Aviso({ children, titulo }: Props) {
  return (
    <aside className="aviso" role="note">
      {titulo ? <strong>{titulo}</strong> : null}
      {titulo ? " " : null}
      {children}
    </aside>
  );
}