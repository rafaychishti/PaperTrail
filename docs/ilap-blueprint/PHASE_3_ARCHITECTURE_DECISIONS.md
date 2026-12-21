# ILAP Phase 3 — Architecture Decisions

**Date:** 2026-12-22  
**Status:** Approved for implementation  
**Repo state:** Branch `ilap/thinka-rebuild`, commit `e356756`, build clean, 0 TypeScript errors

---

## 1. Resolved open decisions

### DECISION-01: Schema migration strategy → Option B (full migration)

**Decision:** Migrate `attempts` → `Submission` + `MarkResult` split. Migrate `flags` → `Flag` extended. Keep a compatibility view over new tables so the existing API routes can be updated incrementally without a big-bang cutover.

**Rationale:** The existing `attempts` table has minimal production data (pre-launch). The long-term debt of maintaining two parallel models would compound with every new ILAP feature. Option B is the right call; the risk is low.

**Execution strategy:** Additive-first deployment. New ILAP tables are created first (Phase 0 migration). Existing PaperTrail API routes continue writing to `attempts` until their ILAP replacements are live. After all routes are switched, `attempts` is drained and the compatibility view is removed. No destructive change happens before the replacement code is deployed and tested.

**Bug #2 fix:** Remove the redundant `ALTER TABLE public.attempts ADD COLUMN IF NOT EXISTS user_id` on line 19 of `supabase/schema.sql`. This is a no-op in production (the `IF NOT EXISTS` guard protects it) but it is confusing and must not be carried forward into the ILAP migration files.

---

### DECISION-02: Google OAuth → Phase 0 (already implemented)

**Decision:** Google OAuth is in scope for Phase 0. It is already implemented in `app/auth/google/route.ts` and `components/AuthControl.tsx`. No deferral required.

**Action required:** Verify the Google Cloud Console project and OAuth consent screen are configured for the production Supabase URL. No code changes needed.

---

### DECISION-03: Deployment → Vercel

**Decision:** Vercel. The `.vercel/` directory confirms the app is already deployed there. No change.

**Environment variable handling:** Secrets are set in the Vercel dashboard, never in source code. `SUPABASE_SERVICE_ROLE_KEY` and `ANTHROPIC_API_KEY` are server-only variables and must never appear with a `NEXT_PUBLIC_` prefix.

---

### RISK-04: AI question generation → Teacher-reviewed

**Decision:** AI-generated questions require teacher approval before entering the shared question bank. Auto-approved generation is not acceptable for Cambridge A-level content.

**Implementation:** `questions.approved = false` on creation. Teacher sees a review queue. Admin can bulk-approve. Questions with `approved = false` are only visible to the creating teacher and their own assignments.

---

### RISK-06: Grade boundaries → Updatable with indicative display

**Decision:** Store grade boundaries as editable data per subject per year in the database. Display as "indicative grade" with a source label ("Cambridge 2026 timetable"). Never claim official Cambridge grade. Admin can update annually.

---

### RISK-07: AI Tutor teacher visibility → Optional, teacher-enabled

**Decision:** Teacher session visibility is opt-in per teacher. Students see a disclosure on first use. No session content visible to teacher unless teacher enables it in class settings.

---

### RISK-08: Mark override data model → Separate entity, never mutate

**Decision:** Teacher mark override is stored as a separate `mark_overrides` row linked to `mark_point_results.id`. The original `MarkPointResult` is never modified. Displayed score = original + accepted overrides. AI accuracy is measurable from the delta.

---

## 2. Application architecture

### 2.1 Directory structure

The existing structure is preserved and extended. No existing files are deleted or moved during Phase 0.

```
app/
  (auth)/
    login/              — Existing /login page (preserved)
    register/           — New: sign-up page
    callback/           — Existing OAuth callback (preserved)
    google/             — Existing Google OAuth route (preserved)
    onboarding/         — New: 5-step wizard (Sprint 1)
  (student)/            — New route group, auth-gated
    dashboard/
    practice/           — Extends existing /practice/[id] and /practice/custom
    assignments/
    study/
    progress/           — Extends existing /progress
    settings/
  (teacher)/            — New route group, auth-gated (teacher role)
    dashboard/
    assignments/
    classes/
    results/
    settings/
  (admin)/              — New route group, auth-gated (admin role only, Phase 3)
    dashboard/
    users/
    settings/
  api/
    mark/               — Existing marking API (preserved)
    attempts/           — Existing attempts API (preserved during migration)
    flag/               — Existing flag API (preserved)
    health/             — Existing health API (preserved)
    submissions/        — New ILAP submissions API
    questions/          — Question bank CRUD
    assignments/        — Assignment CRUD
    study/              — Study content endpoints
    users/              — User profile + enrollment
    ai/
      insights/         — AI Insights (Sonnet, separate call from marking)
      generate/         — Question generation (teacher-only, rate-limited)
      tutor/            — AI Tutor (student-only, Haiku, session-limited)

lib/
  — All existing lib files preserved verbatim
  db/                   — New: typed query helpers per domain
    subjects.ts
    questions.ts
    submissions.ts
    assignments.ts
    study.ts
    gamification.ts
  ai/
    insights.ts         — AI Insights (separate from marker.ts)
    generator.ts        — Question generation
    tutor.ts            — AI Tutor
  auth/
    middleware-helpers.ts — Role extraction, permission checks

components/
  — All existing components preserved
  ui/                   — Design system primitives
  layout/               — Navigation shell (sidebar, tab bar)
  student/              — Student-domain components
  teacher/              — Teacher-domain components
```

### 2.2 Frontend/backend boundary

- **All database reads/writes go through Next.js API routes.** No direct Supabase client calls from browser-rendered components. This preserves the existing security model (PT-04).
- **Exception for auth:** Supabase Auth cookie management uses `@supabase/ssr` server components (already in place via `lib/supabase-auth.ts`). The auth client uses `SUPABASE_ANON_KEY`, never the service role key.
- **Server Components** may call `lib/db/*.ts` helpers directly since these run server-side only.
- **Client Components** call API routes via `fetch`.

### 2.3 Role-based routing

Supabase Auth user metadata stores `role: "student" | "teacher" | "admin"`. Set at registration.

Next.js middleware (`proxy.ts` extended) reads the session and redirects:
- Unauthenticated → `/login?return=…`
- `student` role → `/` (student routes)
- `teacher` role → `/teacher/dashboard`
- `admin` role → `/admin/dashboard`
- Incomplete onboarding → `/onboarding`

Anonymous users are permitted on the existing PaperTrail routes (`/`, `/practice/*`, `/progress`, `/api/mark`, `/api/attempts`, `/api/flag`). These routes are not gated.

### 2.4 AI assessment architecture

The existing `lib/marker.ts` is preserved as-is for Phase 0. It is the marking engine for both anonymous PaperTrail practice and authenticated ILAP practice.

Extended fields (`step_by_step`, `strengths`, `weaknesses`) are **not** added to the marking call. They are generated in a separate `lib/ai/insights.ts` call using Sonnet, triggered after marking completes. This addresses RISK-01 (AI marking quality degradation).

```
Student submits answer
  → POST /api/ai/mark (Haiku, existing marker.ts)
      → Returns MarkResult with existing fields
      → Stores SubmissionAnswer + MarkResult in DB
  → POST /api/ai/insights (Sonnet, insights.ts)  [can be async / deferred]
      → Returns step_by_step, strengths, weaknesses
      → Updates MarkResult.step_by_step etc.
```

Question generation (`lib/ai/generator.ts`) is teacher-only, rate-limited to 5 req/60s/teacher, uses Haiku. All generated questions are `approved = false` until teacher reviews.

AI Tutor (`lib/ai/tutor.ts`) is student-only, Haiku, 30 messages/session, 10 sessions/day. System prompt is Socratic: guides, never answers directly. Scoped to enrolled subjects.

### 2.5 Multi-tenant data model (Phase 3 preparation)

Phase 0–2: No school tenant. `school_id` column exists on relevant tables but is nullable. Single-workspace model.

Phase 3: `schools` table created. `school_id` FK added to `profiles`, `classes`, `assignments`. RLS policies extended with tenant isolation clause (`school_id = auth.jwt() ->> 'school_id'`).

The schema design supports this without breaking Phase 0–2 data. No retroactive migration required when Phase 3 lands.

---

## 3. Authentication and authorization

### 3.1 Auth flows

| Flow | Method | Phase |
|------|--------|-------|
| Email + password | Supabase Auth | P0 |
| Google OAuth | Supabase Auth + Google | P0 (already implemented) |
| Anonymous | localStorage UUID (PT-18/19) | P0 (preserved) |
| Magic link | Supabase Auth | P1 (teacher invitation acceptance) |

### 3.2 Role model

```
profiles table:
  user_id  uuid PK → auth.users
  role     "student" | "teacher" | "admin"
  display_name  text
  avatar_url    text | null
  onboarding_complete  boolean
  ... (additional fields per DATA_AND_DOMAIN_SPEC §3.1)
```

Role is set at registration. Admin role is set by another admin or by direct database update.

### 3.3 RLS policies

All new ILAP tables use RLS. Policy design:

| Table | Student | Teacher | Service role |
|-------|---------|---------|-------------|
| submissions | SELECT own (student_id = auth.uid()) | SELECT for class students | ALL |
| mark_results | SELECT via submission ownership | SELECT via class | ALL |
| flags | INSERT/SELECT own | SELECT + UPDATE for their assignments | ALL |
| study_notes, flashcards | SELECT all | SELECT all | ALL (writes) |
| xp_events, daily_streaks, chapter_stars | SELECT own | — | ALL (writes) |
| assignments | SELECT if distributed to them | ALL own | ALL |
| profiles | SELECT/UPDATE own | SELECT for class students | ALL |

No public anon policies on any table. All anonymous writes (attempts, flags) go through API routes with service role key (existing pattern preserved).

### 3.4 Security constraint: SUPABASE_ANON_KEY

The existing `supabase-auth.ts` falls back to `SUPABASE_SERVICE_ROLE_KEY` when `SUPABASE_ANON_KEY` is not set. This is acceptable for the current purely-server-side auth check but must be corrected before Phase 0 ships:

- Set `SUPABASE_ANON_KEY` in `.env.local` and in Vercel dashboard.
- Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` for the client-side auth cookie refresh path.
- After this is fixed, `supabase-auth.ts` should use `SUPABASE_ANON_KEY` exclusively (remove the fallback).

The service role key must only appear in `lib/supabase.ts` (the server-only DB client).

---

## 4. Design system implementation

The existing PaperTrail CSS variables (`--ink`, `--paper`, `--sheet`, `--wash`, `--rule`, `--muted`, `--red`, `--red-wash`) are preserved verbatim.

New semantic tokens are added to `app/globals.css`:
- `--success`, `--warning`, `--brand`, `--gold`, `--xp`

Typography: existing font imports (Atkinson Hyperlegible, Kalam) preserved. No new fonts.

Component library: `components/ui/` contains design system primitives (Button, Card, Badge, Input, etc.) built directly with Tailwind classes — no external component library. This keeps the bundle lean and maintains design control.

KaTeX is added in P1 Sprint 3. Server-side rendering preferred.

---

## 5. Testing strategy

| Layer | Tool | Phase |
|-------|------|-------|
| Unit (rules, AI schema) | Existing `scripts/*.mts` + new Vitest tests | P0 |
| Backend integration | Existing `test-backend.mts` extended | P0 |
| DB integration | Supabase local instance or test project | P0 |
| E2E | Playwright | P0 (infrastructure); P1 (full suite) |
| AI contract | JSON schema validation on AI responses | P0 |
| Accessibility | Playwright + axe-core | P1 |
| Visual regression | Not planned for P0–P1 | P2 |

Playwright is added to `package.json` as a dev dependency in Phase 0. A test database seed script populates the test Supabase project before each E2E run.

---

## 6. Deployment architecture

**Platform:** Vercel (confirmed from `.vercel/` directory).

**Environment variable split:**

| Variable | Vercel env | NEXT_PUBLIC_ |
|----------|-----------|-------------|
| `SUPABASE_URL` | Production + Preview + Dev | No |
| `SUPABASE_ANON_KEY` | Production + Preview + Dev | No (server-only SSR auth) |
| `NEXT_PUBLIC_SUPABASE_URL` | Production + Preview + Dev | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production + Preview + Dev | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Production + Preview | **No — never NEXT_PUBLIC_** |
| `ANTHROPIC_API_KEY` | Production + Preview | **No — server-only** |
| `OPENROUTER_API_KEY` | Production + Preview | **No — server-only** |
| `ANTHROPIC_MODEL` | Production + Preview | No |

**Preview deploys:** Vercel preview deploys on every branch push. Each preview uses the same Supabase project (staging). Production uses a separate Supabase project.

**Database:** Supabase (managed Postgres). No self-hosted infrastructure. PgBouncer transaction mode for serverless routes.

---

## 7. Implementation order recommendation

The critical path from IMPLEMENTATION_ROADMAP.md is confirmed. Recommended Phase 0 sequence:

1. Git checkpoint — commit untracked docs to `ilap/thinka-rebuild` (see PHASE_3_IMPLEMENTATION_READINESS.md §1)
2. Set `SUPABASE_ANON_KEY` and `NEXT_PUBLIC_*` variables
3. Create `supabase/migrations/` directory and write Phase 0 migrations (see PHASE_3_MIGRATION_PLAN.md)
4. Extend `lib/types.ts` with ILAP types
5. Add `profiles` table + user role system
6. Add Next.js middleware role routing
7. Set up Playwright E2E infrastructure
8. Begin Sprint 1 (student onboarding → practice → results)
