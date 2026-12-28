"use server";

import { redirect } from "next/navigation";
import { sesionEquipo } from "@/lib/admin/sesion";
import { revalidarSitioPorPieza } from "@/lib/revalidar-sitio";
import { esSeccion } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

const ROLES_REVALIDAR = new Set([
  "edicion",
  "direccion",
  "infra",
  "reporteria",
  "corresponsal",
]);

export async function revalidarContenidoPublico(input: {
  seccion: string;
  slug?: string | null;
}) {
  const { rol } = await sesionEquipo();
  if (!rol || !ROLES_REVALIDAR.has(rol)) {
    return { ok: false as const, error: "sin permiso" };
  }
  const seccion = input.seccion.trim();
  if (!esSeccion(seccion)) {
    return { ok: false as const, error: "sección inválida" };
  }
  revalidarSitioPorPieza({
    seccion,
    slug: input.slug?.trim() || null,
  });
  return { ok: true as const };
}

export async function salir() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/entrar/");
}
