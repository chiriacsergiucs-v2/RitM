-- Strength finish (WP-041; F-008, F-004): T-021 (SQL half), T-024, T-026, T-034, T-035 (server half), T-223 and the
-- server checks of D-314 (C-ST-08 strength_finish_session; BR-019, TV-022, D-426). Synthetic accounts only (FX-04).
-- T-023 (two overlapping connections) needs two database sessions and is not provable inside one test transaction;
-- tests/integration/strength-finish.test.ts proves it on the local stack. Here: the finish takes the per-session
-- advisory lock that serializes overlapping finishes of one session (G-114).
begin;
\ir _helpers.psql
select plan(27);

select tap.new_account('5b000000-0000-4000-8000-000000000001', 'fc@example.test');
select tap.new_account('5b000000-0000-4000-8000-000000000002', 'fc2@example.test');
insert into public.strength_exercises (id, client_id, name, name_key) values
  ('5b0e0000-0000-4000-8000-000000000001', '5b000000-0000-4000-8000-000000000001', 'Ramat cu haltera', 'ramat cu haltera'),
  ('5b0e0000-0000-4000-8000-000000000002', '5b000000-0000-4000-8000-000000000002', 'Genuflexiuni', 'genuflexiuni');

create function tap.st(p_sub uuid, p_sql text) returns jsonb language sql as $$
  select tap.as_role('authenticated', p_sub, p_sql)->'value';
$$;
create function tap.finish(p_sub uuid, p_op uuid, p_session jsonb) returns jsonb language sql as $$
  select tap.st(p_sub, format('select public.strength_finish_session(%L::uuid, %L::jsonb)', p_op, p_session));
$$;
-- A draft payload: session id, date 2026-12-08, zone Europe/Bucharest, the given sets.
create function tap.session(p_id uuid, p_sets jsonb) returns jsonb language sql as $$
  select jsonb_build_object('id', p_id, 'sessionDate', '2026-12-08', 'entryZone', 'Europe/Bucharest', 'sets', p_sets);
$$;
create function tap.set(p_id uuid, p_pos int, p_load text, p_unit text, p_reps int,
  p_ex uuid default '5b0e0000-0000-4000-8000-000000000001') returns jsonb language sql as $$
  select jsonb_build_object('id', p_id, 'exerciseId', p_ex, 'position', p_pos, 'loadValue', p_load,
    'loadUnit', p_unit, 'reps', p_reps);
$$;
create function tap.sessions(p_client uuid) returns int language sql as
  $$ select count(*)::int from public.strength_sessions where client_id = p_client $$;

\set c  '''5b000000-0000-4000-8000-000000000001'''
\set c2 '''5b000000-0000-4000-8000-000000000002'''

create temp table two_sets as select jsonb_build_array(
  tap.set('5b5e0000-0000-4000-8000-000000000001', 1, '30', 'kg', 8),
  tap.set('5b5e0000-0000-4000-8000-000000000002', 2, '30', 'kg', 10)) as sets;

-- T-034 / AC-F008-01: two sets stored in order with unit kg.
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000001',
            tap.session('5b500000-0000-4000-8000-000000000001', (select sets from two_sets)))#>>'{value,setCount}', '2',
  'T-034 AC-F008-01 finish confirms the session with two sets');
select results_eq($$ select position, load_value::text, load_unit, reps from public.strength_sets
                     where session_id = '5b500000-0000-4000-8000-000000000001' order by position $$,
  $$ values (1, '30', 'kg', 8), (2, '30', 'kg', 10) $$,
  'T-034 both sets are stored in order: 30 kg × 8 then 30 kg × 10, unit kg');
select is((select revision from public.strength_sessions where id = '5b500000-0000-4000-8000-000000000001'), 1,
  'T-034 a confirmed session starts at revision 1');
select is((select count(*)::int from public.measurement_events where event_type = 'workout_session_confirmed'
            and session_id = '5b500000-0000-4000-8000-000000000001'), 1,
  'T-034 one workout_session_confirmed event with ids only (F-013)');
-- G-114 / D-426: the finish holds a transaction-level advisory lock keyed on its session id, so a second finish of
-- the same session waits for this one to end and then reads the committed session (already_confirmed).
select is((select count(*)::int from pg_catalog.pg_locks l
           where l.locktype = 'advisory' and l.pid = pg_catalog.pg_backend_pid() and l.objsubid = 1 and l.granted
             and (l.classid::bigint << 32) | l.objid::bigint = pg_catalog.hashtextextended(
                   'strength_finish_session:5b500000-0000-4000-8000-000000000001', 0)), 1,
  'T-023 G-114 the finish holds the advisory lock of its session id until the transaction ends');

-- T-021 SQL half / TV-022a: the acknowledgement was lost after commit; the retry with the same id returns the same
-- result and leaves one session (the browser half is e2e T-022).
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000001',
            tap.session('5b500000-0000-4000-8000-000000000001', (select sets from two_sets)))#>>'{value,sessionId}',
  '5b500000-0000-4000-8000-000000000001', 'T-021 TV-022a a retry with the same operation id returns the same session');
select is(tap.sessions(:c), 1, 'T-021 BR-019 the retry stored no second session');
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000001',
            tap.session('5b500000-0000-4000-8000-000000000001', (select sets from two_sets))
            || '{"elapsedMs": 61000}')#>>'{ok}', 'true',
  'T-021 elapsedMs is not part of the payload hash (a retry may carry it)');

-- T-026 / TV-022b: same id with a changed set is a conflict and stores nothing.
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000001', tap.session('5b500000-0000-4000-8000-000000000001',
            jsonb_build_array(tap.set('5b5e0000-0000-4000-8000-000000000001', 1, '32.5', 'kg', 8))))
          #>>'{error,kind}', 'operation_conflict', 'T-026 TV-022b the same id with a changed payload is a conflict');
select is((select load_value::text from public.strength_sets where id = '5b5e0000-0000-4000-8000-000000000001'), '30',
  'T-026 the conflicting payload stored nothing');

-- T-024 / TV-022c: two distinct ids with identical sets give two sessions.
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000002', tap.session('5b500000-0000-4000-8000-000000000002',
            jsonb_build_array(tap.set('5b5e0000-0000-4000-8000-000000000003', 1, '30', 'kg', 8),
                              tap.set('5b5e0000-0000-4000-8000-000000000004', 2, '30', 'kg', 10))))#>>'{ok}', 'true',
  'T-024 TV-022c a second finish with another id and identical sets is confirmed');
select is(tap.sessions(:c), 2, 'T-024 two distinct operation ids give two sessions');

-- T-223 / D-426: a session id already confirmed under another operation id answers already_confirmed; the same id
-- after its receipt was purged answers ok with the session; still one session.
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000003',
            tap.session('5b500000-0000-4000-8000-000000000001', (select sets from two_sets)))#>>'{error,kind}',
  'already_confirmed', 'T-223 another operation id for a confirmed session id answers already_confirmed');
delete from public.platform_operations where operation_id = '5b0f0000-0000-4000-8000-000000000001';
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000001',
            tap.session('5b500000-0000-4000-8000-000000000001', (select sets from two_sets)))#>>'{value,sessionId}',
  '5b500000-0000-4000-8000-000000000001', 'T-223 the same id after its receipt was purged answers ok with the session');
select is(tap.sessions(:c), 2, 'T-223 no second session was stored');
select is(tap.finish(:c2, '5b0f0000-0000-4000-8000-000000000004',
            tap.session('5b500000-0000-4000-8000-000000000001', jsonb_build_array(
              tap.set('5b5e0000-0000-4000-8000-000000000009', 1, '30', 'kg', 8,
                      '5b0e0000-0000-4000-8000-000000000002'))))#>>'{error,kind}',
  'operation_conflict', 'T-223 D-426 another account finishing a taken session id gets operation_conflict');

-- D-314 server half of T-036: zero sets cannot be finished.
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000005',
            tap.session('5b500000-0000-4000-8000-000000000005', '[]'))#>>'{error,code}', 'empty_session',
  'T-036 D-314 a finish with zero sets is refused (empty_session)');

-- T-035 server half / D-352: reps 0 refused, reps 1 and load 0 accepted, load below 0 and an unknown unit refused.
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000006', tap.session('5b500000-0000-4000-8000-000000000006',
            jsonb_build_array(tap.set('5b5e0000-0000-4000-8000-000000000006', 1, '30', 'kg', 0))))#>>'{error,code}',
  'invalid_set', 'T-035 AC-F008-02 reps 0 is refused by the server');
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000007', tap.session('5b500000-0000-4000-8000-000000000007',
            jsonb_build_array(tap.set('5b5e0000-0000-4000-8000-000000000007', 1, '-1', 'kg', 5))))#>>'{error,code}',
  'invalid_set', 'T-035 a load below 0 is refused by the server');
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000008', tap.session('5b500000-0000-4000-8000-000000000008',
            jsonb_build_array(tap.set('5b5e0000-0000-4000-8000-000000000008', 1, '30', 'st', 5))))#>>'{error,code}',
  'invalid_set', 'T-035 a unit outside kg and lb is refused by the server');
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-000000000009', tap.session('5b500000-0000-4000-8000-000000000009',
            jsonb_build_array(tap.set('5b5e0000-0000-4000-8000-00000000000a', 1, '0', 'kg', 1))))#>>'{ok}', 'true',
  'T-035 reps 1 with load 0 (body weight) is accepted');
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-00000000000a', tap.session('5b500000-0000-4000-8000-00000000000a',
            jsonb_build_array(tap.set('5b5e0000-0000-4000-8000-00000000000b', 2, '30', 'kg', 5))))#>>'{error,code}',
  'invalid_set', 'T-035 a position that is not 1..n is refused');
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-00000000000b', tap.session('5b500000-0000-4000-8000-00000000000b',
            jsonb_build_array(tap.set('5b5e0000-0000-4000-8000-00000000000c', 1, '30', 'kg', 5,
                              '5b0e0000-0000-4000-8000-000000000002'))))#>>'{error,code}',
  'invalid_set', 'T-035 BR-046 a set naming another client''s exercise is refused');
select is(tap.finish(:c, '5b0f0000-0000-4000-8000-00000000000c', tap.session('5b500000-0000-4000-8000-00000000000c',
            (select sets from two_sets)) || '{"sessionDate": "2026-02-30"}')#>>'{error,field}', 'sessionDate',
  'T-035 a session date that is not a calendar day is refused');
select is(tap.sessions(:c), 3, 'T-035 the refused finishes stored no session');

-- Owner-only reads and no anonymous call.
select is(tap.st(:c2, 'select count(*)::int from public.strength_sessions'), '0'::jsonb,
  'T-034 BR-046 another client reads none of the sessions');
select is(tap.as_role('anon', null, $q$ select public.strength_finish_session(gen_random_uuid(), '{}') $q$)->>'sqlstate',
  '42501', 'T-034 an anonymous finish is refused');

select * from finish();
rollback;
