-- "Near you" merchant search. Copied nightly to GCP merchants.local_merchants by the backend
-- (SupabaseSyncService.syncLocalMerchants), which reads exactly these column names.
-- place_id is stable per shop; shops added by hand use 'manual-<uuid>'. Remove a shop with active = false.
-- Not a PM catalog table: empty field = NULL (no NA trigger).
begin;
create table if not exists public.local_merchants (
  place_id            text primary key,
  name                text not null,
  category            text,
  area                text,
  address             text,
  pincode             text,
  city                text,
  latitude            double precision not null check (latitude between -90 and 90),
  longitude           double precision not null check (longitude between -180 and 180),
  phone               text,
  website             text,
  rating              numeric(2,1) check (rating between 0 and 5),
  review_count        integer check (review_count >= 0),
  open_hours          jsonb,
  thumbnail_url       text,
  accepts_credit_card boolean,
  accepts_debit_card  boolean,
  accepts_upi         boolean,
  accepts_nfc         boolean,
  cash_only           boolean,
  active              boolean not null default true,
  updated_at          timestamptz not null default now()
);
create index if not exists local_merchants_city_area_idx on public.local_merchants (city, area);
alter table public.local_merchants enable row level security;
drop policy if exists local_merchants_admin_all on public.local_merchants;
create policy local_merchants_admin_all on public.local_merchants for all to authenticated using (is_admin()) with check (is_admin());
grant select on public.local_merchants to checkkar_sync_ro;   -- backend sync login (bypasses RLS, read-only)
commit;
