create table public.math_formative_progress (user_id uuid primary key references public.profiles(id) on delete cascade, snapshot jsonb not null check (jsonb_typeof(snapshot)='object' and octet_length(snapshot::text)<=262144), revision bigint not null default 1 check(revision>0));
alter table public.math_formative_progress enable row level security;
revoke all on public.math_formative_progress from public, anon, authenticated;
grant select,insert,update on public.math_formative_progress to authenticated;
create policy math_progress_select on public.math_formative_progress for select to authenticated using ((select auth.uid())=user_id);
create policy math_progress_insert on public.math_formative_progress for insert to authenticated with check ((select auth.uid())=user_id);
create policy math_progress_update on public.math_formative_progress for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
