create table merchants (
  id text primary key,
  name text not null,
  category text not null,
  barrio text not null,
  icon text default 'fa-utensils',
  rating numeric default 5.0,
  reviews integer default 1,
  bio text,
  services jsonb default '[]'::jsonb,
  reasons jsonb default '[48, 28, 14, 10]'::jsonb,
  created_at timestamp with time zone default now()
);

create table qr_locations (
  id text primary key,
  place text not null,
  barrio text not null
);

create table bookings (
  code text primary key,
  merchant text not null,
  service text not null,
  qty integer not null,
  total integer not null,
  user_name text not null,
  created_at timestamp with time zone default now()
);

create table audits (
  id bigint generated always as identity primary key,
  target text not null,
  barrio text not null,
  pqrs_type text not null,
  price integer not null,
  security integer not null,
  clean integer not null,
  structure integer not null,
  comment text,
  created_at timestamp with time zone default now()
);

alter table merchants enable row level security;
alter table qr_locations enable row level security;
alter table bookings enable row level security;
alter table audits enable row level security;

create policy "CRUD publico merchants" on public.merchants for all to anon, authenticated using (true) with check (true);
create policy "CRUD publico qr" on public.qr_locations for all to anon, authenticated using (true) with check (true);
create policy "CRUD publico bookings" on public.bookings for all to anon, authenticated using (true) with check (true);
create policy "CRUD publico audits" on public.audits for all to anon, authenticated using (true) with check (true);
