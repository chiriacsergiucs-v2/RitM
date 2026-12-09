-- T-231 notes and comments half (AC-F018-09, D-347; gap G-035): a whole-session delete by the client hides the session,
-- its trainer note and her comment from the trainer; Undo restores all three unchanged. The history and calendar half
-- is in strength_revise.sql. Synthetic accounts and pairs only (FX-02, FX-04); C4 shares workouts with T.
begin;
\ir _helpers.psql
\ir _coaching_fixture.psql
select plan(10);

create temp table n as select tap.publish(:t, '7e0f0000-0000-4000-8000-0000000000d1', tap.s('c4', 8), 1,
  'Păstrează ritmul') as r;
create temp table c as select tap.call(:c4, format('select public.coaching_add_comment(%L::uuid, %L::uuid, %L)',
  '7e0f0000-0000-4000-8000-0000000000d2', tap.s('c4', 8), 'Am trecut la ramat la scripete')) as r;
select ok((select r #>> '{ok}' from n) = 'true' and (select r #>> '{ok}' from c) = 'true',
  'T-231 the session holds a trainer note and a client comment');

-- What trainer T reads of C4's 8 Dec session (T is 7e…a1 in _coaching_fixture.psql).
create function tap.trainer_view() returns jsonb language sql as $$
  select jsonb_build_object(
    'session', tap.get('7e000000-0000-4000-8000-0000000000a1', tap.s('c4', 8)) <> 'null',
    'notes', tap.call('7e000000-0000-4000-8000-0000000000a1', format(
      'select count(*) from public.coaching_session_notes_view where session_id = %L::uuid', tap.s('c4', 8))),
    'comments', tap.call('7e000000-0000-4000-8000-0000000000a1', format(
      'select count(*) from public.coaching_session_comments where session_id = %L::uuid', tap.s('c4', 8)))) $$;
create temp table before_delete as
  select (select to_jsonb(x) - 'session_revision' - 'workout_changed_after_note' from public.coaching_session_notes_view x
          where x.id = (select (r #>> '{value,id}')::uuid from n)) as note,
         (select to_jsonb(y) from public.coaching_session_comments y
          where y.id = (select (r #>> '{value,id}')::uuid from c)) as comment;
select is(tap.trainer_view(), '{"session": true, "notes": 1, "comments": 1}'::jsonb,
  'T-231 before the delete the trainer reads the session, the note and the comment');

select is(tap.call(:c4, format('select public.strength_set_session_deleted(gen_random_uuid(), %L::uuid, 1, true)',
            tap.s('c4', 8))) #>> '{ok}', 'true', 'T-231 AC-F018-09 the client deletes the whole session');
select is(tap.trainer_view(), '{"session": false, "notes": 0, "comments": 0}'::jsonb,
  'T-231 D-347 the trainer no longer reads the session, its note or its comment');
select is(tap.list(:t, :c4) @? format('$[*] ? (@.id == "%s")', tap.s('c4', 8))::jsonpath, false,
  'T-231 the deleted session leaves the trainer''s list');
select is(tap.publish(:t, '7e0f0000-0000-4000-8000-0000000000d3', tap.s('c4', 8), 1, 'Bine') #>> '{error,kind}',
  'denied', 'T-231 a note on the deleted session is denied');

select is(tap.call(:c4, format('select public.strength_set_session_deleted(gen_random_uuid(), %L::uuid, 2, false)',
            tap.s('c4', 8))) #>> '{ok}', 'true', 'T-231 Undo restores the session');
select is(tap.trainer_view(), '{"session": true, "notes": 1, "comments": 1}'::jsonb,
  'T-231 after Undo the trainer reads the session, the note and the comment again');
select is((select to_jsonb(x) - 'session_revision' - 'workout_changed_after_note' from public.coaching_session_notes_view x
           where x.id = (select (r #>> '{value,id}')::uuid from n)), (select note from before_delete),
  'T-231 the restored note is unchanged');
select is((select to_jsonb(y) from public.coaching_session_comments y where y.id = (select (r #>> '{value,id}')::uuid from c)),
  (select comment from before_delete), 'T-231 the restored comment is unchanged');

select * from finish();
rollback;
