-- Workout export (WP-061; F-060): T-156, T-157, T-158, T-161 (C-TR-07 transfer_export_workouts; BR-037, D-418).
-- FX-02: a trainer with workouts shared; FX-07: other journal content that must never reach the file. Synthetic
-- accounts only.
begin;
\ir _helpers.psql
select plan(11);

select tap.new_account('5e000000-0000-4000-8000-000000000001', 'ec@example.test');
select tap.new_account('5e000000-0000-4000-8000-000000000002', 'et@example.test');
insert into public.strength_exercises (id, client_id, name, name_key) values
  ('5e0e0000-0000-4000-8000-000000000001', '5e000000-0000-4000-8000-000000000001', 'Ramat cu haltera', 'ramat cu haltera');
do $$
begin
  if to_regclass('public.consent_invitations') is not null then
    execute $i$ insert into public.consent_invitations (id, trainer_id, label, token_hash, code_hash, status,
        accepted_by, accepted_at)
      values ('5e1a0000-0000-4000-8000-000000000001', '5e000000-0000-4000-8000-000000000002', 'x',
        '\x03', '\x04', 'accepted', '5e000000-0000-4000-8000-000000000001', now()) $i$;
  end if;
end $$;
insert into public.consent_relationships (id, client_id, trainer_id, invitation_id) values
  ('5e2e0000-0000-4000-8000-000000000001', '5e000000-0000-4000-8000-000000000001',
   '5e000000-0000-4000-8000-000000000002', '5e1a0000-0000-4000-8000-000000000001');
insert into public.consent_grant_versions (relationship_id, client_id, trainer_id, category, version, state,
  changed_by, operation_id) values
  ('5e2e0000-0000-4000-8000-000000000001', '5e000000-0000-4000-8000-000000000001',
   '5e000000-0000-4000-8000-000000000002', 'workouts', 1, 'shared', '5e000000-0000-4000-8000-000000000001',
   gen_random_uuid());

create function tap.st(p_sub uuid, p_sql text) returns jsonb language sql as $$
  select tap.as_role('authenticated', p_sub, p_sql)->'value';
$$;

\set c '''5e000000-0000-4000-8000-000000000001'''
\set t '''5e000000-0000-4000-8000-000000000002'''

-- F-060 A1: no confirmed session -> no rows (the screen shows "No workouts to export") and no event.
select is(tap.st(:c, 'select public.transfer_export_workouts()'), '{"ok": true, "value": {"rows": []}}'::jsonb,
  'T-156 F-060 A1 an account with no confirmed session exports no rows');
select is((select count(*)::int from public.measurement_events where event_type = 'export_downloaded'
            and actor_id = :c), 0, 'T-156 an empty export records no event');

select is(tap.st(:c, format('select public.strength_finish_session(%L::uuid, %L::jsonb)',
  '5e0f0000-0000-4000-8000-000000000001', jsonb_build_object('id', '5e500000-0000-4000-8000-000000000001',
  'sessionDate', '2026-12-07', 'entryZone', 'Europe/Bucharest', 'sets', jsonb_build_array(
    jsonb_build_object('id', '5e5e0000-0000-4000-8000-000000000001', 'exerciseId',
      '5e0e0000-0000-4000-8000-000000000001', 'position', 1, 'loadValue', '30', 'loadUnit', 'kg', 'reps', 8),
    jsonb_build_object('id', '5e5e0000-0000-4000-8000-000000000002', 'exerciseId',
      '5e0e0000-0000-4000-8000-000000000001', 'position', 2, 'loadValue', '100.25', 'loadUnit', 'lb', 'reps', 10)))))
  #>>'{ok}', 'true', 'T-156 FX-04 a session with a kg and an lb set is confirmed');
-- FX-07: a reminder carrying a marker; notes, comments and food entries are other domains' tables and are never read
-- by the export function (its body names only sessions, sets and exercises: checked below).
select is(tap.st(:c, format('select public.strength_save_reminder(%L::uuid, %L::uuid, 0, %L)',
  '5e0f0000-0000-4000-8000-000000000002', '5e0e0000-0000-4000-8000-000000000001', tap.marker(2)))#>>'{ok}', 'true',
  'T-157 FX-07 a private cue exists for the exported exercise');

-- T-156 / AC-F060-01: one row per set with the BR-037 columns and the original load and unit.
select is(tap.st(:c, 'select public.transfer_export_workouts()')->'value'->'rows',
  '[{"load": "30", "reps": 8, "unit": "kg", "exercise": "Ramat cu haltera", "setOrder": 1,
     "sessionId": "5e500000-0000-4000-8000-000000000001", "workoutDate": "2026-12-07"},
    {"load": "100.25", "reps": 10, "unit": "lb", "exercise": "Ramat cu haltera", "setOrder": 2,
     "sessionId": "5e500000-0000-4000-8000-000000000001", "workoutDate": "2026-12-07"}]'::jsonb,
  'T-156 AC-F060-01 one row per set: session id, date, exercise, set order, original load, original unit, reps');
select is((select count(*)::int from public.measurement_events where event_type = 'export_downloaded'
            and actor_id = :c and attrs = '{"row_count": 2}'), 1,
  'T-156 F-013 one export_downloaded event with the row count only');

-- T-157 / AC-F060-02: no cue text and no other domain's table in the export.
select ok(position(tap.marker(2) in tap.st(:c, 'select public.transfer_export_workouts()')::text) = 0,
  'T-157 AC-F060-02 the export carries no reminder text');
select ok((select prosrc from pg_proc where proname = 'transfer_export_workouts') !~ '(food_|coaching_|reminder)',
  'T-157 the export reads no food, coaching or reminder table');

-- T-158 / AC-F060-03: a trainer with workouts shared gets only their own (empty) export; there is no client id
-- parameter to name another account.
select is(tap.st(:t, 'select public.transfer_export_workouts()'), '{"ok": true, "value": {"rows": []}}'::jsonb,
  'T-158 AC-F060-03 a trainer''s export request returns none of the client''s rows');
select is((select pronargs::int from pg_proc where proname = 'transfer_export_workouts'), 0,
  'T-158 the export takes no client id (RV2-025)');

-- T-161: an authenticated response, not a reusable link: the anonymous role cannot call it, and nothing is stored as a
-- file or link (the function returns rows; no storage is enabled, D-418).
select is(tap.as_role('anon', null, 'select public.transfer_export_workouts()')->>'sqlstate', '42501',
  'T-161 the export is refused without a signed-in session');

select * from finish();
rollback;
