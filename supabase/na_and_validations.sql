-- Run after catalog_v5_rebuild.sql. Applies to the 33 PM catalog tables (cards, offers, mcc_rules, wb_*).
-- 1. No empty values: a trigger fills NULL with an NA code (text 'NA', number -1, date 1900-01-01, boolean false).
-- 2. Dropdown CHECKs also accept the NA code; 'NA' added to the text dropdown lists.
-- 3. Data Capture Spec V3 ranges: amounts >= 0, percent 0-100, MCC 4 digits, credit score 0-900, min <= max (NA code exempt).
-- 4. Old data shape: offer_id up to 100 chars, offers unique per (card_id, offer_id), mcc_rules.offer_id holds rule codes (no FK).
begin;

create temp table pm_tables on commit drop as
select c.oid::regclass as t from pg_class c
where c.relnamespace = 'public'::regnamespace and c.relkind = 'r' and (c.relname in ('cards', 'offers', 'mcc_rules') or c.relname like 'wb\_%')
  and c.relname not in ('wb_card_details', 'wb_mcc', 'wb_offers');   -- staging copies, not PM tables

-- 4. offers / mcc_rules
alter table mcc_rules drop constraint if exists mcc_rules_offer_id_fkey;
alter table offers drop constraint if exists offers_offer_id_key;
alter table offers alter column offer_id type varchar(100);
alter table mcc_rules alter column offer_id type varchar(100);
alter table offers drop constraint if exists offers_card_offer_key;
alter table offers add constraint offers_card_offer_key unique (card_id, offer_id);

-- NA code per column type (null = column is left alone: ids, audit timestamps, json)
create or replace function pm_na_code(typ text) returns jsonb language sql immutable as $$
  select case
    when typ in ('character varying', 'text', 'character') then to_jsonb('NA'::text)
    when typ in ('integer', 'numeric', 'bigint', 'smallint') then to_jsonb(-1)
    when typ = 'date' then to_jsonb('1900-01-01'::text)
    when typ = 'boolean' then to_jsonb(false)
  end $$;

-- 1. trigger: NULL -> NA code on every insert/update
create or replace function pm_fill_na() returns trigger language plpgsql as $$
declare r record; j jsonb := to_jsonb(new);
begin
  for r in select a.attname, format_type(a.atttypid, null) as typ from pg_attribute a
           where a.attrelid = tg_relid and a.attnum > 0 and not a.attisdropped
             and a.attname not in ('id', 'created_at', 'updated_at', 'imported_at') loop
    if coalesce(j -> r.attname, 'null'::jsonb) = 'null'::jsonb and pm_na_code(r.typ) is not null then
      j := j || jsonb_build_object(r.attname, pm_na_code(r.typ));
    end if;
  end loop;
  new := jsonb_populate_record(new, j);
  return new;
end $$;

do $$
declare x record; col text; typ text; code text; def text;
begin
  -- 2. dropdown CHECKs accept the NA code
  for x in select k.conrelid::regclass as t, k.conname, pg_get_constraintdef(k.oid) as d, k.conkey from pg_constraint k
           where k.conrelid in (select t from pm_tables) and k.contype = 'c' and pg_get_constraintdef(k.oid) like '%ANY (ARRAY%' and array_length(k.conkey, 1) = 1 loop
    select a.attname, format_type(a.atttypid, null) into col, typ from pg_attribute a where a.attrelid = x.t and a.attnum = x.conkey[1];
    code := pm_na_code(typ) #>> '{}';
    if code is null or x.d like '%' || quote_literal(code) || '%' then continue; end if;
    def := regexp_replace(x.d, '^CHECK \((.*)\)$', '\1');
    execute format('alter table %s drop constraint %I', x.t, x.conname);
    execute format('alter table %s add constraint %I check ((%s) or %I = %L)', x.t, x.conname, def, col, code);
  end loop;

  -- 3. spec ranges on number columns that have no dropdown list
  for x in select a.attrelid::regclass as t, a.attname as c from pg_attribute a
           where a.attrelid in (select t from pm_tables) and a.attnum > 0 and not a.attisdropped
             and format_type(a.atttypid, null) in ('integer', 'numeric')
             and not exists (select 1 from pg_constraint k where k.conrelid = a.attrelid and k.contype = 'c' and k.conkey = array[a.attnum]) loop
    def := case when x.c = 'mcc' then format('%I between 0 and 9999', x.c)
                when x.c = 'credit_score' then format('%I between 0 and 900', x.c)
                when x.c ~ '(_pct|percent)' then format('%I between 0 and 100', x.c)
                else format('%I >= 0', x.c) end;
    execute format('alter table %s add constraint %I check (%I is null or %I = -1 or %s)', x.t, left('rng_' || x.t || '_' || x.c, 63), x.c, x.c, def);
  end loop;
end $$;

-- 3b. min <= max pairs
alter table cards add constraint rng_cards_age check (age_min = -1 or age_max = -1 or age_min <= age_max);
alter table cards add constraint rng_cards_grace check (grace_period_min_days = -1 or grace_period_max_days = -1 or grace_period_min_days <= grace_period_max_days);
alter table offers add constraint rng_offers_txn check (min_transaction_amount = -1 or max_transaction_amount = -1 or min_transaction_amount <= max_transaction_amount);
alter table offers add constraint rng_offers_dates check (start_date = '1900-01-01' or end_date = '1900-01-01' or start_date <= end_date);
alter table wb_fuel add constraint rng_wb_fuel_txn check (min_fuel_txn_amount = -1 or max_fuel_txn_amount = -1 or min_fuel_txn_amount <= max_fuel_txn_amount);

-- 2b. 'NA' in the text dropdown lists the admin forms read
insert into catalog_lists (table_name, column_name, value, sort)
select distinct l.table_name, l.column_name, 'NA', 9999 from catalog_lists l
join information_schema.columns c on c.table_schema = 'public' and c.table_name = l.table_name and c.column_name = l.column_name
where c.data_type in ('character varying', 'text')
  and not exists (select 1 from catalog_lists x where x.table_name = l.table_name and x.column_name = l.column_name and x.value = 'NA');

-- 1b. attach the trigger and fill the rows already there
do $$
declare x record;
begin
  for x in select t from pm_tables loop
    execute format('drop trigger if exists pm_fill_na on %s', x.t);
    execute format('create trigger pm_fill_na before insert or update on %s for each row execute function pm_fill_na()', x.t);
    execute format('update %s set card_id = card_id', x.t);
  end loop;
end $$;

commit;
