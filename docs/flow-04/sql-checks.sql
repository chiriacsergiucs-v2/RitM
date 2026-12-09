-- FLOW 04 data-model checks (written in FLOW 09, 2026-12-09; corrections-A).
--
-- What it proves: the corrected DDL of docs/flow-04/data-model.md behaves as documented for the FLOW 09 findings
-- RV2-002 (account deletion), RV2-003 (null base revision), RV2-004 (freeze vs deletion), RV2-006 (private EXECUTE),
-- RV2-007 (identity references no other domain), RV2-009 (validation as values), RV2-010 (already confirmed finish),
-- RV2-015 (receipts deleted with the account), RV2-024 (exercise names), RV2-032 (same-state grant change).
-- RV2-008 (revoke vs publish) needs two connections: see the block "Two-connection check" at the end.
--
-- How to run (a throwaway local PostgreSQL 16, not Supabase):
--   1. prelude (Supabase stand-ins): roles anon, authenticated, service_role; auth.users(id, email); auth.uid() reading
--      the setting request.jwt.claim.sub; schema extensions with pgcrypto. The statements are the first block below,
--      commented out; run them once on an empty database.
--   2. python3 extract.py docs/flow-04/data-model.md > dm.sql  (all ```sql blocks; step-only "...;" signatures dropped)
--   3. psql -v ON_ERROR_STOP=1 -f dm.sql
--   4. psql -v ON_ERROR_STOP=1 -f docs/flow-04/sql-checks.sql   → exit 0 and "ALL CHECKS PASSED" on success.
-- Every check raises an exception on failure, so ON_ERROR_STOP turns any failure into a non-zero exit.
--
-- Prelude (run once before step 2):
-- create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
-- create schema auth; create table auth.users (id uuid primary key, email text not null);
-- create function auth.uid() returns uuid language sql stable as
--   $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
-- grant usage on schema auth to anon, authenticated; grant execute on function auth.uid() to anon, authenticated;
-- create schema extensions; create extension pgcrypto schema extensions;
-- grant usage on schema extensions to anon, authenticated; grant usage on schema public to anon, authenticated;

\set ON_ERROR_STOP 1
\set c   '11111111-1111-1111-1111-111111111111'
\set t   '22222222-2222-2222-2222-222222222222'
\set t2  '33333333-3333-3333-3333-333333333333'
\set p   '44444444-4444-4444-4444-444444444444'
\set rel 'cccccccc-0000-0000-0000-000000000001'
\set inv 'aaaaaaaa-0000-0000-0000-000000000001'
\set ex  'eeeeeeee-0000-0000-0000-000000000001'
\set ex2 'eeeeeeee-0000-0000-0000-000000000002'
\set ses 'dddddddd-0000-0000-0000-000000000001'

-- Assertion helper (session-local, owned by the checking role): raises on a failed check.
create function pg_temp.check(p_ok boolean, p_msg text) returns text language plpgsql as $$
begin
  if p_ok is distinct from true then raise exception 'FAIL: %', p_msg; end if;
  return 'pass: ' || p_msg;
end $$;

-- Emulate the feature-group grant statements (§4.8): every exposed public function that has a body in the document.
do $$ declare f record; begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' loop
    execute format('grant execute on function %s to authenticated', f.sig);
  end loop; end $$;

-- C1 (RV2-006): no private function except can_read is executable by anon or authenticated.
do $$ declare bad text; begin
  select string_agg(p.proname, ', ') into bad from pg_proc p join pg_namespace n on n.oid = p.pronamespace
   where n.nspname = 'private' and p.proname <> 'can_read'
     and (has_function_privilege('authenticated', p.oid, 'execute') or has_function_privilege('anon', p.oid, 'execute'));
  if bad is not null then raise exception 'C1 FAIL: private functions executable by API roles: %', bad; end if;
  if not has_function_privilege('authenticated', 'private.can_read(uuid, uuid, text, date)', 'execute') then
    raise exception 'C1 FAIL: can_read not executable by authenticated'; end if;
  raise notice 'C1 pass: only private.can_read is executable by API roles';
end $$;

-- Sign-up of four accounts: client c, trainer t, unrelated trainer t2, client p with a pending invitation only.
insert into auth.users values (:'c', 'c@x'), (:'t', 't@x'), (:'t2', 't2@x'), (:'p', 'p@x');
do $$ begin
  if (select count(*) from public.identity_profiles) <> 4 then raise exception 'C2 FAIL: profiles'; end if;
  if (select count(*) from public.measurement_events where event_type = 'account_created') <> 4 then
    raise exception 'C2 FAIL: account_created events'; end if;
  raise notice 'C2 pass: sign-up creates profiles and account_created events through the measurement trigger';
end $$;

-- Accepted relationship c–t (the accept command is step-only in the document, so the rows are inserted directly),
-- workouts shared, nutrition not shared; a pending invitation from t2 to p.
insert into public.consent_invitations (id, trainer_id, label, token_hash, code_hash, status, accepted_by, accepted_at)
values (:'inv', :'t', 'C', '\x01', '\x02', 'accepted', :'c', now());
insert into public.consent_relationships (id, client_id, trainer_id, invitation_id) values (:'rel', :'c', :'t', :'inv');
update public.consent_invitations set relationship_id = :'rel' where id = :'inv';
insert into public.consent_grant_versions (relationship_id, client_id, trainer_id, category, version, state, changed_by, operation_id)
values (:'rel', :'c', :'t', 'workouts', 1, 'shared', :'c', gen_random_uuid()),
       (:'rel', :'c', :'t', 'nutrition', 1, 'not_shared', :'c', gen_random_uuid());
insert into public.consent_invitations (trainer_id, label, token_hash, code_hash) values (:'t2', 'P', '\x03', '\x04');
insert into public.strength_exercises (id, client_id, name, name_key)
values (:'ex', :'c', 'Barbell row', 'barbell row'), (:'ex2', :'c', 'Unused', 'unused');

-- C3 (RV2-003, RV2-032, TV-037, TV-038): grant changes as the client.
set role authenticated;
select set_config('request.jwt.claim.sub', :'c', false) \g /dev/null
select public.consent_change_grant('bbbbbbbb-0000-0000-0000-000000000001', :'rel', 'workouts', 'not_shared', null)->'error'->>'kind' as null_base \gset
select public.consent_change_grant('bbbbbbbb-0000-0000-0000-000000000002', :'rel', 'nutrition', 'not_shared', 1)->>'ok' as same_state \gset
select public.consent_change_grant('bbbbbbbb-0000-0000-0000-000000000003', :'rel', 'workouts', 'not_shared', 7)->'error'->>'kind' as stale \gset
reset role;
select pg_temp.check(:'null_base' = 'invalid', 'C3 null base version -> invalid (RV2-003, TV-037)'),
       pg_temp.check(:'same_state' = 'true', 'C3 same-state change -> ok (RV2-032, TV-038)'),
       pg_temp.check(:'stale' = 'stale_revision', 'C3 stale base -> stale_revision'),
       pg_temp.check((select count(*) from public.consent_grant_versions) = 2, 'C3 no grant version written'),
       pg_temp.check(not exists (select 1 from public.measurement_events where event_type = 'grant_changed'),
                     'C3 no grant_changed event');

-- C4 (RV2-009): invalid inputs are values, not exceptions.
set role authenticated;
select set_config('request.jwt.claim.sub', :'c', false) \g /dev/null
select public.food_save_entry('bbbbbbbb-0000-0000-0000-000000000010', '{"route":"bogus","labelEnergyValue":"60","energyUnit":"kcal","basis":"per_100_g","portionQuantity":"150","journalDate":"2026-12-01","entryZone":"Europe/Bucharest"}')->'error'->>'field' as bad_route \gset
select public.food_save_entry('bbbbbbbb-0000-0000-0000-000000000011', '{"route":"manual","labelEnergyValue":"60","energyUnit":"kcal","basis":"per_100_g","portionQuantity":"150","proteinPerBasis":"-1","journalDate":"2026-12-01","entryZone":"Europe/Bucharest"}')->'error'->>'field' as bad_macro \gset
select public.food_save_entry('bbbbbbbb-0000-0000-0000-000000000012', '{"route":"manual","labelEnergyValue":"60","energyUnit":"kcal","basis":"per_100_g","preparationState":"as_sold","portionQuantity":"150","journalDate":"2026-12-01","entryZone":"Europe/Bucharest"}')->'value'->>'energy_value' as energy \gset
-- a finished session with one set of :ex
select public.strength_finish_session('bbbbbbbb-0000-0000-0000-000000000020', '{"id":"dddddddd-0000-0000-0000-000000000001","sessionDate":"2026-12-07","entryZone":"Europe/Bucharest","sets":[{"id":"dddddddd-0000-0000-0000-0000000000a1","exerciseId":"eeeeeeee-0000-0000-0000-000000000001","position":1,"loadValue":"30","loadUnit":"kg","reps":8}]}')->>'ok' as finished \gset
reset role;
select pg_temp.check(:'bad_route' = 'route', 'C4 unknown route -> invalid(route), no exception (RV2-009)'),
       pg_temp.check(:'bad_macro' = 'macros', 'C4 negative macro -> invalid(macros), no exception (RV2-009)'),
       pg_temp.check(:'energy'::numeric = 90, 'C4 TV-001 60 kcal/100 g x 150 g = 90'),
       pg_temp.check(:'finished' = 'true', 'C4 session finished');

-- C5 (RV2-010): a retry with another operation id answers already_confirmed; the same id after its receipt was purged
-- answers ok with the session.
set role authenticated;
select set_config('request.jwt.claim.sub', :'c', false) \g /dev/null
select public.strength_finish_session('bbbbbbbb-0000-0000-0000-000000000021', '{"id":"dddddddd-0000-0000-0000-000000000001","sessionDate":"2026-12-07","entryZone":"Europe/Bucharest","sets":[{"id":"dddddddd-0000-0000-0000-0000000000a1","exerciseId":"eeeeeeee-0000-0000-0000-000000000001","position":1,"loadValue":"31","loadUnit":"kg","reps":8}]}')->'error'->>'kind' as other_id \gset
reset role;
delete from public.platform_operations where operation_id = 'bbbbbbbb-0000-0000-0000-000000000020';
set role authenticated;
select set_config('request.jwt.claim.sub', :'c', false) \g /dev/null
select public.strength_finish_session('bbbbbbbb-0000-0000-0000-000000000020', '{"id":"dddddddd-0000-0000-0000-000000000001","sessionDate":"2026-12-07","entryZone":"Europe/Bucharest","sets":[{"id":"dddddddd-0000-0000-0000-0000000000a1","exerciseId":"eeeeeeee-0000-0000-0000-000000000001","position":1,"loadValue":"30","loadUnit":"kg","reps":8}]}')->'value'->>'sessionId' as same_id \gset
reset role;
select pg_temp.check(:'other_id' = 'already_confirmed', 'C5 confirmed session, other operation id -> already_confirmed (RV2-010)'),
       pg_temp.check(:'same_id' = 'dddddddd-0000-0000-0000-000000000001', 'C5 same id after receipt purge -> ok with the session'),
       pg_temp.check((select count(*) from public.strength_sessions) = 1, 'C5 still one session');

-- C6 (RV2-007, RV2-024, RV2-009): trainer reads; a note is published; t2 sees nothing.
set role authenticated;
select set_config('request.jwt.claim.sub', :'t', false) \g /dev/null
select count(*) as t_profiles from public.identity_profiles \gset
select count(*) as t_counterparts from public.consent_counterpart_profiles \gset
select string_agg(name, ',' order by name) as t_exercises from public.strength_exercises \gset
select count(*) as t_food from public.food_entries \gset
select client_email as t_conn from public.consent_my_connections \gset
select public.coaching_publish_note('bbbbbbbb-0000-0000-0000-000000000030', :'ses', null, 'x')->'error'->>'field' as null_reviewed \gset
select public.coaching_publish_note('bbbbbbbb-0000-0000-0000-000000000031', :'ses', 1, '+2 reps at 30 kg')->>'ok' as published \gset
select author_email as note_author from public.coaching_session_notes_view \gset
select set_config('request.jwt.claim.sub', :'t2', false) \g /dev/null
select (select count(*) from public.consent_counterpart_profiles) + (select count(*) from public.strength_exercises)
     + (select count(*) from public.strength_sessions) as t2_sees \gset
reset role;
select pg_temp.check(:t_profiles = 1, 'C6 identity_profiles self-only for the trainer (RV2-007)'),
       pg_temp.check(:t_counterparts = 2, 'C6 consent_counterpart_profiles gives self + connected client'),
       pg_temp.check(:'t_exercises' = 'Barbell row', 'C6 trainer sees only exercises used in readable sessions (RV2-024)'),
       pg_temp.check(:t_food = 0, 'C6 nutrition not shared -> 0 food rows'),
       pg_temp.check(:'t_conn' = 'c@x', 'C6 consent_my_connections shows the client email'),
       pg_temp.check(:'null_reviewed' = 'reviewedRevision', 'C6 null reviewed revision -> invalid (RV2-009)'),
       pg_temp.check(:'published' = 'true', 'C6 note published with workouts shared'),
       pg_temp.check(:'note_author' = 't@x', 'C6 note author name through the consent view'),
       pg_temp.check(:t2_sees = 1, 'C6 unrelated trainer sees only own profile');

-- C7 (RV2-002, RV2-004, RV2-015): deletion under a frozen pilot frame.
insert into public.measurement_pilot_settings (kickoff_date, pilot_zone) values ('2026-12-01', 'Europe/Bucharest');
insert into public.measurement_pilot_roster (account_id, role) values (:'c', 'client'), (:'t', 'trainer');
insert into public.measurement_pilot_pairings (trainer_id, client_id) values (:'t', :'c');
update public.measurement_pilot_settings set frozen_at = now();
do $$ begin
  begin
    insert into public.measurement_pilot_roster (account_id, role) values ('44444444-4444-4444-4444-444444444444', 'client');
    raise exception 'C7 FAIL: insert after freeze accepted';
  exception when raise_exception then
    if sqlerrm like 'C7 FAIL%' then raise; end if;
  end;
  raise notice 'C7a pass: frozen roster refuses an insert';
end $$;
select count(*) as receipts_about_c from public.platform_operations
 where actor_id = :'t' and result->'value'->>'client_id' = :'c' \gset
select private.delete_account(:'c')->>'ok' as del_c \gset
select pg_temp.check(:receipts_about_c >= 1, 'C7 setup: trainer receipt holds client data'),
       pg_temp.check(:'del_c' = 'true', 'C7 connected client deleted (RV2-002)');
do $$ begin
  if exists (select 1 from public.platform_operations where result->'value'->>'client_id' = '11111111-1111-1111-1111-111111111111') then
    raise exception 'C7 FAIL: receipt with c data survived'; end if;
  if (select status from public.consent_invitations where id = 'aaaaaaaa-0000-0000-0000-000000000001') <> 'accepted'
     or (select accepted_by from public.consent_invitations where id = 'aaaaaaaa-0000-0000-0000-000000000001') is not null then
    raise exception 'C7 FAIL: accepted invitation state after deletion'; end if;
  if exists (select 1 from public.consent_relationships) or exists (select 1 from public.coaching_session_notes)
     or exists (select 1 from public.strength_sessions) or exists (select 1 from public.food_entries) then
    raise exception 'C7 FAIL: owned rows survived'; end if;
  if exists (select 1 from public.measurement_pilot_roster where account_id = '11111111-1111-1111-1111-111111111111') then
    raise exception 'C7 FAIL: roster row of deleted account'; end if;
  if (select count(*) from public.measurement_events where actor_id = '11111111-1111-1111-1111-111111111111') < 2 then
    raise exception 'C7 FAIL: events were rewritten'; end if;
  if not exists (select 1 from public.measurement_events where event_type = 'account_deleted') then
    raise exception 'C7 FAIL: account_deleted event'; end if;
  raise notice 'C7b pass: connected client deleted under a frozen frame; invitation kept, receipts about c removed, events kept';
end $$;
select private.delete_account(:'t')->>'ok' as del_t \gset
select private.delete_account(:'p')->>'ok' as del_p \gset
select pg_temp.check(:'del_t' = 'true', 'C7 connected trainer deleted'),
       pg_temp.check(:'del_p' = 'true', 'C7 client with a pending invitation deleted');
do $$ begin
  if exists (select 1 from public.measurement_pilot_roster) then raise exception 'C7 FAIL: roster'; end if;
  if (select count(*) from public.consent_invitations) <> 1 then
    raise exception 'C7 FAIL: invitations (expected only t2''s pending one)'; end if;
  raise notice 'C7c pass: connected trainer and client with a pending invitation deleted';
end $$;

\echo 'ALL CHECKS PASSED'

-- Two-connection check (RV2-008), run from a shell against the same database after resetting it with steps 1-3 and
-- the setup block above (accounts, relationship c-t with workouts shared, session :ses):
--   A: begin; set role authenticated; select set_config('request.jwt.claim.sub', '<c>', true);
--      select public.consent_change_grant(gen_random_uuid(), '<rel>', 'workouts', 'not_shared', 1);
--      select pg_sleep(3); commit;
--   B (started 1 s after A): set role authenticated; select set_config('request.jwt.claim.sub', '<t>', false);
--      select public.coaching_publish_note(gen_random_uuid(), '<ses>', 1, 'x');
--   Expected: B waits on the relationship lock until A commits, then returns {"ok": false, "error": {"kind": "denied"}}
--   and no note row exists. Observed 2026-12-09 (PostgreSQL 16, A committed at 00:59:19.0126): B started 00:59:16.994,
--   returned {"ok": false, "error": {"kind": "denied"}} at 00:59:19.015 (it waited 2.0 s), 0 note rows,
--   1 note_publication_denied event. Before D-432, B did not wait (it locked only the session) and could publish against a
--   grant version that A had just superseded.
