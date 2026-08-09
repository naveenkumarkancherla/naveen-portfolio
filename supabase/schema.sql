-- =============================================================================
-- Naveen Kancherla — Portfolio schema
-- Run this in the Supabase SQL editor (Dashboard → SQL Editor → New query).
-- Safe to re-run: uses IF NOT EXISTS / CREATE OR REPLACE and drops policies first.
-- =============================================================================

-- Needed for gen_random_uuid()
create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- Helper: keep an updated_at column fresh
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- =============================================================================
-- TABLES
-- =============================================================================

-- Profile — a single row holds all "about me" fields.
create table if not exists public.profile (
  id           uuid primary key default gen_random_uuid(),
  name         text not null default '',
  title        text not null default '',
  tagline      text not null default '',
  bio          text not null default '',
  photo_url    text,
  resume_url   text,
  email        text,
  phone        text,
  location     text,
  languages    text[] not null default '{}',
  updated_at   timestamptz not null default now()
);

create table if not exists public.skills (
  id          uuid primary key default gen_random_uuid(),
  category    text not null,           -- Languages | Frameworks | Technologies | Tools
  name        text not null,
  proficiency int not null default 60, -- 0-100
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.experience (
  id          uuid primary key default gen_random_uuid(),
  company     text not null,
  role        text not null,
  start_date  text,                    -- free text e.g. "May 2024" for display flexibility
  end_date    text,                    -- null / '' = Present
  location    text,
  work_type   text,                    -- On-site | Remote | Hybrid, etc.
  bullets     jsonb not null default '[]'::jsonb,
  logo_url    text,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text not null default '',
  tech_tags   text[] not null default '{}',
  source_url  text,
  demo_url    text,
  image_url   text,
  images      text[] not null default '{}',
  featured    boolean not null default false,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

-- Adds images[] to projects tables created before multi-image support.
alter table public.projects add column if not exists images text[] not null default '{}';

create table if not exists public.achievements (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  year        text,
  description text not null default '',
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.certifications (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  issuer_year text,
  url         text,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.education (
  id          uuid primary key default gen_random_uuid(),
  degree      text not null,
  institution text not null,
  duration    text,
  score       text,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

-- Contact + social links (LinkedIn, GitHub, LeetCode, GfG, etc.)
create table if not exists public.social_links (
  id          uuid primary key default gen_random_uuid(),
  label       text not null,           -- LinkedIn | GitHub | LeetCode | GeeksforGeeks | ...
  url         text not null,
  icon        text,                    -- lucide icon key, optional
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

-- Contact form submissions.
create table if not exists public.messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null,
  message     text not null,
  is_read     boolean not null default false,
  created_at  timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- updated_at triggers
-- -----------------------------------------------------------------------------
do $$
declare
  t text;
begin
  foreach t in array array[
    'profile','skills','experience','projects','achievements',
    'certifications','education','social_links'
  ]
  loop
    execute format('drop trigger if exists set_updated_at on public.%I;', t);
    execute format(
      'create trigger set_updated_at before update on public.%I
         for each row execute function public.set_updated_at();', t);
  end loop;
end $$;

-- =============================================================================
-- ROW LEVEL SECURITY
-- Content tables: anyone can read; only authenticated (you) can write.
-- messages: anyone can insert (contact form); only authenticated can read/update.
-- =============================================================================

alter table public.profile        enable row level security;
alter table public.skills         enable row level security;
alter table public.experience     enable row level security;
alter table public.projects       enable row level security;
alter table public.achievements   enable row level security;
alter table public.certifications enable row level security;
alter table public.education      enable row level security;
alter table public.social_links   enable row level security;
alter table public.messages       enable row level security;

-- Public read + authenticated write for content tables
do $$
declare
  t text;
begin
  foreach t in array array[
    'profile','skills','experience','projects','achievements',
    'certifications','education','social_links'
  ]
  loop
    execute format('drop policy if exists "public_read_%1$s" on public.%1$I;', t);
    execute format('drop policy if exists "auth_write_%1$s" on public.%1$I;', t);

    execute format(
      'create policy "public_read_%1$s" on public.%1$I
         for select using (true);', t);

    -- authenticated role = your admin account (no public sign-up is enabled)
    execute format(
      'create policy "auth_write_%1$s" on public.%1$I
         for all to authenticated using (true) with check (true);', t);
  end loop;
end $$;

-- messages: public can insert only; authenticated can read + update (mark read)
drop policy if exists "public_insert_messages" on public.messages;
drop policy if exists "auth_read_messages"     on public.messages;
drop policy if exists "auth_update_messages"   on public.messages;
drop policy if exists "auth_delete_messages"   on public.messages;

create policy "public_insert_messages" on public.messages
  for insert to anon, authenticated with check (true);

create policy "auth_read_messages" on public.messages
  for select to authenticated using (true);

create policy "auth_update_messages" on public.messages
  for update to authenticated using (true) with check (true);

create policy "auth_delete_messages" on public.messages
  for delete to authenticated using (true);

-- =============================================================================
-- STORAGE — public bucket "portfolio" for photo, project images, resume PDF
-- =============================================================================
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do update set public = true;

drop policy if exists "portfolio_public_read"   on storage.objects;
drop policy if exists "portfolio_auth_insert"   on storage.objects;
drop policy if exists "portfolio_auth_update"   on storage.objects;
drop policy if exists "portfolio_auth_delete"   on storage.objects;

create policy "portfolio_public_read" on storage.objects
  for select using (bucket_id = 'portfolio');

create policy "portfolio_auth_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'portfolio');

create policy "portfolio_auth_update" on storage.objects
  for update to authenticated using (bucket_id = 'portfolio') with check (bucket_id = 'portfolio');

create policy "portfolio_auth_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'portfolio');
