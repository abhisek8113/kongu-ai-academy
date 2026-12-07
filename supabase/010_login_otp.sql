-- Kongu A2 Technologies — email one-time code (OTP) at student login. Run once in Supabase → SQL Editor.
-- Codes are stored only as SHA-256 hashes, expire in 10 minutes, are single-use and allow 5 attempts.
create extension if not exists pgcrypto;

create table if not exists public.login_otps (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code_hash text not null,
  expires_at timestamptz not null,
  attempts int not null default 0,
  sent_at timestamptz not null default now()
);
alter table public.login_otps enable row level security;  -- no policies: only the functions below touch it

-- Issue a code (server only: service role). Returns the plain code once so the server can email it.
create or replace function public.issue_login_otp(uid uuid) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare c text := lpad((floor(random() * 1000000))::int::text, 6, '0'); last timestamptz;
begin
  select sent_at into last from login_otps where user_id = uid;
  if last is not null and last > now() - interval '45 seconds' then return null; end if;
  insert into login_otps(user_id, code_hash, expires_at, attempts, sent_at)
  values (uid, encode(digest(c, 'sha256'), 'hex'), now() + interval '10 minutes', 0, now())
  on conflict (user_id) do update set code_hash = excluded.code_hash, expires_at = excluded.expires_at, attempts = 0, sent_at = now();
  return c;
end; $$;
revoke all on function public.issue_login_otp(uuid) from public, anon, authenticated;
grant execute on function public.issue_login_otp(uuid) to service_role;

create or replace function public.login_otp_pending() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from login_otps where user_id = auth.uid());
$$;
grant execute on function public.login_otp_pending() to authenticated;

-- Returns 'ok', 'wrong', 'expired' or 'locked'.
create or replace function public.verify_login_otp(code text) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare r login_otps;
begin
  select * into r from login_otps where user_id = auth.uid() for update;
  if not found then return 'ok'; end if;
  if r.attempts >= 5 then return 'locked'; end if;
  if r.expires_at < now() then return 'expired'; end if;
  if r.code_hash = encode(digest(coalesce(code, ''), 'sha256'), 'hex') then
    delete from login_otps where user_id = auth.uid();
    return 'ok';
  end if;
  update login_otps set attempts = attempts + 1 where user_id = auth.uid();
  return case when r.attempts + 1 >= 5 then 'locked' else 'wrong' end;
end; $$;
grant execute on function public.verify_login_otp(text) to authenticated;
