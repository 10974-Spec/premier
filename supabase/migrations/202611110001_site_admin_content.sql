create extension if not exists pgcrypto;

create table if not exists public.site_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.site_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to anon, authenticated;

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null,
  body text not null,
  category text not null default 'Leadership',
  author text not null default 'GLC Team',
  cover_url text,
  published boolean not null default false,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.books (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  author text not null,
  price numeric(12, 2) not null default 0 check (price >= 0),
  description text not null default '',
  formats text[] not null default '{}',
  cover_url text,
  file_path text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.consultation_bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null default '',
  organization text not null default '',
  preferred_date date not null,
  preferred_time text not null,
  message text not null default '',
  status text not null default 'new' check (status in ('new', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

alter table public.site_admins enable row level security;
alter table public.blog_posts enable row level security;
alter table public.books enable row level security;
alter table public.consultation_bookings enable row level security;

create policy "Admins can read their own admin record"
  on public.site_admins for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Published blog posts are public"
  on public.blog_posts for select to anon, authenticated
  using (published or (select public.is_site_admin()));
create policy "Admins can insert blog posts"
  on public.blog_posts for insert to authenticated
  with check ((select public.is_site_admin()));
create policy "Admins can update blog posts"
  on public.blog_posts for update to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));
create policy "Admins can delete blog posts"
  on public.blog_posts for delete to authenticated
  using ((select public.is_site_admin()));

create policy "Published books are public"
  on public.books for select to anon, authenticated
  using (published or (select public.is_site_admin()));
create policy "Admins can insert books"
  on public.books for insert to authenticated
  with check ((select public.is_site_admin()));
create policy "Admins can update books"
  on public.books for update to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));
create policy "Admins can delete books"
  on public.books for delete to authenticated
  using ((select public.is_site_admin()));

create policy "Visitors can submit consultation requests"
  on public.consultation_bookings for insert to anon, authenticated
  with check (status = 'new');
create policy "Admins can read consultation requests"
  on public.consultation_bookings for select to authenticated
  using ((select public.is_site_admin()));
create policy "Admins can update consultation requests"
  on public.consultation_bookings for update to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));
create policy "Admins can delete consultation requests"
  on public.consultation_bookings for delete to authenticated
  using ((select public.is_site_admin()));

grant select on public.blog_posts, public.books to anon, authenticated;
grant insert, update, delete on public.blog_posts, public.books to authenticated;
grant insert (name, email, phone, organization, preferred_date, preferred_time, message)
  on public.consultation_bookings to anon, authenticated;
grant select, update, delete on public.consultation_bookings to authenticated;
grant select on public.site_admins to authenticated;

insert into public.blog_posts (title, slug, excerpt, body, category, author, published, published_at)
values
  ('The Future of Leadership in Africa''s Growing Economies', 'leadership-in-africa', 'Exploring how emerging markets demand a new breed of adaptive, culturally intelligent leaders who can navigate complexity.', 'Exploring how emerging markets demand a new breed of adaptive, culturally intelligent leaders who can navigate complexity.', 'Leadership', 'Churchill Okore', true, '2026-03-15T00:00:00Z'),
  ('5 Strategies for Successful Organizational Transformation', 'organizational-transformation', 'Key frameworks and actionable steps to guide your organization through meaningful, lasting change.', 'Key frameworks and actionable steps to guide your organization through meaningful, lasting change.', 'Strategy', 'GLC Team', true, '2026-03-08T00:00:00Z'),
  ('Building Resilient Teams in Times of Uncertainty', 'resilient-teams', 'How to foster psychological safety, adaptability, and high performance when the external environment is unpredictable.', 'How to foster psychological safety, adaptability, and high performance when the external environment is unpredictable.', 'Business Growth', 'Churchill Okore', true, '2026-02-28T00:00:00Z'),
  ('The Role of Culture in Driving Business Performance', 'culture-performance', 'Why corporate culture is not a soft metric — and how to measure and transform it for competitive advantage.', 'Why corporate culture is not a soft metric — and how to measure and transform it for competitive advantage.', 'Organizational Change', 'GLC Team', true, '2026-02-20T00:00:00Z'),
  ('Executive Coaching: ROI Beyond the Numbers', 'executive-coaching-roi', 'A deep dive into the tangible and intangible returns organizations experience through executive coaching programs.', 'A deep dive into the tangible and intangible returns organizations experience through executive coaching programs.', 'Leadership', 'Churchill Okore', true, '2026-02-10T00:00:00Z'),
  ('Navigating Change Management in Government Institutions', 'government-change-management', 'Unique challenges and proven approaches for driving transformation in the public sector.', 'Unique challenges and proven approaches for driving transformation in the public sector.', 'Strategy', 'GLC Team', true, '2026-01-30T00:00:00Z')
on conflict (slug) do nothing;

insert into public.books (title, author, price, description, formats, published)
values ('The Leadership Edge', 'Churchill Okore', 1500, 'A practical guide to leading high-performing teams in modern organizations. Drawing from two decades of executive coaching, this book equips leaders with frameworks for clarity, influence, and lasting impact.', array['Paperback', 'eBook'], true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('site-media', 'site-media', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']),
  ('book-files', 'book-files', false, 52428800, array['application/pdf'])
on conflict (id) do nothing;

create policy "Public can view site media"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'site-media');
create policy "Admins can upload site media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'site-media' and (select public.is_site_admin()));
create policy "Admins can update site media"
  on storage.objects for update to authenticated
  using (bucket_id = 'site-media' and (select public.is_site_admin()))
  with check (bucket_id = 'site-media' and (select public.is_site_admin()));
create policy "Admins can delete site media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'site-media' and (select public.is_site_admin()));

create policy "Admins can view book files"
  on storage.objects for select to authenticated
  using (bucket_id = 'book-files' and (select public.is_site_admin()));
create policy "Admins can upload book files"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'book-files' and (select public.is_site_admin()));
create policy "Admins can update book files"
  on storage.objects for update to authenticated
  using (bucket_id = 'book-files' and (select public.is_site_admin()))
  with check (bucket_id = 'book-files' and (select public.is_site_admin()));
create policy "Admins can delete book files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'book-files' and (select public.is_site_admin()));