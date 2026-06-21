-- GA Avionics Directory — Supabase schema
-- Run via: psql $DATABASE_URL -f scripts/schema.sql
-- Or paste into Supabase SQL editor

create table if not exists shops (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique not null,
  name            text not null,
  street          text,
  city            text not null,
  state           text not null,
  postal_code     text,
  latitude        double precision,
  longitude       double precision,
  phone           text,
  email           text,
  website         text,
  contact_form_url text,
  booking_url     text,
  nearest_airport text,
  rating          numeric,
  reviews_count   int,
  fit_confidence  int,
  garmin_tier_verified text default 'unknown',
  site_dead       boolean default false,
  claimed         boolean default false,
  featured        boolean default false,
  created_at      timestamptz default now()
);

create table if not exists shop_brands (
  shop_id  uuid references shops(id) on delete cascade,
  brand    text not null,
  verified boolean default false,
  primary key (shop_id, brand)
);

create table if not exists shop_capabilities (
  shop_id    uuid references shops(id) on delete cascade,
  capability text not null,
  primary key (shop_id, capability)
);

create table if not exists shop_aircraft_types (
  shop_id      uuid references shops(id) on delete cascade,
  aircraft_type text not null,
  primary key (shop_id, aircraft_type)
);

create table if not exists shop_images (
  id       uuid primary key default gen_random_uuid(),
  shop_id  uuid references shops(id) on delete cascade,
  url      text not null,
  rank     int
);

create table if not exists leads (
  id        uuid primary key default gen_random_uuid(),
  shop_id   uuid references shops(id),
  name      text,
  email     text,
  phone     text,
  aircraft  text,
  project   text,
  message   text,
  created_at timestamptz default now()
);

-- Filtering indexes
create index if not exists idx_shops_state_city    on shops (state, city);
create index if not exists idx_shop_brands_brand   on shop_brands (brand, verified);
create index if not exists idx_shop_caps           on shop_capabilities (capability);
create index if not exists idx_shop_aircraft       on shop_aircraft_types (aircraft_type);
create index if not exists idx_shops_featured      on shops (featured) where featured = true;
create index if not exists idx_shops_slug          on shops (slug);
