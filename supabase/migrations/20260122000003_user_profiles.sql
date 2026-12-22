-- M003: User profiles table
-- Extends auth.users with ILAP profile data and student subject enrollments.
-- Rollback: DROP TABLE IF EXISTS public.student_subjects, public.profiles CASCADE;

create table if not exists public.profiles (
  user_id              uuid primary key references auth.users(id) on delete cascade,
  display_name         text not null default '',
  avatar_url           text,
  role                 text not null default 'student' check (role in ('student','teacher','admin')),
  onboarding_complete  boolean not null default false,
  daily_goal           text not null default 'regular' check (daily_goal in ('casual','regular','serious')),
  show_in_leagues      boolean not null default true,
  show_on_class_board  boolean not null default true,
  show_name_photo      boolean not null default true,
  theme                text not null default 'system' check (theme in ('light','dark','system')),
  -- Phase 3: school workspace (nullable; populated when school workspace is added)
  school_id            uuid,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

create table if not exists public.student_subjects (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references public.profiles(user_id) on delete cascade,
  subject_id  uuid not null references public.subjects(id) on delete cascade,
  exam_date   date,
  enrolled_at timestamptz not null default now(),
  unique (student_id, subject_id)
);
create index if not exists student_subjects_student_idx on public.student_subjects (student_id);

alter table public.profiles         enable row level security;
alter table public.student_subjects enable row level security;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='profiles' and policyname='profiles_own_read'
  ) then
    create policy "profiles_own_read" on public.profiles for select
      using (user_id = auth.uid());
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='profiles' and policyname='profiles_own_update'
  ) then
    create policy "profiles_own_update" on public.profiles for update
      using (user_id = auth.uid());
  end if;
end $$;

do $$ begin
  if not exists (
    select 1 from pg_policies where tablename='student_subjects' and policyname='student_subjects_own'
  ) then
    create policy "student_subjects_own" on public.student_subjects for all
      using (student_id = auth.uid());
  end if;
end $$;

-- Auto-create a profile row on new user sign-up.
-- Only creates the row; display_name and role are updated during onboarding.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email, ''))
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
