-- Kongu A2 Technologies — internships, typed enquiries, collaborations.
-- Run once in Supabase → SQL Editor, after 006_hardening.sql. Safe to re-run.

-- 1. Enquiries: add a type so one table serves every form.
alter table public.enquiries add column if not exists kind text not null default 'demo';
alter table public.enquiries drop constraint if exists enquiries_kind_check;
alter table public.enquiries add constraint enquiries_kind_check
  check (kind in ('demo','general','college','workshop','internship','corporate','service','partner'));

-- 2. Internship applications
create table if not exists public.internship_applications (
  id bigint generated always as identity primary key,
  app_code text not null unique,
  name text not null,
  email text not null,
  phone text not null,
  college text not null,
  department text,
  degree text,
  current_year text,
  domain text not null,
  mode text,
  duration text,
  resume_path text,
  notes text,
  status text not null default 'Applied'
    check (status in ('Applied','Under Review','Shortlisted','Accepted','Rejected')),
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists internship_applications_status_idx on public.internship_applications(status, created_at desc);
alter table public.internship_applications enable row level security;
drop policy if exists "anyone can apply" on public.internship_applications;
create policy "anyone can apply" on public.internship_applications for insert with check (status = 'Applied' and admin_note is null);
drop policy if exists "admin applications" on public.internship_applications;
create policy "admin applications" on public.internship_applications for all using (public.is_admin()) with check (public.is_admin());

-- Applicants can check their own status by application ID + email (no table read access needed).
create or replace function public.application_status(code text, mail text)
returns table (app_code text, domain text, status text, created_at timestamptz)
language sql security definer set search_path = public stable as $$
  select a.app_code, a.domain, a.status, a.created_at from public.internship_applications a
  where a.app_code = upper(trim(code)) and lower(a.email) = lower(trim(mail)) limit 1;
$$;
grant execute on function public.application_status(text, text) to anon, authenticated;

-- 3. Private resume storage: anyone may upload a PDF; only the admin may read.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('resumes', 'resumes', false, 2097152, array['application/pdf'])
on conflict (id) do update set public = false, file_size_limit = 2097152, allowed_mime_types = array['application/pdf'];
drop policy if exists "resume upload" on storage.objects;
create policy "resume upload" on storage.objects for insert to anon, authenticated with check (bucket_id = 'resumes');
drop policy if exists "resume admin read" on storage.objects;
create policy "resume admin read" on storage.objects for select using (bucket_id = 'resumes' and public.is_admin());

-- 4. College collaborations, managed from /admin/collaborations
create table if not exists public.collaborations (
  id bigint generated always as identity primary key,
  institution text not null,
  city text,
  title text not null,
  detail text,
  held_on date,
  photo_url text,
  video_url text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.collaborations enable row level security;
drop policy if exists "public reads published collaborations" on public.collaborations;
create policy "public reads published collaborations" on public.collaborations for select using (published or public.is_admin());
drop policy if exists "admin collaborations" on public.collaborations;
create policy "admin collaborations" on public.collaborations for all using (public.is_admin()) with check (public.is_admin());
