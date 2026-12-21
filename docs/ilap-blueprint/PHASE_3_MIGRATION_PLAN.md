# ILAP Phase 3 — Database Migration Plan

**Date:** 2026-12-22  
**Decision:** Option B (full migration, per PHASE_3_ARCHITECTURE_DECISIONS.md §1)  
**Strategy:** Additive-first deployment — new tables are added before old routes are updated. No destructive change until replacement code is live and tested.

---

## 1. Principles

1. **Never drop existing tables until replacement routes are live and tested.**
2. **Never overwrite data.** Migrations only create, rename, or extend. Destructive steps require an explicit separate migration with an operator-approved rollback plan.
3. **Each migration is idempotent.** Use `CREATE TABLE IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN IF NOT EXISTS`.
4. **RLS is on by default.** Every new table enables RLS immediately. No table is left with open public access.
5. **Rollback procedure** is documented for every migration that modifies existing data.

---

## 2. Migration directory structure

```
supabase/
  schema.sql           — Legacy schema (kept as reference; not re-run)
  migrations/
    20260122000001_fix_legacy_note.sql
    20260122000002_core_curriculum.sql
    20260122000003_user_profiles.sql
    20260122000004_submissions.sql
    20260122000005_flags_extended.sql
    20260201000001_assignments.sql
    20260201000002_study_content.sql
    20260201000003_gamification.sql
    20260201000004_ai_tutor.sql
    20260301000001_school_admin.sql
```

Apply with Supabase CLI: `supabase db push` (or via Supabase dashboard SQL editor in order).

---

## 3. Phase 0 migrations (apply before Sprint 1 begins)

### M001 — Legacy note (no SQL, documentation only)

**File:** `20260122000001_fix_legacy_note.sql`

```sql
-- Bug #2 (DATA_AND_DOMAIN_SPEC §5): The legacy schema.sql had a redundant
-- ALTER TABLE public.attempts ADD COLUMN IF NOT EXISTS user_id on line 19.
-- That line is a no-op (IF NOT EXISTS guard) but was confusing.
-- The column was already defined in the CREATE TABLE statement.
-- This migration file exists to document the correction.
-- No SQL action required; the new migrations do not carry this error forward.
```

---

### M002 — Core curriculum tables

**File:** `20260122000002_core_curriculum.sql`

```sql
-- Subjects, chapters, questions, and mark points.
-- These are additive new tables. No existing tables are modified.

create table if not exists public.subjects (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  code         text not null unique,  -- e.g. "9709"
  exam_board   text not null default 'CAIE',
  level        text not null default 'A-Level',
  syllabus_year integer not null default 2023,
  grade_boundaries jsonb not null default '[]',
  created_at   timestamptz not null default now()
);
create index if not exists subjects_code_idx on public.subjects (code);

create table if not exists public.chapters (
  id           uuid primary key default gen_random_uuid(),
  subject_id   uuid not null references public.subjects(id) on delete cascade,
  number       integer not null,
  name         text not null,
  description  text not null default '',
  topics       text[] not null default '{}',
  created_at   timestamptz not null default now(),
  unique (subject_id, number)
);
create index if not exists chapters_subject_idx on public.chapters (subject_id);

create table if not exists public.questions (
  id           uuid primary key default gen_random_uuid(),
  source       text not null check (source in ('builtin','ai_generated','uploaded','manual')),
  subject_id   uuid not null references public.subjects(id) on delete restrict,
  chapter_id   uuid not null references public.chapters(id) on delete restrict,
  paper        text not null default '',
  topic        text not null,
  difficulty   text not null check (difficulty in ('easy','standard','hard','expert','master')),
  prompt       text not null,
  total_marks  integer not null,
  mark_scheme  jsonb not null default '[]',   -- array of MarkPoint
  common_errors text[] not null default '{}',
  created_by   uuid references auth.users(id) on delete set null,
  approved     boolean not null default false,
  flagged      boolean not null default false,
  created_at   timestamptz not null default now()
);
create index if not exists questions_chapter_idx on public.questions (chapter_id, difficulty);
create index if not exists questions_approved_idx on public.questions (approved, source);

alter table public.subjects enable row level security;
alter table public.chapters enable row level security;
alter table public.questions enable row level security;

-- Subjects, chapters: anyone authenticated can read; service role writes.
create policy "subjects_read" on public.subjects for select using (true);
create policy "chapters_read" on public.chapters for select using (true);
-- Questions: approved questions are readable by all authenticated users.
-- Unapproved questions are only readable by their creator (teacher) or service role.
create policy "questions_read" on public.questions for select
  using (approved = true or created_by = auth.uid());
```

**Rollback:** `DROP TABLE IF EXISTS public.questions, public.chapters, public.subjects CASCADE;`

---

### M003 — User profiles

**File:** `20260122000003_user_profiles.sql`

```sql
-- Extends auth.users with ILAP profile data.
-- Separate from auth.users to allow Supabase Auth to manage credentials.

create table if not exists public.profiles (
  user_id              uuid primary key references auth.users(id) on delete cascade,
  display_name         text not null default '',
  avatar_url           text,
  role                 text not null default 'student' check (role in ('student','teacher','admin')),
  onboarding_complete  boolean not null default false,
  
  -- Student-specific
  daily_goal           text not null default 'regular' check (daily_goal in ('casual','regular','serious')),
  
  -- Privacy
  show_in_leagues      boolean not null default true,
  show_on_class_board  boolean not null default true,
  show_name_photo      boolean not null default true,
  
  -- Theme
  theme                text not null default 'system' check (theme in ('light','dark','system')),
  
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

-- Student subject enrollments
create table if not exists public.student_subjects (
  id           uuid primary key default gen_random_uuid(),
  student_id   uuid not null references public.profiles(user_id) on delete cascade,
  subject_id   uuid not null references public.subjects(id) on delete cascade,
  exam_date    date,
  enrolled_at  timestamptz not null default now(),
  unique (student_id, subject_id)
);
create index if not exists student_subjects_idx on public.student_subjects (student_id);

alter table public.profiles enable row level security;
alter table public.student_subjects enable row level security;

-- Users can read and update their own profile.
create policy "profiles_own_read" on public.profiles for select
  using (user_id = auth.uid());
create policy "profiles_own_update" on public.profiles for update
  using (user_id = auth.uid());
-- Service role can do everything (for onboarding wizard writes).

create policy "student_subjects_own" on public.student_subjects for all
  using (student_id = auth.uid());
```

**Rollback:** `DROP TABLE IF EXISTS public.student_subjects, public.profiles CASCADE;`

---

### M004 — Submissions (replaces attempts)

**File:** `20260122000004_submissions.sql`

```sql
-- New submissions table replacing public.attempts.
-- The existing attempts table is NOT dropped here.
-- A compatibility view is provided for read continuity.
-- All new ILAP routes write to submissions; existing routes continue
-- writing to attempts until they are replaced.

create table if not exists public.submissions (
  id               uuid primary key default gen_random_uuid(),
  student_id       uuid references auth.users(id) on delete set null,
  anon_id          text,
  source           text not null check (source in ('practice','assignment')),
  source_id        uuid,          -- Practice.id or Assignment.id (nullable until those tables exist)
  submitted_at     timestamptz not null default now(),
  total_score      integer not null default 0,
  total_max_score  integer not null default 0,
  cambridge_grade  text,
  time_taken_mins  integer
);
create index if not exists submissions_student_idx on public.submissions (student_id, submitted_at);
create index if not exists submissions_anon_idx on public.submissions (anon_id, submitted_at);

create table if not exists public.submission_answers (
  id               uuid primary key default gen_random_uuid(),
  submission_id    uuid not null references public.submissions(id) on delete cascade,
  question_id      uuid references public.questions(id) on delete set null,
  question_index   integer not null,
  answer_text      text,
  had_photo        boolean not null default false,
  submitted_at     timestamptz not null default now()
);
create index if not exists submission_answers_sub_idx on public.submission_answers (submission_id);

create table if not exists public.mark_results (
  id                   uuid primary key default gen_random_uuid(),
  submission_answer_id uuid not null references public.submission_answers(id) on delete cascade,
  score                integer not null,
  max_score            integer not null,
  summary              text not null default '',
  next_step            text not null default '',
  step_by_step         text,         -- P1: populated by insights call
  strengths            text[],       -- P1
  weaknesses           text[],       -- P1
  confidence           text not null check (confidence in ('high','medium','low')),
  reading_issues       text not null default '',
  rule_adjustments     integer not null default 0,
  mode                 text not null check (mode in ('ai','demo')),
  ai_model             text,
  created_at           timestamptz not null default now()
);
create index if not exists mark_results_sa_idx on public.mark_results (submission_answer_id);

create table if not exists public.mark_point_results (
  id               uuid primary key default gen_random_uuid(),
  mark_result_id   uuid not null references public.mark_results(id) on delete cascade,
  point_id         text not null,   -- e.g. "M1", "A1"
  type             text not null check (type in ('M','A','B')),
  max_marks        integer not null,
  description      text not null,
  awarded          integer not null,
  evidence         text not null,
  reason           text not null,
  adjusted_by_rules text
);
create index if not exists mpr_mr_idx on public.mark_point_results (mark_result_id);

-- Mark override (teacher correction, RISK-08 decision)
create table if not exists public.mark_overrides (
  id                 uuid primary key default gen_random_uuid(),
  mark_point_result_id uuid not null references public.mark_point_results(id) on delete cascade,
  overridden_by      uuid not null references auth.users(id) on delete set null,
  original_awarded   integer not null,
  override_awarded   integer not null,
  reason             text,
  created_at         timestamptz not null default now()
);

-- Compatibility view: maps attempts to submissions for read continuity
-- (populated by data migration script below)
create or replace view public.attempts_compat as
select
  s.id,
  s.anon_id,
  s.student_id as user_id,
  sa.question_id::text as question_id,
  'migrated' as topic,
  mr.score,
  mr.max_score,
  mr.confidence,
  sa.answer_text,
  sa.had_photo,
  to_jsonb(mr.*) as result,
  s.submitted_at as created_at
from public.submissions s
join public.submission_answers sa on sa.submission_id = s.id
join public.mark_results mr on mr.submission_answer_id = sa.id
where s.source = 'practice';

alter table public.submissions enable row level security;
alter table public.submission_answers enable row level security;
alter table public.mark_results enable row level security;
alter table public.mark_point_results enable row level security;
alter table public.mark_overrides enable row level security;

create policy "submissions_own_read" on public.submissions for select
  using (student_id = auth.uid() or anon_id is not null);
create policy "submission_answers_own_read" on public.submission_answers for select
  using (exists (
    select 1 from public.submissions s
    where s.id = submission_id and s.student_id = auth.uid()
  ));
create policy "mark_results_own_read" on public.mark_results for select
  using (exists (
    select 1 from public.submission_answers sa
    join public.submissions s on s.id = sa.submission_id
    where sa.id = submission_answer_id and s.student_id = auth.uid()
  ));
-- mark_point_results and mark_overrides: similarly scoped, omitted for brevity.
-- Full policy file in implementation.
```

**Data migration script** (run after submission routes are live):

```sql
-- migrate_attempts_to_submissions.sql
-- Run once, in a transaction, with a manual rollback point.
-- Prerequisites: M004 applied; at least one new submission exists in DB (smoke test).

BEGIN;

-- Step 1: Insert one submission row per existing attempt.
-- We store the old attempt's data into submission + submission_answer + mark_result.
-- Note: question_id in attempts is a string (e.g. "q1"); we map to null initially
-- since the UUID-based questions table may not have matching IDs yet.

insert into public.submissions (id, anon_id, student_id, source, submitted_at, total_score, total_max_score)
select a.id, a.anon_id, a.user_id, 'practice', a.created_at, a.score, a.max_score
from public.attempts a
on conflict (id) do nothing;

insert into public.submission_answers (submission_id, question_id, question_index, answer_text, had_photo, submitted_at)
select a.id, null, 0, a.answer_text, a.had_photo, a.created_at
from public.attempts a
on conflict do nothing;

insert into public.mark_results (submission_answer_id, score, max_score, summary, next_step, confidence, reading_issues, rule_adjustments, mode, ai_model)
select sa.id,
       a.score, a.max_score,
       coalesce((a.result->>'summary'), ''),
       coalesce((a.result->>'nextStep'), ''),
       coalesce((a.result->>'confidence'), 'medium'),
       coalesce((a.result->>'readingIssues'), ''),
       coalesce((a.result->>'ruleAdjustments')::integer, 0),
       coalesce((a.result->>'mode'), 'ai'),
       a.result->>'aiModel'
from public.submission_answers sa
join public.attempts a on a.id = sa.submission_id
on conflict do nothing;

COMMIT;

-- Verification query (run after COMMIT):
-- select count(*) from public.submissions; -- should equal count(*) from public.attempts
-- select count(*) from public.submission_answers;
-- select count(*) from public.mark_results;
```

**Rollback:** `TRUNCATE public.mark_results, public.submission_answers, public.submissions CASCADE;`

---

### M005 — Flags extended

**File:** `20260122000005_flags_extended.sql`

```sql
-- Extend existing flags table with ILAP resolution fields.
-- The existing table is modified in-place (additive columns only).

alter table public.flags add column if not exists submission_id uuid references public.submissions(id) on delete set null;
alter table public.flags add column if not exists note text;
alter table public.flags add column if not exists reviewed_by uuid references auth.users(id) on delete set null;
alter table public.flags add column if not exists reviewed_at timestamptz;
alter table public.flags add column if not exists resolution text check (resolution in ('upheld','overridden','pending'));

-- Back-fill resolution = 'pending' for existing unreviewed flags.
update public.flags set resolution = 'pending' where resolution is null and reviewed = false;
update public.flags set resolution = case when teacher_agrees then 'upheld' else 'overridden' end
  where resolution is null and reviewed = true;
```

**Rollback:** Remove added columns with `ALTER TABLE ... DROP COLUMN IF EXISTS`.

---

## 4. Phase 1 migrations (apply before Sprint 4–6)

### M006 — Assignments (before Sprint 4)

```sql
create table if not exists public.assignments (
  id               uuid primary key default gen_random_uuid(),
  created_by       uuid not null references auth.users(id) on delete set null,
  title            text not null,
  subject_id       uuid not null references public.subjects(id),
  chapters         uuid[] not null default '{}',
  difficulty       text not null default 'standard',
  time_limit_mins  integer,
  due_date         timestamptz,
  status           text not null default 'draft' check (status in ('draft','published','archived')),
  questions        uuid[] not null default '{}',
  created_at       timestamptz not null default now(),
  published_at     timestamptz
);

create table if not exists public.assignment_distributions (
  id              uuid primary key default gen_random_uuid(),
  assignment_id   uuid not null references public.assignments(id) on delete cascade,
  target_type     text not null check (target_type in ('student','class')),
  target_id       uuid not null,
  created_at      timestamptz not null default now()
);
create index if not exists ad_assignment_idx on public.assignment_distributions (assignment_id);
create index if not exists ad_target_idx on public.assignment_distributions (target_type, target_id);

-- Link submission.source_id FK (submissions table was created with source_id uuid nullable)
-- No schema change needed; source_id already accepts uuid for assignment IDs.

alter table public.assignments enable row level security;
alter table public.assignment_distributions enable row level security;

create policy "assignments_teacher_all" on public.assignments for all
  using (created_by = auth.uid());
create policy "assignments_student_read" on public.assignments for select
  using (exists (
    select 1 from public.assignment_distributions d
    where d.assignment_id = id and d.target_type = 'student' and d.target_id = auth.uid()
  ));
```

### M007 — Study content (before Sprint 3)

```sql
create table if not exists public.study_notes (
  id          uuid primary key default gen_random_uuid(),
  chapter_id  uuid not null references public.chapters(id) on delete cascade,
  type        text not null check (type in ('notes','summary')),
  content     text not null default '',
  language    text not null default 'en',
  version     integer not null default 1,
  updated_at  timestamptz not null default now(),
  unique (chapter_id, type, language)
);

create table if not exists public.flashcards (
  id          uuid primary key default gen_random_uuid(),
  chapter_id  uuid not null references public.chapters(id) on delete cascade,
  front       text not null,
  back        text not null,
  "order"     integer not null default 0,
  created_at  timestamptz not null default now()
);
create index if not exists flashcards_chapter_idx on public.flashcards (chapter_id, "order");

create table if not exists public.flashcard_attempts (
  id              uuid primary key default gen_random_uuid(),
  student_id      uuid not null references auth.users(id) on delete cascade,
  flashcard_id    uuid not null references public.flashcards(id) on delete cascade,
  result          text not null check (result in ('know','dont_know')),
  next_review_at  timestamptz not null,
  created_at      timestamptz not null default now()
);
create index if not exists fa_student_idx on public.flashcard_attempts (student_id, next_review_at);

alter table public.study_notes enable row level security;
alter table public.flashcards enable row level security;
alter table public.flashcard_attempts enable row level security;

create policy "study_notes_read" on public.study_notes for select using (true);
create policy "flashcards_read" on public.flashcards for select using (true);
create policy "fa_own" on public.flashcard_attempts for all using (student_id = auth.uid());
```

### M008 — Gamification (before Sprint 6)

```sql
create table if not exists public.xp_events (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references auth.users(id) on delete cascade,
  amount      integer not null,
  source      text not null check (source in ('answer','practice_complete','assignment_complete','top_grade','beat_average','fix_mistake','harder_level','mission')),
  reference_id uuid,
  created_at  timestamptz not null default now()
);
create index if not exists xp_student_idx on public.xp_events (student_id, created_at);

create table if not exists public.daily_streaks (
  student_id      uuid primary key references auth.users(id) on delete cascade,
  current_streak  integer not null default 0,
  longest_streak  integer not null default 0,
  last_study_date date,
  shields         integer not null default 0,
  goal_tier       text not null default 'regular',
  recovery_used   date
);

create table if not exists public.chapter_stars (
  id              uuid primary key default gen_random_uuid(),
  student_id      uuid not null references auth.users(id) on delete cascade,
  chapter_id      uuid not null references public.chapters(id) on delete cascade,
  star_level      integer not null default 0 check (star_level between 0 and 3),
  practised_at    timestamptz,
  strong_at       timestamptz,
  mastered_at     timestamptz,
  last_reviewed   timestamptz,
  unique (student_id, chapter_id)
);
create index if not exists cs_student_idx on public.chapter_stars (student_id);

create table if not exists public.daily_missions (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references auth.users(id) on delete cascade,
  mission_date date not null default current_date,
  type        text not null,
  target      integer not null,
  progress    integer not null default 0,
  completed   boolean not null default false,
  xp_reward   integer not null default 20,
  unique (student_id, mission_date, type)
);

create table if not exists public.badges (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references auth.users(id) on delete cascade,
  badge_type  text not null,
  awarded_at  timestamptz not null default now(),
  unique (student_id, badge_type)
);

alter table public.xp_events enable row level security;
alter table public.daily_streaks enable row level security;
alter table public.chapter_stars enable row level security;
alter table public.daily_missions enable row level security;
alter table public.badges enable row level security;

create policy "xp_own" on public.xp_events for select using (student_id = auth.uid());
create policy "streak_own" on public.daily_streaks for all using (student_id = auth.uid());
create policy "stars_own" on public.chapter_stars for all using (student_id = auth.uid());
create policy "missions_own" on public.daily_missions for all using (student_id = auth.uid());
create policy "badges_own" on public.badges for select using (student_id = auth.uid());
```

### M009 — AI Tutor (Phase 2, Sprint 1 of P2)

```sql
create table if not exists public.ai_tutor_sessions (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references auth.users(id) on delete cascade,
  subject_id  uuid references public.subjects(id),
  created_at  timestamptz not null default now(),
  ended_at    timestamptz,
  message_count integer not null default 0
);
create index if not exists ats_student_idx on public.ai_tutor_sessions (student_id, created_at);

create table if not exists public.ai_tutor_messages (
  id          uuid primary key default gen_random_uuid(),
  session_id  uuid not null references public.ai_tutor_sessions(id) on delete cascade,
  role        text not null check (role in ('user','assistant')),
  content     text not null,
  created_at  timestamptz not null default now()
);
create index if not exists atm_session_idx on public.ai_tutor_messages (session_id, created_at);

alter table public.ai_tutor_sessions enable row level security;
alter table public.ai_tutor_messages enable row level security;

create policy "ats_own" on public.ai_tutor_sessions for all using (student_id = auth.uid());
create policy "atm_own" on public.ai_tutor_messages for all using (
  exists (select 1 from public.ai_tutor_sessions s where s.id = session_id and s.student_id = auth.uid())
);
```

---

## 5. Phase 3 migration — School admin (Phase 3 only)

### M010 — School workspace

```sql
create table if not exists public.schools (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  logo_url    text,
  created_at  timestamptz not null default now()
);

create table if not exists public.classes (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid references public.schools(id) on delete cascade,
  teacher_id  uuid not null references auth.users(id) on delete set null,
  name        text not null,
  subject_id  uuid references public.subjects(id),
  created_at  timestamptz not null default now()
);

create table if not exists public.class_memberships (
  id          uuid primary key default gen_random_uuid(),
  class_id    uuid not null references public.classes(id) on delete cascade,
  student_id  uuid not null references auth.users(id) on delete cascade,
  joined_at   timestamptz not null default now(),
  unique (class_id, student_id)
);

-- Add school_id to profiles (nullable; existing rows remain valid)
alter table public.profiles add column if not exists school_id uuid references public.schools(id) on delete set null;

alter table public.schools enable row level security;
alter table public.classes enable row level security;
alter table public.class_memberships enable row level security;
-- RLS policies defined in Phase 3 implementation planning.
```

---

## 6. Migration application procedure

### Local development

```bash
# Install Supabase CLI
npm install -g supabase

# Apply migrations to local Supabase instance
supabase start
supabase db push

# Or apply individually via SQL editor
```

### Production (Vercel + Supabase)

1. Apply migration SQL in Supabase SQL editor in order (M001 → M005 for Phase 0).
2. Verify row counts and spot-check RLS by querying as anon user.
3. Deploy the corresponding Next.js code to Vercel.
4. Run E2E smoke tests against the preview URL.
5. If tests pass, promote to production.

### Rollback procedure per phase

| Migration | Rollback |
|-----------|---------|
| M002 (curriculum) | `DROP TABLE questions, chapters, subjects CASCADE` |
| M003 (profiles) | `DROP TABLE student_subjects, profiles CASCADE` |
| M004 (submissions) | `TRUNCATE mark_results, submission_answers, submissions CASCADE` |
| M005 (flags extended) | `ALTER TABLE flags DROP COLUMN IF EXISTS submission_id, ...` |
| Data migration script | `TRUNCATE mark_results, submission_answers, submissions CASCADE` (data migrated from attempts is preserved in attempts) |

The `attempts` and `flags` tables are **not dropped** until all dependent routes are replaced and the data migration has been verified with a production read.

---

## 7. Removal of legacy tables (after all routes migrated)

This is a future step, not part of Phase 0. When all routes have been updated to use `submissions` and no code references `attempts`:

```sql
-- Step 1: Verify no recent writes to attempts
select max(created_at) from public.attempts;  -- should be > 7 days ago

-- Step 2: Archive (rename, not drop)
alter table public.attempts rename to public.attempts_archive;
alter table public.flags rename to public.flags_archive;

-- Step 3: After 30 days with no issues, drop archive tables.
-- Requires explicit operator approval before execution.
```
