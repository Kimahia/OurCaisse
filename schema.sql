create table products (
  owner uuid not null default auth.uid(),
  barcode text not null,
  name text not null,
  price numeric(10,2) not null check (price >= 0),
  primary key (owner, barcode)
);
create table sales (
  id bigint generated always as identity primary key,
  owner uuid not null default auth.uid(),
  items jsonb not null,
  total numeric(10,2) not null,
  created_at timestamptz not null default now()
);
alter table products enable row level security;
alter table sales enable row level security;
create policy own_products on products for all to authenticated
  using (owner = auth.uid()) with check (owner = auth.uid());
create policy own_sales on sales for all to authenticated
  using (owner = auth.uid()) with check (owner = auth.uid());
