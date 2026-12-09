-- Pilot measurement (WP-028): T-039, T-042, the append-only event log (D-337, D-413), record_event in a
-- subtransaction (C-ME-01), and the operator's freezePilot (C-ME-03) and readPilotEvents (C-ME-02). Synthetic only.
begin;
\ir _helpers.psql
select plan(35);

\set c   '''11111111-1111-4111-8111-111111111111'''
\set t   '''22222222-2222-4222-8222-222222222222'''
\set x   '''55555555-5555-4555-8555-555555555555'''
\set rel '''cccccccc-0000-4000-8000-000000000001'''

select tap.new_account('11111111-1111-4111-8111-111111111111', 'c@example.test');
select tap.new_account('22222222-2222-4222-8222-222222222222', 't@example.test');
select tap.new_account('55555555-5555-4555-8555-555555555555', 'x@example.test');

-- Account lifecycle events through the measurement trigger (D-430).
select is((select count(*) from public.measurement_events where event_type = 'account_created'
            and actor_id in (:c, :t, :x)), 3::bigint, 'T-039 sign-up records account_created with the account id only');

-- T-039: the event schema holds ids, type, time and whitelisted attributes only (AC-F013-02, BR-044).
select columns_are('public', 'measurement_events', array['id', 'event_type', 'occurred_at', 'actor_id', 'client_id',
  'trainer_id', 'relationship_id', 'invitation_id', 'session_id', 'note_id', 'comment_id', 'entry_id', 'batch_id',
  'grant_version_id', 'attrs'], 'T-039 measurement_events has no content column');
select is_empty(
  $$ select table_name || '.' || column_name || ' ' || data_type from information_schema.columns
     where table_schema = 'public' and table_name = 'measurement_events' and column_name like '%\_id'
       and data_type not in ('uuid', 'bigint') $$,
  'T-039 every reference column is an id');
select is_empty(
  $$ select conname from pg_constraint where contype = 'f'
       and (conrelid = 'public.measurement_events'::regclass or confrelid = 'public.measurement_events'::regclass) $$,
  'T-039 D-413 events have no foreign keys');
select throws_ok($$ insert into public.measurement_events (event_type, attrs) values ('note_published',
  '{"note_text": "x"}') $$, '23514', null, 'T-039 a note text attribute is refused');
select throws_ok($$ insert into public.measurement_events (event_type, attrs) values ('comment_saved',
  '{"comment": "x"}') $$, '23514', null, 'T-039 a comment attribute is refused');
select throws_ok($$ insert into public.measurement_events (event_type, attrs) values ('workout_session_confirmed',
  '{"load_value": "30", "reps": 8}') $$, '23514', null, 'T-039 load and repetition attributes are refused');
select throws_ok($$ insert into public.measurement_events (event_type, attrs) values ('food_entry_created',
  '{"energy_value": "90"}') $$, '23514', null, 'T-039 an energy attribute is refused');
select throws_ok($$ insert into public.measurement_events (event_type, attrs) values ('food_entry_created', '[]') $$,
  '23514', null, 'T-039 attributes must be an object');
select throws_ok($$ insert into public.measurement_events (event_type) values ('note_text_saved') $$, '23514', null,
  'T-039 an event type outside the V1 list is refused');
select lives_ok($$ insert into public.measurement_events (event_type, attrs) values ('import_batch_confirmed',
  '{"route": "csv", "elapsed_ms": 1200, "category": "workouts", "state": "shared", "sharing_state": "shared",
    "row_count": 3, "imported_count": 2, "duplicate_count": 1, "unresolved_count": 0}') $$,
  'T-039 every whitelisted attribute is accepted');

-- C-ME-01: a refused event never fails the caller and leaves no row; the warning names the type only (T-181).
-- As in a command, the content arrives as a variable, never as statement text.
create function tap.record_with_content(p_content text) returns void language plpgsql as $$
begin
  perform private.record_event('note_published', '{}'::jsonb, jsonb_build_object('note_text', p_content));
end $$;
select lives_ok($$ select tap.record_with_content(tap.marker(2)) $$,
  'T-039 C-ME-01 recording an event with a content attribute does not raise');
select is((select count(*) from public.measurement_events where event_type = 'note_published'), 0::bigint,
  'T-039 C-ME-01 the event with a content attribute was not stored');
-- The type is a constant of the calling command, never client input (C-ME-01 is not callable by clients), and the
-- warning names it; so no marker here.
select lives_ok($$ select private.record_event('not_a_v1_type', '{}'::jsonb) $$,
  'T-039 C-ME-01 recording an unknown event type does not raise');
select lives_ok($$ select private.record_event('note_displayed', '{"note_id": "dddddddd-0000-4000-8000-000000000001"}');
                   select private.record_event('note_displayed', '{"note_id": "dddddddd-0000-4000-8000-000000000001"}') $$,
  'C-ME-01 a second note_displayed for one note does not raise');
select is((select count(*) from public.measurement_events where event_type = 'note_displayed'), 1::bigint,
  'C-ME-01 note_displayed is recorded once per note [B:706]');

-- Append-only (D-337) and no client access (ADR-016: the operator reads).
select throws_ok($$ update public.measurement_events set attrs = '{}' $$, 'P0001', null,
  'T-039 D-337 an event cannot be updated');
select throws_ok($$ delete from public.measurement_events $$, 'P0001', null, 'T-039 D-337 an event cannot be deleted');
select is(tap.as_role('authenticated', :t, 'select to_jsonb(count(*)) from public.measurement_events')->>'sqlstate',
  '42501', 'T-039 a signed-in account cannot read events');
select is(tap.as_role('authenticated', :t, $$ select private.record_event('grant_changed', '{}'::jsonb) $$)->>'sqlstate',
  '42501', 'T-039 a signed-in account cannot write events');

-- T-042: a rolled-back command writes no event (BR-044). The command runs in a block that then fails, as a
-- command whose transaction aborts after recording its event would.
-- The accepted invitation the relationship names (foreign key added by consent_invitations, WP-050).
insert into public.consent_invitations (id, trainer_id, label, token_hash, code_hash, status, accepted_at)
  values ('aaaaaaaa-0000-4000-8000-000000000001', :t, 'c', extensions.digest('fx-token-1', 'sha256'),
    extensions.digest('fx-code-1', 'sha256'), 'accepted', now());
insert into public.consent_relationships (id, client_id, trainer_id, invitation_id)
  values (:rel, :c, :t, 'aaaaaaaa-0000-4000-8000-000000000001');
insert into public.consent_grant_versions (relationship_id, client_id, trainer_id, category, version, state,
  changed_by, operation_id) values (:rel, :c, :t, 'workouts', 1, 'shared', :c, gen_random_uuid());
create function tap.rolled_back_change() returns bigint language plpgsql as $$
declare inside bigint;
begin
  begin
    perform tap.as_role('authenticated', '11111111-1111-4111-8111-111111111111',
      $q$ select public.consent_change_grant('bbbbbbbb-0000-4000-8000-000000000042',
            'cccccccc-0000-4000-8000-000000000001', 'workouts', 'not_shared', 1) $q$);
    select count(*) into inside from public.measurement_events where event_type = 'grant_changed';
    raise exception 'tap: abort the command';
  exception when raise_exception then
    return inside;
  end;
end $$;
select is(tap.rolled_back_change(), 1::bigint, 'T-042 inside the command the grant_changed event was written');
select is((select count(*) from public.measurement_events where event_type = 'grant_changed'), 0::bigint,
  'T-042 after the rollback no grant_changed event exists');
select is((select count(*) from public.consent_grant_versions where version = 2), 0::bigint,
  'T-042 and no grant version exists');
select is((select count(*) from public.platform_operations), 0::bigint, 'T-042 and no operation receipt exists');

-- C-ME-03 freezePilot (OPEN-321: values come from the operator, none is defaulted).
select is(private.measurement_freeze_pilot('2026-12-01', tap.marker(4), '[]', '[]') #>> '{error,field}', 'pilotZone',
  'C-ME-03 an unknown zone is refused');
select is(private.measurement_freeze_pilot('2026-12-01', 'Europe/Bucharest',
  jsonb_build_array(jsonb_build_object('accountId', gen_random_uuid(), 'role', 'client')), '[]') #>> '{error,field}',
  'roster', 'C-ME-03 a roster member without an account is refused');
select is((select count(*) from public.measurement_pilot_settings), 0::bigint, 'C-ME-03 a refused freeze stores nothing');
select is(private.measurement_freeze_pilot('2026-12-01', 'Europe/Bucharest',
  jsonb_build_array(jsonb_build_object('accountId', :c, 'role', 'client'),
                    jsonb_build_object('accountId', :t, 'role', 'trainer'),
                    jsonb_build_object('accountId', :x, 'role', 'client')),
  jsonb_build_array(jsonb_build_object('trainerId', :t, 'clientId', :c),
                    jsonb_build_object('trainerId', :t, 'clientId', :x))) #>> '{value,rosterCount}', '3',
  'C-ME-03 the operator freezes the frame');
select is(private.measurement_freeze_pilot('2026-12-02', 'Europe/Bucharest', '[]', '[]') #>> '{error,kind}', 'frozen',
  'C-ME-03 a second freeze is refused');
select throws_ok($$ insert into public.measurement_pilot_roster (account_id, role)
  values ('22222222-2222-4222-8222-222222222222', 'client') $$, 'P0001', null,
  'C-ME-03 [B:722] the frozen roster refuses an insert');
select throws_ok($$ update public.measurement_pilot_settings set pilot_zone = 'UTC' $$, 'P0001', null,
  'C-ME-03 [B:722] the frozen settings refuse a change');
select lives_ok($$ delete from auth.users where id = '55555555-5555-4555-8555-555555555555' $$,
  'C-ME-03 D-434 a deleted account leaves the frozen frame');
select is((select count(*) from public.measurement_pilot_roster) + (select count(*) from public.measurement_pilot_pairings)
          + (select count(*) from public.measurement_events where actor_id = :x),
  5::bigint, 'C-ME-03 D-434 two roster rows and one pairing remain; the account''s two events are kept');

-- C-ME-02 readPilotEvents: operator only.
select is((select count(*) from private.measurement_read_pilot_events()),
  (select count(*) from public.measurement_events), 'C-ME-02 the operator reads every event');
select ok(tap.as_role('authenticated', :t, 'select to_jsonb(count(*)) from private.measurement_read_pilot_events()')
            ->>'sqlstate' = '42501'
          and tap.as_role('service_role', null,
                'select to_jsonb(count(*)) from private.measurement_read_pilot_events()') ? 'value',
  'C-ME-02 the service role reads events and a signed-in account cannot');

select * from finish();
rollback;
