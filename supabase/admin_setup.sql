-- Varia Studio CMS and admin panel
-- Run once in the SQL Editor of the dedicated Varia Studio Supabase project.
-- Admin access is allowlisted by verified Supabase Auth email. Never put a service-role key in the browser.

create extension if not exists pgcrypto;

create table if not exists public.admin_allowlist (
  email text primary key,
  created_at timestamptz not null default now()
);
insert into public.admin_allowlist(email) values ('mah.kzmi21@gmail.com')
on conflict (email) do nothing;

create or replace function public.is_varia_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_allowlist a
    where lower(a.email) = lower((select auth.jwt() ->> 'email'))
  );
$$;

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_fa text not null default '',
  excerpt_en text not null default '',
  excerpt_fa text not null default '',
  body_en text not null default '',
  body_fa text not null default '',
  category text not null default 'INSIGHT',
  cover_path text,
  status text not null default 'draft' check (status in ('draft','published')),
  seo_title_en text,
  seo_title_fa text,
  seo_description_en text,
  seo_description_fa text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  author_id uuid references auth.users(id) on delete set null
);
create index if not exists articles_publication_idx on public.articles(status, published_at desc);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_fa text not null default '',
  summary_en text not null default '',
  summary_fa text not null default '',
  description_en text not null default '',
  description_fa text not null default '',
  product_type text not null default 'digital',
  price numeric(12,2),
  currency text not null default 'USD',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  file_path text,
  cover_path text,
  seo_title_en text,
  seo_title_fa text,
  seo_description_en text,
  seo_description_fa text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_fa text not null default '',
  summary_en text not null default '',
  summary_fa text not null default '',
  body_en text not null default '',
  body_fa text not null default '',
  client_label text,
  category text not null default 'RESEARCH',
  status text not null default 'draft' check (status in ('draft','published')),
  cover_path text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_fa text not null default '',
  description_en text not null default '',
  description_fa text not null default '',
  resource_type text not null default 'pdf',
  price numeric(12,2),
  currency text not null default 'USD',
  file_path text,
  cover_path text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  seo_title_en text,
  seo_title_fa text,
  seo_description_en text,
  seo_description_fa text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  organization text,
  subject text,
  message text not null,
  source text not null default 'contact_form',
  status text not null default 'new' check (status in ('new','in_progress','qualified','closed','spam')),
  created_at timestamptz not null default now()
);
create index if not exists leads_created_idx on public.leads(created_at desc);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text not null unique,
  role text,
  language text not null default 'en',
  status text not null default 'subscribed' check (status in ('subscribed','unsubscribed')),
  created_at timestamptz not null default now()
);

-- Enable RLS on every exposed table.
alter table public.admin_allowlist enable row level security;
alter table public.articles enable row level security;
alter table public.products enable row level security;
alter table public.case_studies enable row level security;
alter table public.resources enable row level security;
alter table public.leads enable row level security;
alter table public.newsletter_subscribers enable row level security;

grant select on public.admin_allowlist to authenticated;
grant select on public.articles, public.products, public.case_studies, public.resources to anon, authenticated;
grant insert, update, delete on public.articles, public.products, public.case_studies, public.resources to authenticated;
grant insert on public.leads, public.newsletter_subscribers to anon, authenticated;
grant select, update, delete on public.leads, public.newsletter_subscribers to authenticated;

drop policy if exists "admin reads own allowlist row" on public.admin_allowlist;
create policy "admin reads own allowlist row" on public.admin_allowlist for select to authenticated
using (lower(email) = lower((select auth.jwt() ->> 'email')));

-- Articles: public sees only published content; allowlisted admin manages all content.
drop policy if exists "public reads published articles" on public.articles;
create policy "public reads published articles" on public.articles for select to anon, authenticated using (status = 'published');
drop policy if exists "admin reads all articles" on public.articles;
create policy "admin reads all articles" on public.articles for select to authenticated using (public.is_varia_admin());
drop policy if exists "admin inserts articles" on public.articles;
create policy "admin inserts articles" on public.articles for insert to authenticated with check (public.is_varia_admin());
drop policy if exists "admin updates articles" on public.articles;
create policy "admin updates articles" on public.articles for update to authenticated using (public.is_varia_admin()) with check (public.is_varia_admin());
drop policy if exists "admin deletes articles" on public.articles;
create policy "admin deletes articles" on public.articles for delete to authenticated using (public.is_varia_admin());

-- Reusable CMS policies for products, case studies and downloadable resources.
do $$
declare t text;
begin
  foreach t in array array['products','case_studies','resources'] loop
    execute format('drop policy if exists "public reads published %1$s" on public.%1$I', t);
    execute format('create policy "public reads published %1$s" on public.%1$I for select to anon, authenticated using (status = ''published'')', t);
    execute format('drop policy if exists "admin reads all %1$s" on public.%1$I', t);
    execute format('create policy "admin reads all %1$s" on public.%1$I for select to authenticated using (public.is_varia_admin())', t);
    execute format('drop policy if exists "admin inserts %1$s" on public.%1$I', t);
    execute format('create policy "admin inserts %1$s" on public.%1$I for insert to authenticated with check (public.is_varia_admin())', t);
    execute format('drop policy if exists "admin updates %1$s" on public.%1$I', t);
    execute format('create policy "admin updates %1$s" on public.%1$I for update to authenticated using (public.is_varia_admin()) with check (public.is_varia_admin())', t);
    execute format('drop policy if exists "admin deletes %1$s" on public.%1$I', t);
    execute format('create policy "admin deletes %1$s" on public.%1$I for delete to authenticated using (public.is_varia_admin())', t);
  end loop;
end $$;

drop policy if exists "public submits leads" on public.leads;
create policy "public submits leads" on public.leads for insert to anon, authenticated with check (length(trim(name)) > 0 and length(trim(email)) > 3 and length(trim(message)) > 0);
drop policy if exists "admin reads leads" on public.leads;
create policy "admin reads leads" on public.leads for select to authenticated using (public.is_varia_admin());
drop policy if exists "admin updates leads" on public.leads;
create policy "admin updates leads" on public.leads for update to authenticated using (public.is_varia_admin()) with check (public.is_varia_admin());
drop policy if exists "admin deletes leads" on public.leads;
create policy "admin deletes leads" on public.leads for delete to authenticated using (public.is_varia_admin());

drop policy if exists "public subscribes newsletter" on public.newsletter_subscribers;
create policy "public subscribes newsletter" on public.newsletter_subscribers for insert to anon, authenticated with check (length(trim(email)) > 3);
drop policy if exists "admin reads newsletter" on public.newsletter_subscribers;
create policy "admin reads newsletter" on public.newsletter_subscribers for select to authenticated using (public.is_varia_admin());
drop policy if exists "admin updates newsletter" on public.newsletter_subscribers;
create policy "admin updates newsletter" on public.newsletter_subscribers for update to authenticated using (public.is_varia_admin()) with check (public.is_varia_admin());
drop policy if exists "admin deletes newsletter" on public.newsletter_subscribers;
create policy "admin deletes newsletter" on public.newsletter_subscribers for delete to authenticated using (public.is_varia_admin());

-- Public image bucket; private download bucket. File paths are stored in the CMS rows.
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values
 ('varia-media','varia-media',true,10485760,array['image/jpeg','image/png','image/webp','image/avif']),
 ('varia-downloads','varia-downloads',false,52428800,array['application/pdf'])
on conflict (id) do update set public=excluded.public, file_size_limit=excluded.file_size_limit, allowed_mime_types=excluded.allowed_mime_types;

drop policy if exists "public reads Varia media" on storage.objects;
create policy "public reads Varia media" on storage.objects for select to anon, authenticated using (bucket_id = 'varia-media');
drop policy if exists "admin uploads Varia media" on storage.objects;
create policy "admin uploads Varia media" on storage.objects for insert to authenticated with check (bucket_id in ('varia-media','varia-downloads') and public.is_varia_admin());
drop policy if exists "admin updates Varia media" on storage.objects;
create policy "admin updates Varia media" on storage.objects for update to authenticated using (bucket_id in ('varia-media','varia-downloads') and public.is_varia_admin()) with check (bucket_id in ('varia-media','varia-downloads') and public.is_varia_admin());
drop policy if exists "admin deletes Varia media" on storage.objects;
create policy "admin deletes Varia media" on storage.objects for delete to authenticated using (bucket_id in ('varia-media','varia-downloads') and public.is_varia_admin());

drop policy if exists "admin reads Varia files" on storage.objects;
create policy "admin reads Varia files" on storage.objects for select to authenticated using (bucket_id in ('varia-media','varia-downloads') and public.is_varia_admin());
