-- M002: Core curriculum tables
-- subjects, chapters, questions
-- Additive: no existing tables are modified.
-- Rollback: DROP TABLE IF EXISTS public.questions, public.chapters, public.subjects CASCADE;

create table if not exists public.subjects (
  id             uuid primary key default gen_random_uuid(),
  name           text not null,
  code           text not null unique,
  exam_board     text not null default 'CAIE',
  level          text not null default 'A-Level',
  syllabus_year  integer not null default 2023,
  grade_boundaries jsonb not null default '[]',
  created_at     timestamptz not null default now()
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
  id            uuid primary key default gen_random_uuid(),
  source        text not null check (source in ('builtin','ai_generated','uploaded','manual')),
  subject_id    uuid not null references public.subjects(id) on delete restrict,
  chapter_id    uuid not null references public.chapters(id) on delete restrict,
  paper         text not null default '',
  topic         text not null,
  difficulty    text not null check (difficulty in ('easy','standard','hard','expert','master')),
  prompt        text not null,
  total_marks   integer not null,
  mark_scheme   jsonb not null default '[]',
  common_errors text[] not null default '{}',
  created_by    uuid references auth.users(id) on delete set null,
  approved      boolean not null default false,
  flagged       boolean not null default false,
  created_at    timestamptz not null default now()
);
create index if not exists questions_chapter_idx  on public.questions (chapter_id, difficulty);
create index if not exists questions_approved_idx on public.questions (approved, source);

alter table public.subjects  enable row level security;
alter table public.chapters  enable row level security;
alter table public.questions enable row level security;

-- Everyone (authenticated or anon) can read subjects and chapters.
do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='subjects' and policyname='subjects_read'
  ) then
    create policy "subjects_read" on public.subjects for select using (true);
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='chapters' and policyname='chapters_read'
  ) then
    create policy "chapters_read" on public.chapters for select using (true);
  end if;
end $$;

-- Approved questions are readable by all; unapproved only by their creator.
do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='questions' and policyname='questions_read'
  ) then
    create policy "questions_read" on public.questions for select
      using (approved = true or created_by = auth.uid());
  end if;
end $$;
