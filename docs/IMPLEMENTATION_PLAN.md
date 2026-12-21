# Implementation Plan — PaperTrail AI
*Created 2026-12-21 following Phase 0 audit*

---

## Guiding principles

1. Fix before adding. Each phase must pass its acceptance criteria before the next begins.
2. No regressions. The 19 existing tests must remain green after every change.
3. No hardcoded AI responses. Demo mode stays clearly labeled; AI mode stays genuinely AI.
4. Secrets stay server-side. No env var touches the browser bundle.
5. Incremental delivery. Each milestone is independently deployable.

---

## Phase 1 — Engineering foundation

**Goal:** Stable, correctly configured foundation. Everything that is broken or misconfigured gets fixed before new features are added.

### Milestone 1.1 — Fix session refresh middleware

**Problem:** `proxy.ts` exports a named function and is never loaded by Next.js. Google auth sessions expire without refresh.

**Files to change:** `proxy.ts` → rename export, create `middleware.ts`

**Steps:**
1. The `proxy.ts` file already has the correct logic. The only change needed is:
   - Rename the export from `export async function proxy` to `export default async function middleware`
   - Either rename the file to `middleware.ts` or create a `middleware.ts` that re-exports from `proxy.ts`
2. Keep `export const config` unchanged — Next.js reads it from the same file.

**Acceptance:** Authenticated users remain signed in across page navigations. Unauthenticated users are unaffected.

---

### Milestone 1.2 — Verify model IDs

**Problem:** Default model `claude-sonnet-5-5` may not match active Anthropic model names.

**Files:** `lib/marker.ts` (line 6), `.env.local`

**Steps:**
1. Confirm valid model ID against Anthropic API documentation or by calling `GET /v1/models`.
2. Set `ANTHROPIC_MODEL=<verified-id>` in `.env.local`.
3. If the default string in `marker.ts` is wrong, update it to a confirmed model (e.g. the current Claude Sonnet).

**Acceptance:** Calling `/api/mark` with an AI key returns a real Claude response (not a 404/400 on the model).

---

### Milestone 1.3 — Rate limiting on /api/mark

**Problem:** No explicit rate limit. A single client could exhaust the AI quota.

**Files:** `app/api/mark/route.ts`

**Steps:**
1. Implement a simple per-IP sliding window in memory (or use Vercel's built-in Edge rate limiting if available).
2. Return HTTP 429 with `Retry-After` header when limit is exceeded.
3. Limit: 20 requests per minute per IP is a reasonable starting point.

**Acceptance:** Requests beyond the limit receive a clear 429 response. Normal usage is unaffected.

---

### Milestone 1.4 — Startup environment validation

**Problem:** A misconfigured deployment silently falls back to demo mode with no operator alert.

**Files:** New `lib/validate-env.ts`, called from `app/layout.tsx` or `app/api/health/route.ts`

**Steps:**
1. Create a function that checks for `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and at least one AI key.
2. Log a structured warning to `console.error` if any required var is absent (not an exception — the app still starts).
3. Reflect the missing configuration in the `/api/health` response (e.g. `config_warnings: ["SUPABASE_URL not set"]`).

**Acceptance:** Health endpoint documents missing configuration. Demo mode is still accessible.

---

### Phase 1 acceptance criteria (all must pass)

- [ ] `npm run test:rules` — 13/13 green
- [ ] `npm run test:backend` — 6/6 green
- [ ] `npx tsc --noEmit` — 0 errors
- [ ] `npm run build` — production build succeeds
- [ ] `GET /api/health` returns `{ status: "ok", mode, storage }` with accurate values
- [ ] Google sign-in session persists across page loads (manual test)

---

## Phase 2 — Genuine AI assessment

**Current state:** The Claude integration in `lib/marker.ts` is complete and working. No new AI code is needed unless model IDs require updating. This phase is primarily verification.

### Milestone 2.1 — End-to-end AI marking verification

**Steps:**
1. With a valid `ANTHROPIC_API_KEY` and confirmed model ID, submit a correct answer to a built-in question.
2. Verify the response:
   - `result.mode === "ai"` (not `"demo"`)
   - Each point has a non-empty `evidence` string
   - `score` matches expected marks for a full answer
   - `ruleAdjustments` is 0 for a clean answer
3. Submit an incorrect answer and verify marks are withheld with reasons.
4. Submit a photo and verify vision-based marking returns a result.

**Acceptance:** AI marking returns structurally valid `MarkResult` with per-point evidence and reasons. Demo mode is not used when an API key is present.

---

### Milestone 2.2 — Error handling hardening

**Current state:** Error handling exists. Verify edge cases.

**Steps:**
1. Simulate a Claude API timeout (set `ANTHROPIC_MODEL` to a non-existent model) and verify the user sees a clear error, not a 500 stack trace.
2. Verify that an empty `evidence` field on an AI response triggers the rules layer (evidence check), not a silent 0.
3. Verify that a malformed AI JSON response is caught by `parseMarkerJson` and returns HTTP 502 with a user-readable message.

**Acceptance:** All three failure modes return user-readable errors. No unhandled promise rejections. No stack traces in API responses.

---

## Phase 3 — Supabase integration

**Current state:** Schema exists in `supabase/schema.sql`. Client code is complete. Needs deployment.

### Milestone 3.1 — Deploy schema

**Steps:**
1. Open the Supabase project's SQL editor.
2. Run the contents of `supabase/schema.sql` once.
3. Verify the `attempts` and `flags` tables exist with correct columns and indexes.
4. Verify RLS is enabled with no public policies (run `SELECT * FROM pg_policies` — should return 0 rows for these tables).
5. Document exact steps in `docs/HANDOFF.md`.

**Acceptance:** `GET /api/health` returns `{ storage: "connected" }`. Submitting a question attempt creates a row in `attempts`.

---

### Milestone 3.2 — Verify data flows

**Steps:**
1. Submit an attempt and verify a row appears in `attempts` with correct `score`, `max_score`, `topic`, and `result` JSONB.
2. Flag a mark and verify a row appears in `flags` with `reviewed = false`.
3. Reload `/progress` and verify the submitted attempt appears.
4. Verify that `answer_text` is null when only a photo was submitted (no typed answer).
5. Verify that `had_photo = true` when a photo was submitted.

**Acceptance:** All five checks pass against the live Supabase project.

---

### Milestone 3.3 — Remove schema.sql duplicate

**File:** `supabase/schema.sql`, line 19

Remove the duplicate `ALTER TABLE ... ADD COLUMN user_id` since the column is already created in the `CREATE TABLE` block. Add a SQL comment explaining the idempotent pattern for future migrations.

**Acceptance:** Schema runs cleanly on a fresh Supabase project without errors or warnings.

---

## Phase 4 — Complete student workflow

**Current state:** All student workflow steps are implemented. This phase is integration testing.

### Milestone 4.1 — Workflow smoke test

Walk through the complete student journey manually:

1. Open `/` — see question list
2. Click a question — see question text with mark brackets
3. Enter a correct answer — submit
4. Verify: AI-marked result, per-point evidence, score circled
5. Click "I think this mark is wrong" on one point — verify challenge is saved (UI feedback + row in `flags`)
6. Click "See your progress" — verify the attempt appears
7. Navigate back — submit an incorrect answer to the same question
8. Verify: score is lower; lost marks show correct reasons
9. Check `/progress` again — both attempts visible; topic trend updated

**Acceptance:** All 9 steps complete without error. No decorative buttons or unreachable states.

---

### Milestone 4.2 — Photo workflow test

1. Upload a photo of handwritten working.
2. Submit.
3. Verify the result screen shows "vision marking" evidence drawn from the photo.
4. Verify `had_photo = true` in the database row.
5. Verify `answer_text = null` if no typed text was added.

**Acceptance:** Photo-based marking returns AI assessment with photo-derived evidence.

---

### Milestone 4.3 — Custom question workflow test

1. Navigate to `/practice/custom`.
2. Paste a question and mark scheme.
3. Submit a correct answer.
4. Verify: marks awarded with evidence; `questionId === "custom"`.

**Acceptance:** Custom question workflow works end-to-end in AI mode.

---

## Phase 5 — Teacher review workflow

**Current state:** `flags` table exists with `reviewed`, `teacher_agrees`, and `note` columns. No UI exists.

### Milestone 5.1 — Teacher authentication

**Problem:** Any logged-in user should not be a teacher. Teachers need a separate role or list.

**Recommended approach:** Add a `teachers` table in Supabase containing the `user_id` of approved teachers. The API checks membership before allowing access to teacher-only routes.

**Files:** `supabase/schema.sql` (add migration), new `lib/is-teacher.ts`

**Steps:**
1. Add to schema:
   ```sql
   create table if not exists public.teachers (
     user_id uuid primary key references auth.users(id) on delete cascade,
     added_at timestamptz not null default now()
   );
   alter table public.teachers enable row level security;
   -- No public policies: only service role reads this.
   ```
2. Create `lib/is-teacher.ts`:
   ```typescript
   export async function isTeacher(userId: string): Promise<boolean>
   ```
   Uses the service-role client to check `teachers` table.
3. Add a teacher user via Supabase SQL editor (manual seeding).

**Acceptance:** `isTeacher()` returns true for a seeded teacher, false for a regular student.

---

### Milestone 5.2 — Teacher dashboard page

**Route:** `/teacher`

**UI requirements:**
- Lists all unreviewed flags, most recent first
- For each flag: question topic, student's typed answer (if any), AI marks for that point, student's challenge note
- Two buttons per flag: "Accept AI mark" and "Override"
- Override opens a text field for the reason and a mark selector (0 to max)
- On submit: updates `flags.reviewed = true`, `flags.teacher_agrees`, inserts into a new `flag_reviews` table (or updates the flag row)
- Shows reviewed flags in a separate section

**Files:**
- `app/teacher/page.tsx` — teacher dashboard (server component with auth check)
- `app/api/teacher/flags/route.ts` — GET unreviewed flags
- `app/api/teacher/review/route.ts` — POST review decision

**Security requirements:**
- Every request to `/teacher*` and `/api/teacher/*` must check `isTeacher()`.
- Return HTTP 403 (not 401) for authenticated non-teachers.
- Return HTTP 401 for unauthenticated users.
- No flag data is returned to anonymous users.

**Acceptance:**
- Non-teacher authenticated user receives 403.
- Unauthenticated user is redirected to `/login`.
- Teacher can see unreviewed flags.
- Teacher can record a review decision.
- Reviewed flag disappears from the unreviewed list.

---

## Phase 6 — Quality assurance

### Milestone 6.1 — Additional unit tests

Add tests to `scripts/test-rules.mts` and `scripts/test-backend.mts` covering:

**Rules tests:**
- Maximum-mark enforcement: score never exceeds `totalMarks`
- Malformed AI response (missing `points` array): `parseMarkerJson` throws
- AI response with extra unknown fields: rules engine ignores them safely
- `schemeFromAi()` deduplicates colliding point IDs
- Follow-through flag does not affect rule enforcement (B mark rules)

**Backend tests:**
- `/api/mark` with valid image returns 200 (mock Claude)
- `/api/mark` with oversized image returns 413
- `/api/flag` without ownership returns 404
- `/api/health` with missing Supabase returns `{ storage: "off" }`

**Acceptance:** `npm run test:rules` and `npm run test:backend` pass with the new tests added.

---

### Milestone 6.2 — Playwright end-to-end tests (if environment supports it)

**Prerequisites:** Playwright installed, Chromium available in CI.

**Critical workflows to cover:**

1. **Correct answer → full marks** — navigate to question, type model answer, submit, assert score equals totalMarks.
2. **Incorrect answer → partial marks** — submit wrong answer, assert score < totalMarks, assert lost-mark reasons visible.
3. **Challenge flow** — submit answer, challenge a mark, assert UI shows "Challenge saved for review".
4. **Progress persistence** — submit two attempts, navigate to `/progress`, assert both appear.
5. **Demo mode** — start with no AI key, submit answer, assert `mode === "demo"` and banner visible.

**Files:** `e2e/` directory, `playwright.config.ts`

**Acceptance:** All 5 workflows pass in Chromium. No flaky selectors.

---

### Milestone 6.3 — Error scenario testing

Manually or via integration tests, verify:

| Scenario | Expected behaviour |
|---|---|
| Claude returns malformed JSON | HTTP 502, user sees "Marking failed" |
| Claude API key invalid | HTTP 502, user sees "Marking failed" |
| Image too large (>2.5 MB base64) | HTTP 413, user sees size error |
| Non-image file uploaded | HTTP 400, user sees format error |
| Supabase down (attempt save fails) | Marking still returns; `saveWarning` shown |
| Duplicate flag submission | Returns `{ ok: true, stored: true }` idempotently |
| Unauthorized teacher route access | HTTP 403 |
| Answer longer than 6000 chars | HTTP 400 before AI call |

---

## Phase 7 — Deployment readiness

### Milestone 7.1 — Environment variable documentation

Update `docs/HANDOFF.md` with:
- Complete list of env vars with valid values and where to get them
- Which vars are required vs optional
- How to rotate keys without downtime

### Milestone 7.2 — Supabase setup instructions

Document in `docs/HANDOFF.md`:
1. Create a Supabase project
2. Run `supabase/schema.sql` in the SQL editor
3. Enable Google OAuth in Supabase Auth settings
4. Set allowed redirect URL: `https://<your-domain>/auth/callback`
5. Copy `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_ANON_KEY`
6. Seed a teacher record if Phase 5 is deployed

### Milestone 7.3 — Vercel deployment instructions

Document in `docs/HANDOFF.md`:
1. Connect the GitHub repo to Vercel
2. Set all env vars in Vercel project settings (never commit `.env.local`)
3. Set `ANTHROPIC_API_KEY` or `OPENROUTER_API_KEY` for AI mode
4. Confirm production build succeeds (`npm run build`)
5. Test `/api/health` on the live URL

### Milestone 7.4 — Security review

Before final handoff, verify:
- [ ] `.env.local` is in `.gitignore` and not committed
- [ ] No API keys appear in `git log`
- [ ] All teacher routes return 403 for non-teachers
- [ ] RLS has no public policies (SQL check)
- [ ] `output_config` / structured JSON output validated on live API call
- [ ] Photo round-trip: submit photo, check DB row has `had_photo=true`, `answer_text=null`

---

## Implementation order and estimates

| Phase | Milestone | Effort |
|---|---|---|
| 1 | 1.1 Fix middleware | 15 min |
| 1 | 1.2 Verify model IDs | 30 min |
| 1 | 1.3 Rate limiting | 1 hr |
| 1 | 1.4 Env validation | 30 min |
| 2 | 2.1–2.2 AI verification | 1 hr |
| 3 | 3.1–3.3 Supabase | 1 hr |
| 4 | 4.1–4.3 Student workflow | 1 hr |
| 5 | 5.1 Teacher auth | 2 hr |
| 5 | 5.2 Teacher dashboard | 4 hr |
| 6 | 6.1 Unit tests | 2 hr |
| 6 | 6.2 Playwright E2E | 3 hr |
| 6 | 6.3 Error scenarios | 1 hr |
| 7 | 7.1–7.4 Deployment | 2 hr |

**Total estimated effort:** ~19 hours

---

## What must NOT be changed

- The Cambridge M/A/B marking conventions in `lib/rules.ts` and the system prompt in `lib/marker.ts`
- The demo mode behavior (keyword matching via `demoCues`)
- The photo privacy guarantee (photos never stored)
- Anonymous tracking via localStorage UUID
- The `MarkResult` and `PointResult` type shapes (downstream components depend on them)
- The 8 built-in question IDs (existing attempts reference them by ID)
