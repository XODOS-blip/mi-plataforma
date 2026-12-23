-- Ejecutar en Supabase > SQL Editor.
create table if not exists public.games(id uuid primary key default gen_random_uuid(),title text not null,description text,platform text not null check(platform in('3ds','android')),version text,cover_url text,download_url text not null,published boolean not null default false,created_at timestamptz not null default now());
create table if not exists public.download_events(id uuid primary key default gen_random_uuid(),game_id uuid not null references public.games(id) on delete cascade,user_id uuid not null references auth.users(id) on delete cascade,status text not null default 'started',created_at timestamptz not null default now());
alter table public.games enable row level security;alter table public.download_events enable row level security;
drop policy if exists "Published games visible to signed-in users" on public.games;
create policy "Published games visible to signed-in users" on public.games for select to authenticated using(published=true or(auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "Admins insert games" on public.games;
create policy "Admins insert games" on public.games for insert to authenticated with check((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "Admins update games" on public.games;
create policy "Admins update games" on public.games for update to authenticated using((auth.jwt()->'app_metadata'->>'role')='admin') with check((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "Admins delete games" on public.games;
create policy "Admins delete games" on public.games for delete to authenticated using((auth.jwt()->'app_metadata'->>'role')='admin');
drop policy if exists "Users create own download event" on public.download_events;
create policy "Users create own download event" on public.download_events for insert to authenticated with check(auth.uid()=user_id);
drop policy if exists "Users read own download events" on public.download_events;
create policy "Users read own download events" on public.download_events for select to authenticated using(auth.uid()=user_id);
