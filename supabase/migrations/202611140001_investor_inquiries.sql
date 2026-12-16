-- Run in your Supabase project's SQL Editor. Safe to rerun.
begin;
create table if not exists public.investor_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 120),
  email text not null check (char_length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  company text check (company is null or char_length(company) <= 200),
  country text not null check (char_length(trim(country)) between 2 and 100),
  category text not null check (category in ('Partner / Whitelist Investor', 'Equity Investor', 'Operations Investor')),
  interest text not null check (char_length(trim(interest)) between 10 and 5000),
  consent boolean not null check (consent = true)
);
alter table public.investor_inquiries enable row level security;
-- Visitors can submit but cannot read, edit, delete, or set generated fields.
revoke all on table public.investor_inquiries from public, anon, authenticated;
grant insert (full_name, email, company, country, category, interest, consent)
  on public.investor_inquiries to anon, authenticated;
drop policy if exists "Visitors can submit inquiries" on public.investor_inquiries;
create policy "Visitors can submit inquiries"
  on public.investor_inquiries for insert to anon, authenticated
  with check (consent = true);
commit;
