-- M005: Extend existing public.flags with ILAP resolution fields.
-- The existing flags table is modified in-place (additive columns only).
-- Existing rows and foreign keys are preserved.
-- Rollback: ALTER TABLE public.flags DROP COLUMN IF EXISTS submission_id,
--                                    DROP COLUMN IF EXISTS note,
--                                    DROP COLUMN IF EXISTS reviewed_by,
--                                    DROP COLUMN IF EXISTS reviewed_at,
--                                    DROP COLUMN IF EXISTS resolution;

alter table public.flags add column if not exists submission_id  uuid references public.submissions(id) on delete set null;
alter table public.flags add column if not exists note           text;
alter table public.flags add column if not exists reviewed_by    uuid references auth.users(id) on delete set null;
alter table public.flags add column if not exists reviewed_at    timestamptz;
alter table public.flags add column if not exists resolution     text check (resolution in ('upheld','overridden','pending'));

-- Back-fill resolution for existing rows so the check constraint is satisfied.
update public.flags
set resolution = 'pending'
where resolution is null and reviewed = false;

update public.flags
set resolution = case when teacher_agrees = true then 'upheld' else 'overridden' end
where resolution is null and reviewed = true;

-- Add a composite index to support the teacher review queue query pattern.
create index if not exists flags_resolution_idx on public.flags (resolution, created_at);
