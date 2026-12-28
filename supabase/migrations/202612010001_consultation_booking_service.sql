alter table public.consultation_bookings
  add column if not exists service text not null default 'General Consultation';

grant insert (service) on public.consultation_bookings to anon, authenticated;