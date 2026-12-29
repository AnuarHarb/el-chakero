import type { PiezaPublica, Seccion } from "@/lib/supabase/tipos";

export function ultimaPiezaPorSeccion(
  piezas: PiezaPublica[],
): Partial<Record<Seccion, PiezaPublica>> {
  const mapa: Partial<Record<Seccion, PiezaPublica>> = {};
  for (const pieza of piezas) {
    if (!mapa[pieza.seccion]) {
      mapa[pieza.seccion] = pieza;
    }
  }
  return mapa;
}

/** Orden editorial en portada: una destacada, dos secundarias, resto en lista. */
export function repartirTarjetasPortada(tarjetas: PiezaPublica[]) {
  const destacada = tarjetas[0] ?? null;
  const secundarias = tarjetas.slice(1, 3);
  const resto = tarjetas.slice(3);
  return { destacada, secundarias, resto };
}