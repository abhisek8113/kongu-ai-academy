-- Kongu A2 Technologies — in-app (bell) alerts to admins for new enquiries and internship applications.
-- Run once in Supabase → SQL Editor. Issues already notify admins via 004_platform.sql.

create or replace function public.on_enquiry_created() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform public.notify_admins('New enquiry: ' || coalesce(new.name, 'Someone'),
    coalesce(new.institution, '') || coalesce(' · ' || new.interest, '') || coalesce(' · ' || new.phone, ''), '/admin/leads');
  return new;
end; $$;
drop trigger if exists enquiry_created_notify on public.enquiries;
create trigger enquiry_created_notify after insert on public.enquiries for each row execute function public.on_enquiry_created();

create or replace function public.on_internship_created() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform public.notify_admins('New internship application: ' || coalesce(new.name, 'Applicant'),
    coalesce(new.domain, '') || coalesce(' · ' || new.college, '') || ' · ' || new.app_code, '/admin/internships');
  return new;
end; $$;
drop trigger if exists internship_created_notify on public.internship_applications;
create trigger internship_created_notify after insert on public.internship_applications for each row execute function public.on_internship_created();
