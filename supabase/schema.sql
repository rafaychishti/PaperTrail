-- PaperTrail database. Paste into the Supabase SQL editor and run once.
-- Safe to run again. It only adds new tables, so it can share a database with
-- the earlier PaperTrail app without touching that app's data.

create table if not exists public.practice_attempts (
  id          uuid primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  question_id text not null check (char_length(question_id) <= 60),
  subject     text not null check (char_length(subject) <= 60),
  topic       text not null check (char_length(topic) <= 60),
  kind        text not null check (kind in ('mcq', 'written')),
  mode        text not null check (mode in ('auto', 'ai', 'self')),
  score       int  not null check (score >= 0),
  max_score   int  not null check (max_score between 1 and 100),
  created_at  timestamptz not null default now(),
  check (score <= max_score)
);
create index if not exists practice_attempts_user_idx on public.practice_attempts (user_id, created_at desc);

alter table public.practice_attempts enable row level security;
drop policy if exists "read own attempts" on public.practice_attempts;
drop policy if exists "add own attempts" on public.practice_attempts;
drop policy if exists "delete own attempts" on public.practice_attempts;
create policy "read own attempts"   on public.practice_attempts for select to authenticated using ((select auth.uid()) = user_id);
create policy "add own attempts"    on public.practice_attempts for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "delete own attempts" on public.practice_attempts for delete to authenticated using ((select auth.uid()) = user_id);
revoke all on public.practice_attempts from anon;
grant select, insert, delete on public.practice_attempts to authenticated;
grant all on public.practice_attempts to service_role;

-- Marks that students think are wrong. Read these in the Supabase table editor.
create table if not exists public.mark_reports (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id) on delete cascade,
  question_id text not null,
  point_id    text not null,
  awarded     int  not null,
  description text not null,
  evidence    text not null,
  reason      text not null,
  note        text not null,
  reviewed    boolean not null default false,
  created_at  timestamptz not null default now()
);
create index if not exists mark_reports_user_idx on public.mark_reports (user_id);
alter table public.mark_reports enable row level security; -- no policies: server only
revoke all on public.mark_reports from anon, authenticated;
grant all on public.mark_reports to service_role;

-- Rate limits, shared by every server instance.
create table if not exists public.quotas (
  key      text primary key,
  used     int not null,
  reset_at timestamptz not null
);
alter table public.quotas enable row level security; -- no policies: server only
revoke all on public.quotas from anon, authenticated;
grant all on public.quotas to service_role;

create or replace function public.take_quota(p_key text, p_limit int, p_seconds int)
returns boolean
language plpgsql
set search_path = ''
as $$
declare
  v_used int;
begin
  insert into public.quotas as q (key, used, reset_at)
  values (p_key, 1, now() + make_interval(secs => p_seconds))
  on conflict (key) do update
    set used     = case when q.reset_at <= now() then 1 else q.used + 1 end,
        reset_at = case when q.reset_at <= now() then now() + make_interval(secs => p_seconds) else q.reset_at end
  returning used into v_used;

  if random() < 0.01 then
    delete from public.quotas where reset_at < now() - interval '1 day';
  end if;

  return v_used <= p_limit;
end;
$$;
revoke execute on function public.take_quota(text, int, int) from public, anon, authenticated;
grant execute on function public.take_quota(text, int, int) to service_role;
