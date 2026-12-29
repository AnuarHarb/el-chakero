import type { Seccion } from "@/lib/supabase/tipos";

/** Acento por sección (variable CSS de paleta; contraste AA sobre --color-papel). */
export const ACENTO_SECCION: Record<Seccion, string> = {
  comunidad: "var(--pechiche)",
  educacion: "var(--arroyo)",
  cultura: "var(--tierra)",
  territorio: "var(--sabana)",
  gente: "var(--pregon)",
};

export const DESCRIPCION_SECCION: Record<Seccion, string> = {
  comunidad: "Lo que mueve al pueblo: fe, trabajo y vida cotidiana.",
  educacion: "Escuelas, formación y futuro de las nuevas generaciones.",
  cultura: "Música, memoria, fiestas y expresión palenquera.",
  territorio: "Tierra, ambiente y lo que sostiene el territorio.",
  gente: "Rostros y voces: perfiles y entrevistas de la comunidad.",
};