-- Run this once in Supabase → SQL Editor.
create extension if not exists pgcrypto;

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  brand text not null default '',
  model text not null default '',
  year int,
  condition text not null default 'Used',
  hours int,
  location text not null default '',
  price_usd numeric,
  price_note text not null default '',
  description text not null default '',
  terms text not null default '',
  specs jsonb not null default '{}',
  images text[] not null default '{}',
  status text not null default 'available',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  ref text unique not null,
  type text not null default 'inquiry',
  product_id uuid references products(id) on delete set null,
  product_title text not null default '',
  name text not null,
  email text not null,
  phone text not null default '',
  company text not null default '',
  country text not null default '',
  port text not null default '',
  quantity int not null default 1,
  message text not null default '',
  status text not null default 'new',
  notes jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table if not exists settings (
  id int primary key default 1,
  data jsonb not null default '{}'
);

-- The app talks to the database only from the server with the service-role key,
-- so lock the tables for everyone else (anon / browser) by enabling RLS with no policies.
alter table products enable row level security;
alter table leads enable row level security;
alter table settings enable row level security;

-- Public bucket for machine photos uploaded from the admin panel.
insert into storage.buckets (id, name, public) values ('machines', 'machines', true)
on conflict (id) do nothing;
