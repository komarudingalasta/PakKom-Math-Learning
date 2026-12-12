create function math_private.create_numeric_assessment(cid uuid,ttl text,items jsonb) returns uuid language plpgsql security definer set search_path='' as $$
declare aid uuid; qid uuid; item jsonb; pos integer:=0;
begin
if auth.uid() is null or not math_private.owns_published_course(cid) then raise exception 'Course unavailable'; end if;
if ttl is null or char_length(trim(ttl)) not between 1 and 160 or items is null or jsonb_typeof(items)<>'array' or octet_length(items::text)>500000 then raise exception 'Invalid assessment'; end if;
if jsonb_array_length(items) not between 1 and 100 then raise exception 'Invalid question count'; end if;
insert into public.assessments(course_id,title,published) values(cid,trim(ttl),false) returning id into aid;
for item in select value from jsonb_array_elements(items) loop
if coalesce(char_length(trim(item->>'prompt')),0) not between 1 and 4000 or coalesce(length(item->>'answer'),0) not between 1 and 80 or not coalesce((item->>'answer') ~ '^[+-]?[0-9]+([.][0-9]+)?$',false) then raise exception 'Invalid question'; end if;
insert into public.assessment_questions(assessment_id,prompt,position) values(aid,trim(item->>'prompt'),pos) returning id into qid;
insert into math_private.assessment_keys(question_id,answer) values(qid,(item->>'answer')::numeric);
pos:=pos+1;
end loop;
update public.assessments set published=true where id=aid;
return aid;
end $$;
revoke all on function math_private.create_numeric_assessment(uuid,text,jsonb) from public,anon;
grant execute on function math_private.create_numeric_assessment(uuid,text,jsonb) to authenticated;
create function public.create_numeric_assessment(cid uuid,ttl text,items jsonb) returns uuid language sql security invoker set search_path='' as $$ select math_private.create_numeric_assessment(cid,ttl,items) $$;
revoke all on function public.create_numeric_assessment(uuid,text,jsonb) from public,anon;
grant execute on function public.create_numeric_assessment(uuid,text,jsonb) to authenticated;