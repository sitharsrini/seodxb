-- Admin CRM for seodxb.com: lead status and notes, contact-click tracking, and an admin
-- password held in Supabase Vault (secret name: seodxb_admin_key) instead of in code.
-- Before running on a new project, create the secret once:
--   select vault.create_secret('<a long password>', 'seodxb_admin_key');

alter table public.seodxb_leads
  add column if not exists status text not null default 'new',
  add column if not exists follow_up date,
  add column if not exists value_aed numeric(12,2),
  add column if not exists updated_at timestamptz;
alter table public.seodxb_leads drop constraint if exists seodxb_leads_status_chk;
alter table public.seodxb_leads add constraint seodxb_leads_status_chk
  check (status in ('new','contacted','qualified','proposal','won','lost','spam','deleted'));

create table if not exists public.seodxb_lead_notes (
  id bigint generated always as identity primary key,
  lead_id bigint not null references public.seodxb_leads(id) on delete cascade,
  kind text not null default 'note' check (kind in ('note','status')),
  body text not null,
  created_at timestamptz not null default now()
);
create index if not exists seodxb_lead_notes_lead_idx on public.seodxb_lead_notes(lead_id);
alter table public.seodxb_lead_notes enable row level security;
revoke all on public.seodxb_lead_notes from anon, authenticated;

create table if not exists public.seodxb_clicks (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('whatsapp','phone','email','social')),
  target text,
  page_url text,
  page_title text,
  referrer text,
  landing_page text,
  first_referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  click_id text,
  channel text,
  country text,
  device text,
  created_at timestamptz not null default now()
);
create index if not exists seodxb_clicks_created_idx on public.seodxb_clicks(created_at desc);
alter table public.seodxb_clicks enable row level security;
revoke all on public.seodxb_clicks from anon, authenticated;
grant insert on public.seodxb_clicks to anon;
drop policy if exists "seodxb_clicks anon insert" on public.seodxb_clicks;
create policy "seodxb_clicks anon insert" on public.seodxb_clicks for insert to anon with check (true);

create or replace function public.seodxb_admin_ok(p_key text) returns boolean
language plpgsql security definer set search_path = public, vault as $$
declare k text;
begin
  select decrypted_secret into k from vault.decrypted_secrets where name = 'seodxb_admin_key';
  if k is null or p_key is null or p_key = '' or p_key <> k then
    perform pg_sleep(0.4); -- slows password guessing
    return false;
  end if;
  return true;
end $$;

create or replace function public.get_seodxb_leads(p_key text) returns setof public.seodxb_leads
language plpgsql security definer set search_path = public as $$
begin
  if not public.seodxb_admin_ok(p_key) then raise exception 'unauthorized'; end if;
  return query select * from public.seodxb_leads order by id desc limit 2000;
end $$;

create or replace function public.seodxb_admin_data(p_key text) returns jsonb
language plpgsql security definer set search_path = public, vault as $$
begin
  if not public.seodxb_admin_ok(p_key) then raise exception 'unauthorized'; end if;
  return jsonb_build_object(
    'leads', coalesce((select jsonb_agg(to_jsonb(l) order by l.id desc) from (select * from public.seodxb_leads order by id desc limit 2000) l), '[]'::jsonb),
    'notes', coalesce((select jsonb_agg(to_jsonb(n) order by n.id) from public.seodxb_lead_notes n), '[]'::jsonb),
    'clicks', coalesce((select jsonb_agg(to_jsonb(c) order by c.id desc) from (select * from public.seodxb_clicks where created_at > now() - interval '90 days' order by id desc limit 5000) c), '[]'::jsonb),
    'weak_key', coalesce((select length(decrypted_secret) < 10 from vault.decrypted_secrets where name = 'seodxb_admin_key'), true)
  );
end $$;

create or replace function public.seodxb_update_lead(p_key text, p_id bigint, p_patch jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r public.seodxb_leads; s text;
begin
  if not public.seodxb_admin_ok(p_key) then raise exception 'unauthorized'; end if;
  select * into r from public.seodxb_leads where id = p_id;
  if not found then raise exception 'lead not found'; end if;
  s := coalesce(nullif(p_patch->>'status', ''), r.status);
  if s not in ('new','contacted','qualified','proposal','won','lost','spam','deleted') then raise exception 'bad status'; end if;
  if s <> r.status then
    insert into public.seodxb_lead_notes(lead_id, kind, body) values (p_id, 'status', r.status || ' -> ' || s);
  end if;
  update public.seodxb_leads set
    status = s,
    follow_up = case when p_patch ? 'follow_up' then nullif(p_patch->>'follow_up', '')::date else follow_up end,
    value_aed = case when p_patch ? 'value_aed' then nullif(p_patch->>'value_aed', '')::numeric else value_aed end,
    updated_at = now()
  where id = p_id returning * into r;
  return to_jsonb(r);
end $$;

create or replace function public.seodxb_add_note(p_key text, p_id bigint, p_body text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare n public.seodxb_lead_notes; b text := btrim(coalesce(p_body, ''));
begin
  if not public.seodxb_admin_ok(p_key) then raise exception 'unauthorized'; end if;
  if length(b) < 1 or length(b) > 5000 then raise exception 'note must be 1 to 5000 characters'; end if;
  if not exists (select 1 from public.seodxb_leads where id = p_id) then raise exception 'lead not found'; end if;
  insert into public.seodxb_lead_notes(lead_id, kind, body) values (p_id, 'note', b) returning * into n;
  update public.seodxb_leads set updated_at = now() where id = p_id;
  return to_jsonb(n);
end $$;

create or replace function public.seodxb_set_admin_key(p_key text, p_new text) returns boolean
language plpgsql security definer set search_path = public, vault as $$
declare sid uuid;
begin
  if not public.seodxb_admin_ok(p_key) then raise exception 'unauthorized'; end if;
  if p_new is null or length(p_new) < 10 or length(p_new) > 200 then raise exception 'password must be at least 10 characters'; end if;
  select id into sid from vault.secrets where name = 'seodxb_admin_key';
  perform vault.update_secret(sid, p_new);
  return true;
end $$;

revoke all on function public.seodxb_admin_ok(text), public.get_seodxb_leads(text), public.seodxb_admin_data(text),
  public.seodxb_update_lead(text, bigint, jsonb), public.seodxb_add_note(text, bigint, text), public.seodxb_set_admin_key(text, text) from public;
grant execute on function public.seodxb_admin_ok(text), public.get_seodxb_leads(text), public.seodxb_admin_data(text),
  public.seodxb_update_lead(text, bigint, jsonb), public.seodxb_add_note(text, bigint, text), public.seodxb_set_admin_key(text, text) to anon, service_role;
