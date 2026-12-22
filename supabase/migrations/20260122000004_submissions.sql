-- M004: Submissions, mark results, mark point results, mark overrides
-- Replaces public.attempts as the ILAP data model.
-- The existing attempts table is NOT touched here.
-- Rollback: DROP TABLE IF EXISTS public.mark_overrides, public.mark_point_results,
--                                public.mark_results, public.submission_answers,
--                                public.submissions CASCADE;

create table if not exists public.submissions (
  id               uuid primary key default gen_random_uuid(),
  student_id       uuid references auth.users(id) on delete set null,
  anon_id          text,
  source           text not null check (source in ('practice','assignment')),
  source_id        uuid,
  submitted_at     timestamptz not null default now(),
  total_score      integer not null default 0,
  total_max_score  integer not null default 0,
  cambridge_grade  text,
  time_taken_mins  integer
);
create index if not exists submissions_student_idx on public.submissions (student_id, submitted_at);
create index if not exists submissions_anon_idx    on public.submissions (anon_id, submitted_at);

create table if not exists public.submission_answers (
  id              uuid primary key default gen_random_uuid(),
  submission_id   uuid not null references public.submissions(id) on delete cascade,
  question_id     uuid references public.questions(id) on delete set null,
  question_index  integer not null,
  answer_text     text,
  had_photo       boolean not null default false,
  submitted_at    timestamptz not null default now()
);
create index if not exists submission_answers_sub_idx on public.submission_answers (submission_id);

create table if not exists public.mark_results (
  id                   uuid primary key default gen_random_uuid(),
  submission_answer_id uuid not null references public.submission_answers(id) on delete cascade,
  score                integer not null,
  max_score            integer not null,
  summary              text not null default '',
  next_step            text not null default '',
  -- P1: populated by separate AI insights call (RISK-01 mitigation)
  step_by_step         text,
  strengths            text[],
  weaknesses           text[],
  confidence           text not null check (confidence in ('high','medium','low')),
  reading_issues       text not null default '',
  rule_adjustments     integer not null default 0,
  mode                 text not null check (mode in ('ai','demo')),
  ai_model             text,
  created_at           timestamptz not null default now()
);
create index if not exists mark_results_sa_idx on public.mark_results (submission_answer_id);

create table if not exists public.mark_point_results (
  id                 uuid primary key default gen_random_uuid(),
  mark_result_id     uuid not null references public.mark_results(id) on delete cascade,
  point_id           text not null,
  type               text not null check (type in ('M','A','B')),
  max_marks          integer not null,
  description        text not null,
  awarded            integer not null,
  evidence           text not null,
  reason             text not null,
  adjusted_by_rules  text
);
create index if not exists mpr_mr_idx on public.mark_point_results (mark_result_id);

-- RISK-08 decision: teacher override stored separately; original never mutated.
create table if not exists public.mark_overrides (
  id                   uuid primary key default gen_random_uuid(),
  mark_point_result_id uuid not null references public.mark_point_results(id) on delete cascade,
  overridden_by        uuid not null references auth.users(id) on delete set null,
  original_awarded     integer not null,
  override_awarded     integer not null,
  reason               text,
  created_at           timestamptz not null default now()
);
create index if not exists mo_mpr_idx on public.mark_overrides (mark_point_result_id);

alter table public.submissions        enable row level security;
alter table public.submission_answers enable row level security;
alter table public.mark_results       enable row level security;
alter table public.mark_point_results enable row level security;
alter table public.mark_overrides     enable row level security;

-- Students read their own submissions (authenticated or anon—anon reads handled by API route).
do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='submissions' and policyname='submissions_own_read'
  ) then
    create policy "submissions_own_read" on public.submissions for select
      using (student_id = auth.uid());
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='submission_answers' and policyname='submission_answers_own_read'
  ) then
    create policy "submission_answers_own_read" on public.submission_answers for select
      using (exists (
        select 1 from public.submissions s
        where s.id = submission_id and s.student_id = auth.uid()
      ));
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='mark_results' and policyname='mark_results_own_read'
  ) then
    create policy "mark_results_own_read" on public.mark_results for select
      using (exists (
        select 1 from public.submission_answers sa
        join public.submissions s on s.id = sa.submission_id
        where sa.id = submission_answer_id and s.student_id = auth.uid()
      ));
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='mark_point_results' and policyname='mpr_own_read'
  ) then
    create policy "mpr_own_read" on public.mark_point_results for select
      using (exists (
        select 1 from public.mark_results mr
        join public.submission_answers sa on sa.id = mr.submission_answer_id
        join public.submissions s on s.id = sa.submission_id
        where mr.id = mark_result_id and s.student_id = auth.uid()
      ));
  end if;
end $$;

-- Mark overrides: teacher can insert; student can read their own.
do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='mark_overrides' and policyname='mo_own_read'
  ) then
    create policy "mo_own_read" on public.mark_overrides for select
      using (exists (
        select 1 from public.mark_point_results mpr
        join public.mark_results mr on mr.id = mpr.mark_result_id
        join public.submission_answers sa on sa.id = mr.submission_answer_id
        join public.submissions s on s.id = sa.submission_id
        where mpr.id = mark_point_result_id and s.student_id = auth.uid()
      ));
  end if;
end $$;
