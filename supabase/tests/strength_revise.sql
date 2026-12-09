-- Strength history (WP-042, WP-044; F-018, F-045, F-004): T-025, T-067, T-071, T-133, T-230, the SQL half of T-231 and
-- T-220 (delete and Undo of a confirmed session), the resume read (BR-016 part b, D-350, TV-016, TV-035) and the
-- owner calendar view (BR-042, TV-028). C-ST-09..C-ST-14. Synthetic accounts only (FX-04). The note and comment half
-- of T-231 needs the coaching tables (WP-055, WP-057) and is listed in docs/gaps.md.
begin;
\ir _helpers.psql
select plan(30);

select tap.new_account('5c000000-0000-4000-8000-000000000001', 'rc@example.test');
select tap.new_account('5c000000-0000-4000-8000-000000000002', 'rc2@example.test');
insert into public.strength_exercises (id, client_id, name, name_key) values
  ('5c0e0000-0000-4000-8000-000000000001', '5c000000-0000-4000-8000-000000000001', 'Ramat cu haltera', 'ramat cu haltera'),
  ('5c0e0000-0000-4000-8000-000000000002', '5c000000-0000-4000-8000-000000000001', 'Împins la piept', 'împins la piept');

create function tap.st(p_sub uuid, p_sql text) returns jsonb language sql as $$
  select tap.as_role('authenticated', p_sub, p_sql)->'value';
$$;
create function tap.set(p_id uuid, p_pos int, p_load text, p_unit text, p_reps int,
  p_ex uuid default '5c0e0000-0000-4000-8000-000000000001') returns jsonb language sql as $$
  select jsonb_build_object('id', p_id, 'exerciseId', p_ex, 'position', p_pos, 'loadValue', p_load,
    'loadUnit', p_unit, 'reps', p_reps);
$$;
create function tap.finish(p_sub uuid, p_op uuid, p_id uuid, p_date text, p_sets jsonb) returns jsonb language sql as $$
  select tap.st(p_sub, format('select public.strength_finish_session(%L::uuid, %L::jsonb)', p_op,
    jsonb_build_object('id', p_id, 'sessionDate', p_date, 'entryZone', 'Europe/Bucharest', 'sets', p_sets)));
$$;
create function tap.revise(p_sub uuid, p_op uuid, p_id uuid, p_base int, p_date text, p_sets jsonb) returns jsonb
language sql as $$
  select tap.st(p_sub, format('select public.strength_revise_session(%L::uuid, %L::uuid, %L::int, %L::jsonb)',
    p_op, p_id, p_base, jsonb_build_object('sessionDate', p_date, 'sets', p_sets)));
$$;
create function tap.deleted(p_sub uuid, p_op uuid, p_id uuid, p_base int, p_deleted boolean) returns jsonb
language sql as $$
  select tap.st(p_sub, format('select public.strength_set_session_deleted(%L::uuid, %L::uuid, %L::int, %L::boolean)',
    p_op, p_id, p_base, p_deleted));
$$;

\set c  '''5c000000-0000-4000-8000-000000000001'''
\set c2 '''5c000000-0000-4000-8000-000000000002'''
\set s7 '''5c500000-0000-4000-8000-000000000007'''
\set s8 '''5c500000-0000-4000-8000-000000000008'''

-- TV-016: confirmed 2026-12-07 barbell row 30 kg × 8 (only set).
select is(tap.finish(:c, '5c0f0000-0000-4000-8000-000000000001', :s7, '2026-12-07',
  jsonb_build_array(tap.set('5c5e0000-0000-4000-8000-000000000001', 1, '30', 'kg', 8)))#>>'{ok}', 'true',
  'T-067 TV-016 the 7 Dec session is confirmed');
select is(tap.st(:c, $q$ select public.strength_resume_set('5c0e0000-0000-4000-8000-000000000001') $q$),
  '{"reps": 8, "loadUnit": "kg", "loadValue": "30", "sessionId": "5c500000-0000-4000-8000-000000000007",
    "sessionDate": "2026-12-07"}'::jsonb,
  'T-067 AC-F018-01 the resume read returns 30 kg × 8 from 7 Dec as an exact decimal string');
select is(tap.st(:c, $q$ select public.strength_resume_set('5c0e0000-0000-4000-8000-000000000002') $q$), 'null'::jsonb,
  'T-067 BR-016 (c) an exercise with no history has no resume source');

-- T-067 / AC-F018-02: the client saves 30 × 10 on 8 Dec; history holds both days.
select is(tap.finish(:c, '5c0f0000-0000-4000-8000-000000000002', :s8, '2026-12-08',
  jsonb_build_array(tap.set('5c5e0000-0000-4000-8000-000000000002', 1, '30', 'kg', 10),
                    tap.set('5c5e0000-0000-4000-8000-000000000003', 2, '40', 'kg', 5,
                            '5c0e0000-0000-4000-8000-000000000002')))#>>'{ok}', 'true',
  'T-067 the 8 Dec session is confirmed');
select is(jsonb_path_query_array(tap.st(:c, 'select public.strength_list_sessions(null, null)'),
            '$[*].sessionDate'), '["2026-12-08", "2026-12-07"]'::jsonb,
  'T-067 AC-F018-02 history lists 8 Dec then 7 Dec (newest first, D-350)');
select is(jsonb_path_query_array(tap.st(:c, 'select public.strength_list_sessions(null, null)'),
            '$[*].sets[0].reps'), '[10, 8]'::jsonb,
  'T-067 BR-018 7 Dec still holds 30 × 8 and 8 Dec holds 30 × 10');
select is(jsonb_array_length(tap.st(:c, $q$ select public.strength_list_sessions('2026-12-08', '2026-12-08') $q$)), 1,
  'T-067 C-ST-12 a date window returns only the sessions in it');
select is(tap.st(:c, $q$ select public.strength_get_session('5c500000-0000-4000-8000-000000000008') $q$)
            #>>'{sets,1,exerciseName}', 'Împins la piept', 'T-067 C-ST-13 a session read names each set''s exercise');
select is(tap.st(:c2, $q$ select public.strength_get_session('5c500000-0000-4000-8000-000000000008') $q$), 'null'::jsonb,
  'T-067 D-424 another client reads no session (absent and not readable are one answer)');

-- TV-035 / D-350: an older-dated session confirmed later never becomes the resume source.
select is(tap.finish(:c, '5c0f0000-0000-4000-8000-000000000003', '5c500000-0000-4000-8000-000000000001', '2026-12-01',
  jsonb_build_array(tap.set('5c5e0000-0000-4000-8000-000000000004', 1, '25', 'kg', 8)))#>>'{ok}', 'true',
  'T-067 TV-035 a session dated 1 Dec is confirmed after the others');
select is(tap.st(:c, $q$ select public.strength_resume_set('5c0e0000-0000-4000-8000-000000000001') $q$)->>'sessionDate',
  '2026-12-08', 'T-067 TV-035 the session date wins over the confirmation time');

-- T-071 / AC-F018-06: correcting 30 × 10 to 30 × 8 changes one set and increments the revision.
select is(tap.revise(:c, '5c0f0000-0000-4000-8000-000000000004', :s8, 1, '2026-12-08',
  jsonb_build_array(tap.set('5c5e0000-0000-4000-8000-000000000002', 1, '30', 'kg', 8),
                    tap.set('5c5e0000-0000-4000-8000-000000000003', 2, '40', 'kg', 5,
                            '5c0e0000-0000-4000-8000-000000000002')))#>>'{value,revision}', '2',
  'T-071 AC-F018-06 the correction answers revision 2');
select is((select reps from public.strength_sets where id = '5c5e0000-0000-4000-8000-000000000002'), 8,
  'T-071 the corrected set reads 30 × 8');
select is((select count(*)::int from public.strength_sets where session_id = :s8), 2,
  'T-071 BR-018 no new set appears');
select is((select reps from public.strength_sets where id = '5c5e0000-0000-4000-8000-000000000001'), 8,
  'T-071 BR-018 the earlier session is unchanged');

-- T-025 / TV-023: a copy editing on the old revision is rejected with the current session; the newer value stays.
select is(tap.revise(:c, '5c0f0000-0000-4000-8000-000000000005', :s8, 1, '2026-12-08',
  jsonb_build_array(tap.set('5c5e0000-0000-4000-8000-000000000002', 1, '32.5', 'kg', 8),
                    tap.set('5c5e0000-0000-4000-8000-000000000003', 2, '40', 'kg', 5,
                            '5c0e0000-0000-4000-8000-000000000002')))#>>'{error,kind}', 'stale_revision',
  'T-025 TV-023 an edit on revision 1 after revision 2 answers stale_revision');
select is(tap.revise(:c, '5c0f0000-0000-4000-8000-000000000006', :s8, 1, '2026-12-08', '[]')
            #>>'{error,current,sets,0,reps}', '8', 'T-025 the stale answer carries the current session (30 × 8)');
select is((select load_value::text from public.strength_sets where id = '5c5e0000-0000-4000-8000-000000000002'), '30',
  'T-025 the newer value stays');
select is(tap.revise(:c, '5c0f0000-0000-4000-8000-000000000007', :s8, null, '2026-12-08', '[]')#>>'{error,field}',
  'baseRevision', 'T-025 TV-037 an edit with no base revision is invalid');

-- T-230 / AC-F018-08: deleting the last set is refused; the session is unchanged.
select is(tap.revise(:c, '5c0f0000-0000-4000-8000-000000000008', :s7, 1, '2026-12-07', '[]')#>>'{error,code}',
  'delete_session_instead', 'T-230 D-347 a revision with zero sets is refused (delete the workout instead)');
select is((select count(*)::int from public.strength_sets where session_id = :s7), 1,
  'T-230 the session keeps its set');

-- T-133 / AC-F045-03: an edited session date shows on the edited date in the calendar.
select is(tap.revise(:c, '5c0f0000-0000-4000-8000-000000000009', :s7, 1, '2026-12-06',
  jsonb_build_array(tap.set('5c5e0000-0000-4000-8000-000000000001', 1, '30', 'kg', 8)))#>>'{value,sessionDate}',
  '2026-12-06', 'T-133 BR-045 the session date is edited to 6 Dec');
select is(tap.st(:c, $q$ select jsonb_agg(jsonb_build_array(session_date, session_count) order by session_date)
                         from public.strength_calendar_days $q$),
  '[["2026-12-01", 1], ["2026-12-06", 1], ["2026-12-08", 1]]'::jsonb,
  'T-133 AC-F045-03 the calendar counts the session on 6 Dec and no longer on 7 Dec');

-- T-231 SQL half / T-220: whole-session delete hides the session from history and the calendar; Undo restores it.
select is(tap.deleted(:c, '5c0f0000-0000-4000-8000-00000000000a', :s8, 2, true)#>>'{value,revision}', '3',
  'T-231 AC-F018-09 delete answers revision 3');
select is(jsonb_path_query_array(tap.st(:c, 'select public.strength_list_sessions(null, null)'),
            '$[*].sessionDate'), '["2026-12-06", "2026-12-01"]'::jsonb, 'T-231 the deleted session leaves history');
select is(tap.st(:c, $q$ select count(*)::int from public.strength_calendar_days where session_date = '2026-12-08' $q$),
  '0'::jsonb, 'T-231 the deleted session leaves the calendar');
select is(tap.st(:c, $q$ select public.strength_get_session('5c500000-0000-4000-8000-000000000008') $q$), 'null'::jsonb,
  'T-231 UIAC-SCR022-07 the deleted session reads as absent');
select is(tap.deleted(:c, '5c0f0000-0000-4000-8000-00000000000b', :s8, 3, false)#>>'{value,deletedAt}', null,
  'T-231 T-220 Undo restores the session');
select is(tap.st(:c, $q$ select public.strength_get_session('5c500000-0000-4000-8000-000000000008') $q$)#>>'{sets,0,reps}',
  '8', 'T-231 the restored session has its sets unchanged');
select is(tap.deleted(:c2, '5c0f0000-0000-4000-8000-00000000000c', :s8, 4, true)#>>'{error,kind}', 'not_found',
  'T-231 BR-046 another client cannot delete the session');

select * from finish();
rollback;
