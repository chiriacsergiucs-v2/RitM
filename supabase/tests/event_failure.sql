-- Event-write failure (WP-075; F-013 E1, BR-044, R-11, D-413; RISK-015 closed): T-043. Fault injection by a test-only
-- trigger that raises for one event type; it lives in this transaction and is rolled back with it, so it never reaches
-- a migration or a deployed database (QG-10). Synthetic account only (FX-01, FX-04).
begin;
\ir _helpers.psql
select plan(10);

select tap.new_account('7f000000-0000-4000-8000-0000000000e1', 'event-fault@example.test');
\set c '''7f000000-0000-4000-8000-0000000000e1'''

-- Counts relative to the rows already on the shared local stack.
create temp table base_gaps as select event_type, rows_without_event from public.measurement_event_gaps;
create function tap.gap(p_type text) returns bigint language sql as $$
  select g.rows_without_event - coalesce((select b.rows_without_event from base_gaps b where b.event_type = p_type), 0)
  from public.measurement_event_gaps g where g.event_type = p_type $$;

-- The fault: every food_entry_created event insert raises; other event types are written as usual.
create function tap.fail_food_event() returns trigger language plpgsql as $$
begin
  if new.event_type = 'food_entry_created' then raise exception 'injected event fault'; end if;
  return new;
end $$;
create trigger tap_fail_food_event before insert on public.measurement_events
  for each row execute function tap.fail_food_event();

create temp table saved as select tap.as_role('authenticated', :c, format(
  'select public.food_save_entry(%L::uuid, %L::jsonb)', '7f0f0000-0000-4000-8000-000000000001',
  jsonb_build_object('route', 'energy_only', 'foodName', 'Gustare', 'labelEnergyValue', '200', 'energyUnit', 'kcal',
    'basis', 'whole_portion', 'wholePortionConfirmed', true, 'journalDate', '2026-12-08',
    'entryZone', 'Europe/Bucharest'))) -> 'value' as r;

select is((select r #>> '{ok}' from saved), 'true', 'T-043 BR-044 the command succeeds although its event insert fails');
select is((select count(*) from public.food_entries where id = (select (r #>> '{value,id}')::uuid from saved)),
  1::bigint, 'T-043 the food entry is committed with the command');
select is((select result #>> '{ok}' from public.platform_operations
           where operation_id = '7f0f0000-0000-4000-8000-000000000001'), 'true',
  'T-043 the command keeps its receipt (C-PL-04)');
select is((select count(*) from public.measurement_events
           where event_type = 'food_entry_created' and entry_id = (select (r #>> '{value,id}')::uuid from saved)),
  0::bigint, 'T-043 R-11 no event row exists for the entry');
select is(tap.gap('food_entry_created'), 1::bigint, 'T-043 FM-09 measurement_event_gaps counts the missing event');
select is(tap.gap('workout_session_confirmed'), 0::bigint, 'T-043 the other event types count no new gap');

-- The retry with the same operation id returns the stored result and writes nothing again (C-PL-04).
select is(tap.as_role('authenticated', :c, format('select public.food_save_entry(%L::uuid, %L::jsonb)',
  '7f0f0000-0000-4000-8000-000000000001', jsonb_build_object('route', 'energy_only', 'foodName', 'Gustare',
    'labelEnergyValue', '200', 'energyUnit', 'kcal', 'basis', 'whole_portion', 'wholePortionConfirmed', true,
    'journalDate', '2026-12-08', 'entryZone', 'Europe/Bucharest'))) #>> '{value,value,id}',
  (select r #>> '{value,id}' from saved), 'T-043 a retry returns the same entry from the receipt');

-- Without the fault the event is written: the gap view sees the recovered path (D-413 subtransaction only on failure).
drop trigger tap_fail_food_event on public.measurement_events;
select is(tap.as_role('authenticated', :c, format('select public.food_save_entry(%L::uuid, %L::jsonb)',
  '7f0f0000-0000-4000-8000-000000000002', jsonb_build_object('route', 'energy_only', 'foodName', 'Gustare',
    'labelEnergyValue', '300', 'energyUnit', 'kcal', 'basis', 'whole_portion', 'wholePortionConfirmed', true,
    'journalDate', '2026-12-08', 'entryZone', 'Europe/Bucharest'))) #>> '{value,ok}', 'true',
  'T-043 a later save without the fault succeeds');
select is(tap.gap('food_entry_created'), 1::bigint, 'T-043 its event is written, so the gap count stays at one');

select is(tap.as_role('authenticated', :c, 'select count(*) from public.measurement_event_gaps') ->> 'sqlstate',
  '42501', 'T-043 the gap view is operator only: a signed-in account cannot read it');

select * from finish();
rollback;
