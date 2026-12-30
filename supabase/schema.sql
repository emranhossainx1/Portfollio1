-- Run this in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/leskwotglakcxpvqyuba/sql/new

-- 1. Profile Settings
create table if not exists public.profile_settings (
  id uuid primary key default gen_random_uuid(),
  full_name text not null default 'MD. EMRAN HOSSAIN',
  headline text not null default 'Securing Infrastructure & Hunting Vulnerabilities.',
  location text not null default 'Rajshahi, Bangladesh',
  email text not null default 'emranhossainx01@gmail.com',
  phone text not null default '+8801758242100',
  resume_url text default '/Emran_Hossain_Resume.pdf',
  updated_at timestamptz default now()
);

-- 2. Experiences
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  organization text not null,
  period text not null,
  employment_type text not null,
  highlights text[] not null default '{}',
  is_active boolean default false,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 3. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  tag text not null,
  description text not null,
  tech text[] not null default '{}',
  repo_url text,
  live_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 4. Certificates
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  image_url text not null,
  verify_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 5. Badges
create table if not exists public.badges (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  image_url text not null,
  verify_url text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- 6. Contact Messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  inquiry_type text not null,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table public.profile_settings enable row level security;
alter table public.experiences enable row level security;
alter table public.projects enable row level security;
alter table public.certificates enable row level security;
alter table public.badges enable row level security;
alter table public.contact_messages enable row level security;

-- Public Read Policies for Portfolio Content
create policy "Public read profile" on public.profile_settings for select using (true);
create policy "Public read experiences" on public.experiences for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read certificates" on public.certificates for select using (true);
create policy "Public read badges" on public.badges for select using (true);

-- Public Insert Policy for Contact Form
create policy "Public insert contact messages" on public.contact_messages for insert with check (true);

-- Authenticated Admin Full Access Policies
create policy "Admin all profile" on public.profile_settings for all to authenticated using (true) with check (true);
create policy "Admin all experiences" on public.experiences for all to authenticated using (true) with check (true);
create policy "Admin all projects" on public.projects for all to authenticated using (true) with check (true);
create policy "Admin all certificates" on public.certificates for all to authenticated using (true) with check (true);
create policy "Admin all badges" on public.badges for all to authenticated using (true) with check (true);
create policy "Admin all messages" on public.contact_messages for all to authenticated using (true) with check (true);
