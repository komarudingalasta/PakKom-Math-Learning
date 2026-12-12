begin;
insert into auth.users(id,aud,role,email) values ('00000000-0000-4000-8000-000000000101','authenticated','authenticated','math-test-a@example.invalid'),('00000000-0000-4000-8000-000000000102','authenticated','authenticated','math-test-b@example.invalid');
insert into public.profiles(id,name) values ('00000000-0000-4000-8000-000000000101','Synthetic A'),('00000000-0000-4000-8000-000000000102','Synthetic B');
set local role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000101',true);
do $$ begin if (select count(*) from public.profiles)<>1 then raise exception 'profile isolation failed'; end if; if exists(select 1 from public.profiles where name='Synthetic B') then raise exception 'cross account read'; end if; if has_table_privilege(current_user,'public.staff_roles','INSERT') then raise exception 'role escalation grant'; end if; update public.profiles set name='changed' where id='00000000-0000-4000-8000-000000000102'; if found then raise exception 'cross account update'; end if; end $$;
select 'profile isolation and role grant checks passed' as result;
rollback;