import {
  piezaSemilla,
  piezasSemillaDeSeccion,
  piezasSemillaPublicadas,
  SEMILLA_AGENDA,
} from "./semilla";
import { isSupabaseConfigured } from "./supabase/config";
import { createPublicClient } from "./supabase/public";
import type {
  EventoAgenda,
  FotoPublica,
  FuentePublica,
  PiezaPublica,
  Seccion,
} from "./supabase/tipos";

const PIEZA_PUBLICA =
  "id, slug, titulo, seccion, formato, entradilla, cuerpo, foto_url, pie_foto, audio_url, duracion, transparencia, fecha_publicacion, actualizado_en, estado, motivo_retiro, cita_texto, cita_fuente, galeria, autor:perfiles!piezas_autor_id_fkey(nombre)";

export type PiezaIndiceSeo = Pick<
  PiezaPublica,
  "slug" | "seccion" | "titulo" | "entradilla" | "foto_url" | "fecha_publicacion" | "actualizado_en"
> & {
  slug: string;
};

type PiezaDb = PiezaPublica & {
  cita_texto?: string | null;
  cita_fuente?: string | null;
  galeria?: unknown;
};

type FuenteDb = {
  id: string;
  pieza_id: string;
  texto: string;
  url: string | null;
  fecha: string | null;
  orden: number;
};

function normalizarGaleria(valor: unknown): FotoPublica[] {
  if (!Array.isArray(valor)) return [];
  return valor
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const url = "url" in item && typeof item.url === "string" ? item.url.trim() : "";
      if (!url) return null;
      const pie =
        "pie" in item && typeof item.pie === "string" ? item.pie.trim() : "";
      return pie ? { url, pie } : { url };
    })
    .filter((foto): foto is FotoPublica => foto !== null);
}

function mapearPiezaPublica(
  fila: PiezaDb,
  fuentes?: FuentePublica[] | null,
): PiezaPublica {
  const {
    cita_texto: citaTexto,
    cita_fuente: citaFuente,
    galeria: galeriaCruda,
    ...resto
  } = fila;

  const cita = citaTexto?.trim()
    ? {
        texto: citaTexto.trim(),
        fuente: citaFuente?.trim() || undefined,
      }
    : null;

  return {
    ...resto,
    cita,
    galeria: normalizarGaleria(galeriaCruda),
    fuentes: fuentes ?? undefined,
  };
}

async function cargarFuentesPublicasPorPieza(
  supabase: ReturnType<typeof createPublicClient>,
  piezaIds: string[],
): Promise<Map<string, FuentePublica[]>> {
  const mapa = new Map<string, FuentePublica[]>();
  if (piezaIds.length === 0) return mapa;

  const { data, error } = await supabase
    .from("fuentes_publicas")
    .select("id, pieza_id, texto, url, fecha, orden")
    .in("pieza_id", piezaIds)
    .order("orden", { ascending: true });

  if (error || !data) return mapa;

  for (const fila of data as FuenteDb[]) {
    const lista = mapa.get(fila.pieza_id) ?? [];
    lista.push({
      id: fila.id,
      texto: fila.texto,
      url: fila.url,
      fecha: fila.fecha,
    });
    mapa.set(fila.pieza_id, lista);
  }

  return mapa;
}

async function enriquecerPiezas(
  supabase: ReturnType<typeof createPublicClient>,
  filas: PiezaDb[],
): Promise<PiezaPublica[]> {
  const ids = filas.map((fila) => fila.id);
  const fuentesPorPieza = await cargarFuentesPublicasPorPieza(supabase, ids);
  return filas.map((fila) =>
    mapearPiezaPublica(fila, fuentesPorPieza.get(fila.id) ?? []),
  );
}

export type Portada = {
  pregon: PiezaPublica | null;
  tarjetas: PiezaPublica[];
  gente: PiezaPublica | null;
  agenda: EventoAgenda[];
  supabaseListo: boolean;
  usandoSemilla: boolean;
};

function evitarFotosConsecutivas(piezas: PiezaPublica[]): PiezaPublica[] {
  const lista = [...piezas];
  for (let i = 1; i < lista.length; i += 1) {
    const fotoAnterior = lista[i - 1]?.foto_url?.trim();
    const fotoActual = lista[i]?.foto_url?.trim();
    if (!fotoAnterior || !fotoActual || fotoAnterior !== fotoActual) continue;

    const otroIndice = lista.findIndex(
      (pieza, indice) =>
        indice > i && pieza.foto_url?.trim() && pieza.foto_url.trim() !== fotoAnterior,
    );
    if (otroIndice > i) {
      const temporal = lista[i];
      lista[i] = lista[otroIndice];
      lista[otroIndice] = temporal;
    }
  }
  return lista;
}

function ordenarTarjetasPortada(
  candidatas: PiezaPublica[],
  bloqueados: { ids: Set<string>; fotos: Set<string> },
): PiezaPublica[] {
  const filtradas = candidatas.filter((pieza) => {
    if (bloqueados.ids.has(pieza.id)) return false;
    const foto = pieza.foto_url?.trim();
    if (foto && bloqueados.fotos.has(foto)) return false;
    return true;
  });
  return evitarFotosConsecutivas(filtradas).slice(0, 8);
}

function armarPortada(
  piezas: PiezaPublica[],
  agenda: EventoAgenda[],
  extras: Pick<Portada, "supabaseListo" | "usandoSemilla">,
): Portada {
  const pregon =
    piezas.find((pieza) => pieza.formato === "pregon" || pieza.formato === "noticia") ??
    piezas[0] ??
    null;
  const resto = piezas.filter((pieza) => pieza.id !== pregon?.id);
  const gente = resto.find((pieza) => pieza.seccion === "gente") ?? null;
  const tarjetasBrutas = resto.filter((pieza) => pieza.id !== gente?.id);

  const bloqueados = {
    ids: new Set<string>(),
    fotos: new Set<string>(),
  };
  if (pregon?.id) bloqueados.ids.add(pregon.id);
  if (gente?.id) bloqueados.ids.add(gente.id);
  if (pregon?.foto_url?.trim()) bloqueados.fotos.add(pregon.foto_url.trim());
  if (gente?.foto_url?.trim()) bloqueados.fotos.add(gente.foto_url.trim());

  return {
    pregon,
    tarjetas: ordenarTarjetasPortada(tarjetasBrutas, bloqueados),
    gente,
    agenda,
    ...extras,
  };
}

function portadaSemilla(supabaseListo: boolean): Portada {
  return armarPortada(piezasSemillaPublicadas(), SEMILLA_AGENDA, {
    supabaseListo,
    usandoSemilla: true,
  });
}

function portadaSinSemilla(supabaseListo: boolean): Portada {
  return armarPortada([], [], {
    supabaseListo,
    usandoSemilla: false,
  });
}

export async function cargarPortada(): Promise<Portada> {
  const supabaseListo = isSupabaseConfigured();

  if (!supabaseListo) {
    return portadaSemilla(false);
  }

  try {
    const supabase = createPublicClient();
    const [{ data: piezas, error: errorPiezas }, { data: agenda, error: errorAgenda }] =
      await Promise.all([
        supabase
          .from("piezas")
          .select(PIEZA_PUBLICA)
          .eq("estado", "publicada")
          .order("fecha_publicacion", { ascending: false })
          .limit(9),
        supabase
          .from("agenda")
          .select("id, fecha, hora, que, donde, convoca")
          .gte("fecha", new Date().toISOString().slice(0, 10))
          .order("fecha", { ascending: true })
          .limit(5),
      ]);

    if (errorPiezas) {
      return portadaSinSemilla(true);
    }

    const filas = (piezas ?? []) as unknown as PiezaDb[];
    if (filas.length === 0) {
      return portadaSinSemilla(true);
    }

    const lista = await enriquecerPiezas(supabase, filas);
    const eventos = errorAgenda ? [] : ((agenda ?? []) as EventoAgenda[]);

    return armarPortada(lista, eventos, {
      supabaseListo: true,
      usandoSemilla: false,
    });
  } catch {
    return portadaSinSemilla(true);
  }
}

export async function cargarPiezasDeSeccion(
  seccion: Seccion,
): Promise<{ piezas: PiezaPublica[]; usandoSemilla: boolean }> {
  if (!isSupabaseConfigured()) {
    return { piezas: piezasSemillaDeSeccion(seccion), usandoSemilla: true };
  }

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("piezas")
      .select(PIEZA_PUBLICA)
      .eq("estado", "publicada")
      .eq("seccion", seccion)
      .order("fecha_publicacion", { ascending: false });

    if (error) {
      return { piezas: [], usandoSemilla: false };
    }

    const filas = (data ?? []) as unknown as PiezaDb[];
    if (filas.length === 0) {
      return { piezas: [], usandoSemilla: false };
    }

    const lista = await enriquecerPiezas(supabase, filas);
    return { piezas: lista, usandoSemilla: false };
  } catch {
    return { piezas: [], usandoSemilla: false };
  }
}

export async function cargarPieza(
  seccion: Seccion,
  slug: string,
): Promise<PiezaPublica | null> {
  if (!isSupabaseConfigured()) {
    return piezaSemilla(seccion, slug);
  }

  const supabase = createPublicClient();
  const { data } = await supabase
    .from("piezas")
    .select(PIEZA_PUBLICA)
    .eq("seccion", seccion)
    .eq("slug", slug)
    .in("estado", ["publicada", "retirada"])
    .maybeSingle();

  if (data) {
    const fila = data as unknown as PiezaDb;
    const [pieza] = await enriquecerPiezas(supabase, [fila]);
    return pieza;
  }

  return null;
}

export async function cargarPregones(): Promise<PiezaPublica[]> {
  if (!isSupabaseConfigured()) {
    return piezasSemillaPublicadas().filter((pieza) => pieza.audio_url);
  }

  const supabase = createPublicClient();
  const { data } = await supabase
    .from("piezas")
    .select(PIEZA_PUBLICA)
    .eq("estado", "publicada")
    .not("audio_url", "is", null)
    .order("fecha_publicacion", { ascending: false });

  const filas = (data ?? []) as unknown as PiezaDb[];
  if (filas.length === 0) {
    return [];
  }

  return enriquecerPiezas(supabase, filas);
}

export async function cargarAgenda(): Promise<{
  eventos: EventoAgenda[];
  usandoSemilla: boolean;
}> {
  if (!isSupabaseConfigured()) {
    return { eventos: SEMILLA_AGENDA, usandoSemilla: true };
  }

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("agenda")
      .select("id, fecha, hora, que, donde, convoca")
      .order("fecha", { ascending: true });
    if (error) {
      return { eventos: [], usandoSemilla: false };
    }
    const eventos = (data ?? []) as EventoAgenda[];
    return { eventos, usandoSemilla: false };
  } catch {
    return { eventos: [], usandoSemilla: false };
  }
}

export async function cargarPiezasIndiceSeo(): Promise<PiezaIndiceSeo[]> {
  if (!isSupabaseConfigured()) {
    return piezasSemillaPublicadas()
      .filter((p): p is PiezaPublica & { slug: string } => Boolean(p.slug))
      .map((p) => ({
        slug: p.slug as string,
        seccion: p.seccion,
        titulo: p.titulo,
        entradilla: p.entradilla,
        foto_url: p.foto_url,
        fecha_publicacion: p.fecha_publicacion,
        actualizado_en: p.fecha_publicacion,
      }));
  }

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("piezas")
      .select(
        "slug, seccion, titulo, entradilla, foto_url, fecha_publicacion, actualizado_en",
      )
      .eq("estado", "publicada")
      .not("slug", "is", null)
      .order("fecha_publicacion", { ascending: false });

    if (error || !data) return [];

    return (data as PiezaIndiceSeo[]).filter((p) => Boolean(p.slug?.trim()));
  } catch {
    return [];
  }
}

export async function cargarSlugsPiezasPublicadas(): Promise<
  { seccion: Seccion; slug: string }[]
> {
  const piezas = await cargarPiezasIndiceSeo();
  return piezas.map((p) => ({ seccion: p.seccion, slug: p.slug }));
}