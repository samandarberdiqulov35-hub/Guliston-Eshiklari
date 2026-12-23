-- GULISTON ESHIKLARI — Supabase PostgreSQL Schema
-- Prepared for persistent product catalog, stock tracking, orders, inquiries, and admin RBAC.

create extension if not exists "pgcrypto";

create table if not exists public.categories (
  id text primary key,
  slug text unique not null,
  name_uz text not null,
  name_ru text not null,
  sort_order integer not null default 0,
  cover_image_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  sku text unique not null,
  category_id text not null references public.categories(id),
  name_uz text not null,
  name_ru text not null,
  description_uz text,
  description_ru text,
  coating_uz text,
  coating_ru text,
  origin_uz text,
  origin_ru text,
  factory text,
  thickness_mm integer,
  weight_kg text,
  notes_uz text,
  notes_ru text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  source_pdf_pages integer[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  label_uz text not null,
  label_ru text not null,
  door_type text not null check (door_type in ('DG', 'DO')),
  color_uz text,
  color_ru text,
  price_uzs bigint check (price_uzs is null or price_uzs >= 0),
  image_url text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

-- Explicit inventory sizes (populated only when exact stock/size data is provided)
create table if not exists public.product_sizes_stock (
  id uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.product_variants(id) on delete cascade,
  width_cm integer not null,
  stock_qty integer not null check (stock_qty >= 0),
  updated_at timestamptz not null default now(),
  unique(variant_id, width_cm)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text unique not null,
  customer_name text not null,
  customer_phone text not null,
  delivery_address text not null,
  service_type text not null check (service_type in ('pickup', 'delivery', 'delivery_install')),
  comment text,
  status text not null default 'new' check (status in ('new', 'confirmed', 'measuring', 'delivering', 'completed', 'cancelled')),
  total_uzs bigint not null default 0,
  language text not null default 'uz',
  telegram_notified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  variant_label text not null,
  selected_size_cm integer,
  quantity integer not null check (quantity > 0),
  unit_price_uzs bigint not null default 0
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  message text,
  language text not null default 'uz',
  created_at timestamptz not null default now()
);

-- Row Level Security (RLS)
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_sizes_stock enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.inquiries enable row level security;

-- Public read access for active catalog
create policy "Public read categories" on public.categories for select using (true);
create policy "Public read active products" on public.products for select using (is_active = true);
create policy "Public read variants" on public.product_variants for select using (true);
create policy "Public read size stock" on public.product_sizes_stock for select using (true);

-- Public insert for orders and inquiries (reading restricted to authenticated admins)
create policy "Public submit orders" on public.orders for insert with check (true);
create policy "Public submit order items" on public.order_items for insert with check (true);
create policy "Public submit inquiries" on public.inquiries for insert with check (true);
