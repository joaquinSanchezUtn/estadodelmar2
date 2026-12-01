-- Textos largos detrás de las tarjetas (pedido de la dueña, 2026-12-01): en la home las tarjetas quedan cortas
-- y el texto extenso se lee al hacer clic.
--
-- 1) Cada ventana suma `texto`: el texto largo de su página (/estado/:id), antes de los temas. Opcional.
--    Se siembra con la frase que tenía hasta hoy en `estado_interno`, para que ninguna página quede vacía;
--    `estado_interno` pasa a ser la frase corta de la tarjeta.
-- 2) Las tarjetas de «Cómo funciona» se abren: su texto ahora puede ser largo (hasta 2000, antes 200).

alter table public.estados
  add column texto text,
  add constraint estados_texto_largo check (texto is null or char_length(btrim(texto)) between 1 and 4000);

update public.estados set texto = estado_interno where texto is null;

-- Misma función que la 0017, con el texto de cada tarjeta hasta 2000. `create or replace` conserva los
-- permisos (el revoke de public y anon de la 0017 sigue en pie).
create or replace function public.pasos_validos(pasos jsonb)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select
    jsonb_typeof(pasos) = 'array'
    and jsonb_array_length(pasos) <= 6
    and not exists (
      select 1 from jsonb_array_elements(pasos) e
      where jsonb_typeof(e) <> 'object'
        or not (e ? 'titulo') or not (e ? 'texto')
        or jsonb_typeof(e -> 'titulo') <> 'string' or jsonb_typeof(e -> 'texto') <> 'string'
        or char_length(btrim(e ->> 'titulo')) not between 1 and 60
        or char_length(btrim(e ->> 'texto')) not between 1 and 2000
        or exists (select 1 from jsonb_object_keys(e) k where k not in ('titulo', 'texto'))
    );
$$;
