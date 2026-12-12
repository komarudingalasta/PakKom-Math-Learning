create table public.lesson_bookmarks(user_id uuid not null references auth.users(id) on delete cascade, lesson_id text not null check(char_length(lesson_id) between 1 and 120), created_at timestamptz not null default now(), primary key(user_id,lesson_id));
alter table public.lesson_bookmarks enable row level security;
revoke all on public.lesson_bookmarks from public,anon,authenticated;
grant select,insert,delete on public.lesson_bookmarks to authenticated;
create policy bookmark_read on public.lesson_bookmarks for select to authenticated using(user_id=(select auth.uid()));
create policy bookmark_insert on public.lesson_bookmarks for insert to authenticated with check(user_id=(select auth.uid()));
create policy bookmark_delete on public.lesson_bookmarks for delete to authenticated using(user_id=(select auth.uid()));