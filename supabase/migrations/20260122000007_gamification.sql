-- M007: Gamification — XP, streaks, bookmarks, exam dates, daily missions
-- Rollback: DROP TABLE IF EXISTS public.exam_dates, public.bookmarks,
--           public.daily_study_log, public.xp_events CASCADE;
--           ALTER TABLE public.profiles DROP COLUMN IF EXISTS total_xp,
--           DROP COLUMN IF EXISTS current_streak, DROP COLUMN IF EXISTS longest_streak;

-- XP event ledger (immutable; source of truth for total XP)
create table if not exists public.xp_events (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  event_type   text not null, -- 'answer','written_answer','practice_complete','assignment_complete','top_grade','beat_average','fix_mistake'
  xp_amount    int  not null check (xp_amount > 0),
  reference_id uuid,          -- attempt_id or assignment_id for context
  created_at   timestamptz not null default now()
);
create index if not exists xp_events_user_idx on public.xp_events (user_id, created_at);
alter table public.xp_events enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where tablename='xp_events' and policyname='xp_events_own') then
    create policy "xp_events_own" on public.xp_events for select using (user_id = auth.uid());
  end if;
end $$;

-- Daily study log — one row per user per calendar day, tracks XP earned that day
create table if not exists public.daily_study_log (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  study_date   date not null,
  xp_earned    int  not null default 0,
  goal_met     boolean not null default false,
  created_at   timestamptz not null default now(),
  unique (user_id, study_date)
);
create index if not exists daily_study_log_user_idx on public.daily_study_log (user_id, study_date);
alter table public.daily_study_log enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where tablename='daily_study_log' and policyname='daily_study_log_own') then
    create policy "daily_study_log_own" on public.daily_study_log for all using (user_id = auth.uid());
  end if;
end $$;

-- Extend profiles with XP/streak counters (denormalised for fast reads)
alter table public.profiles
  add column if not exists total_xp        int not null default 0,
  add column if not exists current_streak  int not null default 0,
  add column if not exists longest_streak  int not null default 0,
  add column if not exists last_study_date date;

-- Bookmarks — questions, notes, flashcards
create table if not exists public.bookmarks (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  item_type  text not null check (item_type in ('question','note','flashcard')),
  item_id    text not null,
  item_label text,
  created_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);
create index if not exists bookmarks_user_idx on public.bookmarks (user_id, created_at desc);
alter table public.bookmarks enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where tablename='bookmarks' and policyname='bookmarks_own') then
    create policy "bookmarks_own" on public.bookmarks for all using (user_id = auth.uid());
  end if;
end $$;

-- Exam dates — student adds upcoming exams; countdown shown on dashboard
create table if not exists public.exam_dates (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  subject_name text not null,
  paper_name   text,
  exam_date    date not null,
  created_at   timestamptz not null default now()
);
create index if not exists exam_dates_user_idx on public.exam_dates (user_id, exam_date);
alter table public.exam_dates enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where tablename='exam_dates' and policyname='exam_dates_own') then
    create policy "exam_dates_own" on public.exam_dates for all using (user_id = auth.uid());
  end if;
end $$;

-- AI tutor conversation history (optional persistence; client-side is primary)
create table if not exists public.tutor_messages (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users(id) on delete cascade,
  role       text not null check (role in ('user','assistant')),
  content    text not null,
  created_at timestamptz not null default now()
);
create index if not exists tutor_messages_user_idx on public.tutor_messages (user_id, created_at);
alter table public.tutor_messages enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where tablename='tutor_messages' and policyname='tutor_messages_own') then
    create policy "tutor_messages_own" on public.tutor_messages for all using (user_id = auth.uid());
  end if;
end $$;
