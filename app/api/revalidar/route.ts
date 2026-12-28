import { NextResponse } from "next/server";
import { revalidarSitioPorPieza } from "@/lib/revalidar-sitio";
import { supabaseServiceRoleKey } from "@/lib/supabase/config";

export async function POST(request: Request) {
  const secreto = request.headers.get("x-webhook-secret");
  const esperado = supabaseServiceRoleKey();

  if (!esperado || secreto !== esperado) {
    return NextResponse.json({ ok: false, error: "no autorizado" }, { status: 401 });
  }

  let cuerpo: { seccion?: string; slug?: string; portada?: boolean } = {};
  try {
    cuerpo = (await request.json()) as typeof cuerpo;
  } catch {
    cuerpo = {};
  }

  revalidarSitioPorPieza({
    seccion: cuerpo.seccion,
    slug: cuerpo.slug,
    portada: cuerpo.portada,
  });

  return NextResponse.json({ ok: true });
}
