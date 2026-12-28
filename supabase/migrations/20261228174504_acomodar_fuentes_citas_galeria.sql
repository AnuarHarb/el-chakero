-- Fuentes públicas e internas, cita destacada y galería en piezas.
-- Alineado con el proyecto remoto uduuxdseikckrczmkzfq.

-- ---------------------------------------------------------------------------
-- public.piezas
-- ---------------------------------------------------------------------------

alter table public.piezas
  add column if not exists cita_texto text,
  add column if not exists cita_fuente text,
  add column if not exists galeria jsonb not null default '[]'::jsonb;

-- ---------------------------------------------------------------------------
-- public.fuentes
-- ---------------------------------------------------------------------------

alter table public.fuentes
  add column if not exists url text,
  add column if not exists fecha date,
  add column if not exists orden integer not null default 0,
  add column if not exists publica boolean not null default false,
  add column if not exists creado_en timestamptz not null default now();

create index if not exists fuentes_pieza_orden on public.fuentes (pieza_id, orden);

revoke select (verificada_por_segunda_via) on public.fuentes from anon;

-- ---------------------------------------------------------------------------
-- Vista pública (solo fuentes marcadas publica en piezas visibles)
-- ---------------------------------------------------------------------------

create or replace view public.fuentes_publicas
with (security_invoker = true) as
select
  f.id,
  f.pieza_id,
  f.descripcion as texto,
  f.url,
  f.fecha,
  f.orden
from public.fuentes f
inner join public.piezas p on p.id = f.pieza_id
where f.publica
  and p.estado in ('publicada', 'retirada');

grant select on public.fuentes_publicas to anon, authenticated;

-- ---------------------------------------------------------------------------
-- RLS fuentes
-- ---------------------------------------------------------------------------

drop policy if exists leer_fuentes_publicas on public.fuentes;

create policy leer_fuentes_publicas on public.fuentes
  for select to anon, authenticated
  using (
    publica
    and exists (
      select 1 from public.piezas
      where id = fuentes.pieza_id
        and estado in ('publicada', 'retirada')
    )
  );

drop policy if exists editar_fuentes on public.fuentes;

create policy editar_fuentes on public.fuentes
  for update to authenticated
  using (
    exists (
      select 1 from public.piezas
      where id = fuentes.pieza_id
        and (
          (autor_id = auth.uid() and estado in ('idea', 'asignada', 'borrador'))
          or privado.mi_rol() in ('edicion', 'direccion')
        )
    )
  )
  with check (
    exists (
      select 1 from public.piezas
      where id = fuentes.pieza_id
        and (
          (autor_id = auth.uid() and estado in ('idea', 'asignada', 'borrador'))
          or privado.mi_rol() in ('edicion', 'direccion')
        )
    )
  );

drop policy if exists borrar_fuentes on public.fuentes;

create policy borrar_fuentes on public.fuentes
  for delete to authenticated
  using (
    exists (
      select 1 from public.piezas
      where id = fuentes.pieza_id
        and (
          (autor_id = auth.uid() and estado in ('idea', 'asignada', 'borrador'))
          or privado.mi_rol() in ('edicion', 'direccion')
        )
    )
  );

-- ---------------------------------------------------------------------------
-- Historial de fuentes
-- ---------------------------------------------------------------------------

drop trigger if exists historial_fuentes on public.fuentes;

create trigger historial_fuentes
  after insert or update or delete on public.fuentes
  for each row execute function privado.escribir_historial();