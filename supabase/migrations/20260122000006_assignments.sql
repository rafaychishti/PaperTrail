-- M006: Assignments
-- Teacher-created assignment sets that students complete as guided sessions.
-- Rollback: ALTER TABLE public.attempts DROP COLUMN IF EXISTS assignment_id;
--           DROP TABLE IF EXISTS public.assignments CASCADE;

create table if not exists public.assignments (
  id            uuid primary key default gen_random_uuid(),
  created_by    uuid not null references auth.users(id) on delete cascade,
  title         text not null,
  description   text,
  question_ids  text[] not null default '{}',
  due_date      date,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists assignments_creator_idx on public.assignments (created_by, created_at);
create index if not exists assignments_active_idx  on public.assignments (is_active, due_date);

-- Link individual attempts to the assignment that prompted them.
alter table public.attempts add column if not exists assignment_id uuid references public.assignments(id) on delete set null;
create index if not exists attempts_assignment_idx on public.attempts (assignment_id, user_id);

-- RLS on; all access goes via server routes with the service-role key (bypasses RLS).
alter table public.assignments enable row level security;
