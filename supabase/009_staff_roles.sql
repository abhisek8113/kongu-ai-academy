-- Kongu A2 Technologies — staff roles. Run once in Supabase → SQL Editor.
-- All staff keep role = 'admin'; staff_role narrows their permissions (null = Super Admin).
alter table public.profiles add column if not exists staff_role text
  check (staff_role in ('lab_admin','content_manager','instructor','support'));

-- Only a Super Admin (admin with no staff_role) may change role or staff_role.
create or replace function public.is_super_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin' and staff_role is null);
$$;

create or replace function public.protect_role() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (new.role is distinct from old.role or new.staff_role is distinct from old.staff_role) and not public.is_super_admin() then
    new.role := old.role; new.staff_role := old.staff_role;
  end if;
  return new;
end; $$;
