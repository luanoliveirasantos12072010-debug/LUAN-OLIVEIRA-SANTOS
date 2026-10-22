-- Site Top: cole tudo isto em Supabase → SQL Editor → Run.

create table if not exists public.projects (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null default 'Novo site',
  prompt text,
  html text,
  spec jsonb,
  messages jsonb not null default '[]',
  history jsonb not null default '[]',
  slug text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.published_sites (
  slug text primary key check (slug ~ '^[a-z0-9-]{1,48}$'),
  project_id uuid not null references public.projects on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  html text not null,
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;
alter table public.published_sites enable row level security;

-- Cada usuário só vê e altera os próprios projetos.
drop policy if exists "projetos do dono" on public.projects;
create policy "projetos do dono" on public.projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Sites publicados: qualquer pessoa pode ver; só o dono publica/altera/remove.
drop policy if exists "sites publicos" on public.published_sites;
create policy "sites publicos" on public.published_sites for select using (true);
drop policy if exists "dono publica" on public.published_sites;
create policy "dono publica" on public.published_sites for insert with check (auth.uid() = user_id);
drop policy if exists "dono atualiza" on public.published_sites;
create policy "dono atualiza" on public.published_sites for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "dono remove" on public.published_sites;
create policy "dono remove" on public.published_sites for delete using (auth.uid() = user_id);
