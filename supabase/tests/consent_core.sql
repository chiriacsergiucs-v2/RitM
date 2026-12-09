-- Consent core (WP-027): T-007, T-009, T-019 and the access matrix of BR-023 and BR-024 at the predicate
-- (C-CO-10): deny by default, grant, revoke, the next read after a revocation denied, writes denied; append-only grant
-- history (D-412) with window columns null until OPEN-304. Synthetic accounts and pairs only (FX-01, FX-02).
begin;
\ir _helpers.psql
select plan(43);

-- FX-01: client c, trainer t, unrelated trainer t2, client c2 connected to t with no grant row yet.
select tap.new_account('11111111-1111-4111-8111-111111111111', 'c@example.test');
select tap.new_account('22222222-2222-4222-8222-222222222222', 't@example.test');
select tap.new_account('33333333-3333-4333-8333-333333333333', 't2@example.test');
select tap.new_account('44444444-4444-4444-8444-444444444444', 'c2@example.test');

-- FX-02: accepted pair c-t (the accept command is WP-050's, so the rows are inserted as the owner would store them):
-- workouts shared, nutrition not shared. Pair c2-t accepted with no grant version (a missing grant row).
-- The accepted invitations the relationships name (foreign key added by consent_invitations, WP-050).
insert into public.consent_invitations (id, trainer_id, label, token_hash, code_hash, status, accepted_at) values
  ('aaaaaaaa-0000-4000-8000-000000000001', '22222222-2222-4222-8222-222222222222', 'c',
   extensions.digest('fx-token-1', 'sha256'), extensions.digest('fx-code-1', 'sha256'), 'accepted', now()),
  ('aaaaaaaa-0000-4000-8000-000000000002', '22222222-2222-4222-8222-222222222222', 'c2',
   extensions.digest('fx-token-2', 'sha256'), extensions.digest('fx-code-2', 'sha256'), 'accepted', now());
insert into public.consent_relationships (id, client_id, trainer_id, invitation_id) values
  ('cccccccc-0000-4000-8000-000000000001', '11111111-1111-4111-8111-111111111111',
   '22222222-2222-4222-8222-222222222222', 'aaaaaaaa-0000-4000-8000-000000000001'),
  ('cccccccc-0000-4000-8000-000000000002', '44444444-4444-4444-8444-444444444444',
   '22222222-2222-4222-8222-222222222222', 'aaaaaaaa-0000-4000-8000-000000000002');
insert into public.consent_grant_versions (relationship_id, client_id, trainer_id, category, version, state,
  changed_by, operation_id) values
  ('cccccccc-0000-4000-8000-000000000001', '11111111-1111-4111-8111-111111111111',
   '22222222-2222-4222-8222-222222222222', 'workouts', 1, 'shared', '11111111-1111-4111-8111-111111111111',
   gen_random_uuid()),
  ('cccccccc-0000-4000-8000-000000000001', '11111111-1111-4111-8111-111111111111',
   '22222222-2222-4222-8222-222222222222', 'nutrition', 1, 'not_shared', '11111111-1111-4111-8111-111111111111',
   gen_random_uuid());

-- can_read as a policy calls it: the actor is the session's subject.
create function tap.can_read(p_sub uuid, p_client uuid, p_category text, p_date date default null)
returns jsonb language sql as $$
  select tap.as_role('authenticated', p_sub, format('select to_jsonb(private.can_read(auth.uid(), %L::uuid, %L, %L::date))',
    p_client, p_category, p_date));
$$;
create function tap.change(p_sub uuid, p_op uuid, p_rel uuid, p_category text, p_state text, p_base int)
returns jsonb language sql as $$
  select tap.as_role('authenticated', p_sub, format(
    'select public.consent_change_grant(%L::uuid, %L::uuid, %L, %L, %L::int)', p_op, p_rel, p_category, p_state, p_base));
$$;
create function tap.versions() returns bigint language sql as $$ select count(*) from public.consent_grant_versions $$;
create function tap.grant_events() returns bigint language sql as
  $$ select count(*) from public.measurement_events where event_type = 'grant_changed' $$;

\set c   '''11111111-1111-4111-8111-111111111111'''
\set t   '''22222222-2222-4222-8222-222222222222'''
\set t2  '''33333333-3333-4333-8333-333333333333'''
\set c2  '''44444444-4444-4444-8444-444444444444'''
\set rel '''cccccccc-0000-4000-8000-000000000001'''
\set rel2 '''cccccccc-0000-4000-8000-000000000002'''

-- T-019: the predicate denies by default (BR-023).
select is(tap.can_read(:c, :c, 'nutrition'), '{"value": true}', 'T-019 the owner reads her own data');
select is(tap.can_read(:t2, :c, 'workouts'), '{"value": false}', 'T-019 no relationship: workouts denied');
select is(tap.can_read(:t2, :c, 'nutrition'), '{"value": false}', 'T-019 no relationship: nutrition denied');
select is(tap.can_read(:t, :c2, 'workouts'), '{"value": false}', 'T-019 relationship without a grant row: denied');
select is(tap.can_read(:t, :c, 'nutrition'), '{"value": false}', 'T-019 grant not shared: denied');
select is(tap.can_read(:c, :t, 'workouts'), '{"value": false}', 'T-019 the client reads nothing of the trainer');
select is(tap.can_read(:t, :c, 'bogus'), '{"value": false}', 'T-019 unknown category: denied');
select is(tap.can_read(null, :c, 'workouts'), '{"value": false}', 'T-019 no signed-in actor: denied');
select is(tap.as_role('authenticated', :t, 'select to_jsonb(private.can_read(auth.uid(), null, ''workouts'', null))'),
  '{"value": false}', 'T-019 no owner: denied');
select is(tap.can_read(:t, :c, 'workouts'), '{"value": true}', 'T-019 BR-023 grant shared: the trainer reads workouts');
select is(tap.can_read(:t, :c, 'workouts', '2026-11-30'), '{"value": true}',
  'T-019 TV-036 provisional build: with every window null (OPEN-304) a shared grant covers an earlier entry date');
select ok(tap.as_role('anon', null, 'select to_jsonb(private.can_read(null, null, ''workouts'', null))')->>'sqlstate'
          = '42501', 'T-019 the anonymous role cannot evaluate the predicate');

-- Command validation (D-431, TV-038), as the client.
select is(tap.change(:c, 'bbbbbbbb-0000-4000-8000-000000000001', :rel, 'workouts', 'not_shared', null)
          #>> '{value,error,field}', 'baseVersion', 'T-019 D-431 a null base version is invalid');
select is(tap.change(:c, 'bbbbbbbb-0000-4000-8000-000000000002', :rel, 'workouts', 'not_shared', 7)
          #>> '{value,error,kind}', 'stale_revision', 'T-019 a stale base version answers stale_revision');
select is(tap.change(:c, 'bbbbbbbb-0000-4000-8000-000000000003', :rel, 'nutrition', 'not_shared', 1)
          #>> '{value,value,version}', '1', 'T-019 TV-038 a same-state change answers ok with the current version');
select is(tap.change(:c, 'bbbbbbbb-0000-4000-8000-000000000004', :rel, tap.marker(1), 'shared', 1)
          #>> '{value,error,kind}', 'invalid', 'T-019 an unknown category is invalid and not echoed');
select is(tap.change(null, 'bbbbbbbb-0000-4000-8000-000000000005', :rel, 'workouts', 'not_shared', 1)
          #>> '{value,error,kind}', 'unauthenticated', 'T-019 a command without a signed-in actor is refused');
select is(tap.versions(), 2::bigint, 'T-019 no rejected change stored a grant version');
select is(tap.grant_events(), 0::bigint, 'T-019 no rejected change recorded a grant_changed event');

-- T-009: the trainer cannot write the client's grant; nothing stored (AC-F002-04, TH-004).
select is(tap.change(:t, 'bbbbbbbb-0000-4000-8000-000000000010', :rel, 'workouts', 'not_shared', 1)
          #>> '{value,error,kind}', 'denied', 'T-009 the trainer''s grant change is denied');
select is(tap.change(:t2, 'bbbbbbbb-0000-4000-8000-000000000011', :rel, 'workouts', 'not_shared', 1)
          #>> '{value,error,kind}', 'denied', 'T-009 an unrelated account''s grant change is denied');
select is(tap.as_role('authenticated', :t, format(
            $$ insert into public.consent_grant_versions (relationship_id, client_id, trainer_id, category, version,
               state, changed_by, operation_id) values (%L, %L, %L, 'workouts', 2, 'shared', %L, gen_random_uuid()) $$,
            :rel, :c, :t, :c))->>'sqlstate', '42501', 'T-009 a direct grant insert by the trainer is refused');
select is(tap.as_role('authenticated', :c, $$ update public.consent_grant_versions set state = 'shared' $$)->>'sqlstate',
  '42501', 'T-009 a direct grant update by the client is refused (writes only through the command)');
select is(tap.as_role('authenticated', :t, $$ delete from public.consent_grant_versions $$)->>'sqlstate',
  '42501', 'T-009 a direct grant delete is refused');
select is(tap.versions(), 2::bigint, 'T-009 nothing stored after the denied writes');
select is(tap.grant_events(), 0::bigint, 'T-009 no event after the denied writes');
select is(tap.can_read(:t, :c, 'workouts'), '{"value": true}', 'T-009 the grant is unchanged');

-- BR-024: revoke, the next read is denied; grant again, the next read is allowed. Categories stay independent.
select is(tap.change(:c, 'bbbbbbbb-0000-4000-8000-000000000020', :rel, 'workouts', 'not_shared', 1)
          #>> '{value,value,version}', '2', 'T-019 BR-024 the client revokes workouts (version 2)');
select is(tap.can_read(:t, :c, 'workouts'), '{"value": false}',
  'T-019 BR-024 the next read after the revocation is denied');
select is(tap.change(:c, 'bbbbbbbb-0000-4000-8000-000000000021', :rel, 'nutrition', 'shared', 1)
          #>> '{value,value,state}', 'shared', 'T-019 the client shares nutrition (version 2)');
select is(tap.can_read(:t, :c, 'nutrition'), '{"value": true}',
  'T-019 BR-023 nutrition follows its own grant after workouts were revoked');
select is(tap.change(:c, 'bbbbbbbb-0000-4000-8000-000000000022', :rel, 'workouts', 'shared', 2)
          #>> '{value,value,version}', '3', 'T-019 the client shares workouts again (version 3)');
select is(tap.can_read(:t, :c, 'workouts'), '{"value": true}', 'T-019 BR-024 the next read after the new grant is allowed');

-- Idempotency (C-PL-01, BR-019): the same operation replays its result; a changed payload is a conflict.
select is(tap.change(:c, 'bbbbbbbb-0000-4000-8000-000000000022', :rel, 'workouts', 'shared', 2)
          #>> '{value,value,version}', '3', 'T-019 a retried change returns the stored result');
select is(tap.change(:c, 'bbbbbbbb-0000-4000-8000-000000000022', :rel, 'workouts', 'not_shared', 3)
          #>> '{value,error,kind}', 'operation_conflict', 'T-019 the same operation id with a changed payload conflicts');
select is(tap.versions(), 5::bigint, 'T-019 three confirmed changes stored three versions, retries none');

-- T-007: history lists previous and new versions with actor and time (AC-F002-02); parties only.
select results_eq(
  $$ select version, state, changed_by = '11111111-1111-4111-8111-111111111111'::uuid, changed_at is not null
     from public.consent_grant_versions
     where relationship_id = 'cccccccc-0000-4000-8000-000000000001' and category = 'workouts' order by version $$,
  $$ values (1, 'shared', true, true), (2, 'not_shared', true, true), (3, 'shared', true, true) $$,
  'T-007 workouts history: versions 1-3 with the client as actor and a server time');
select is(tap.as_role('authenticated', :c, $$ select to_jsonb(count(*)) from public.consent_grant_versions $$),
  '{"value": 5}', 'T-007 the client reads the whole grant history');
select is(tap.as_role('authenticated', :t, $$ select to_jsonb(count(*)) from public.consent_grant_versions
                                              where client_id = '11111111-1111-4111-8111-111111111111' $$),
  '{"value": 5}', 'T-007 the trainer reads the same history');
select is(tap.as_role('authenticated', :t2, $$ select to_jsonb((select count(*) from public.consent_grant_versions)
                                                + (select count(*) from public.consent_relationships)) $$),
  '{"value": 0}', 'T-007 an unrelated account reads no grant version and no relationship');
select is((select count(*) from public.measurement_events where event_type = 'grant_changed'
            and actor_id = :c and relationship_id = :rel and grant_version_id is not null
            and attrs ?& array['category', 'state'] and (attrs - array['category', 'state']) = '{}'),
  3::bigint, 'T-007 each confirmed change recorded one grant_changed event with ids, category and state only');

-- Append-only history and OPEN-304 (D-412).
select throws_ok($$ update public.consent_grant_versions set state = 'shared' where version = 2 $$, 'P0001', null,
  'T-007 a stored grant version cannot be updated, even by the owner role (append-only)');
select throws_ok(format($$ insert into public.consent_grant_versions (relationship_id, client_id, trainer_id, category,
  version, state, changed_by, operation_id, entries_from) values (%L, %L, %L, 'workouts', 4, 'shared', %L,
  gen_random_uuid(), '2026-12-01') $$, :rel, :c, :t, :c), '23514', null,
  'T-007 OPEN-304 window columns stay null until decided');

select * from finish();
rollback;
