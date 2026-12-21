# Engineering Audit — PaperTrail AI
*Phase 0 audit conducted 2026-12-21 · Phase 1 corrections applied 2026-12-21 · Phase 1.5 security upgrade 2026-12-21*

---

## 1. Repository overview

PaperTrail AI is a Next.js 16 (App Router) application that lets students mark their own Cambridge past-paper answers using the Anthropic Claude API or OpenRouter, with a deterministic rules layer enforcing Cambridge marking conventions. The codebase is clean, well-typed, and architecturally sound. All existing tests pass.

**Tech stack**
| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript, ES modules) |
| AI | Anthropic SDK `^1.3.0` (Claude) + OpenRouter fetch fallback |
| Database | Supabase (PostgreSQL + RLS) |
| Auth | Supabase Auth (optional Google OAuth) |
| Styling | Tailwind CSS v4 |
| Deployment target | Vercel |

---

## 2. File inventory

```
app/
  layout.tsx              Root layout — demo banner, nav, footer
  page.tsx                Home — 8 practice questions
  practice/[id]/page.tsx  Practice a built-in question
  practice/custom/page.tsx Bring-your-own-question (AI only)
  progress/page.tsx       Score history and topic breakdown
  login/page.tsx          Google sign-in page
  auth/google/route.ts    OAuth initiation
  auth/callback/route.ts  OAuth code exchange
  api/mark/route.ts       POST — AI/demo marking endpoint
  api/attempts/route.ts   GET  — progress history
  api/flag/route.ts       POST — challenge/dispute a mark
  api/health/route.ts     GET  — service status

lib/
  marker.ts       AI marking engine (Claude + OpenRouter)
  demo-marker.ts  Keyword-based fallback (no API key required)
  rules.ts        Deterministic Cambridge marking rules
  questions.ts    8 built-in Cambridge 9709 questions
  types.ts        Shared TypeScript types
  supabase.ts     Server-only DB client (service role key)
  supabase-auth.ts Auth client (anon or service key)
  auth-utils.ts   Safe redirect path validation
  client.ts       Browser helpers: anon UUID, photo resize, localStorage
  mode.ts         isDemo() — no key → demo mode
  request.ts      Size-limited JSON body parser
  parse-json.ts   Tolerant JSON extractor for open model replies

components/
  MarkingDesk.tsx  Answer submission form + photo upload
  MarkedScript.tsx Marked result display + challenge buttons
  AuthControl.tsx  Sign-in/sign-out UI

supabase/
  schema.sql      Single migration: attempts, flags, improvement view, RLS

scripts/
  test-rules.mts   13 unit tests (marking rules + demo)
  test-backend.mts  6 unit tests (validation helpers)

proxy.ts          Session refresh middleware — MISNAMED (see Bug #1)
next.config.ts    Turbopack root, 6 MB server action body limit
```

---

## 3. Test results

```
npm run test:rules    — 13/13 passed
npm run test:backend  —  6/ 6 passed
npx tsc --noEmit      — 0 errors
```

---

## 4. Working features (verified)

| Feature | Status | Notes |
|---|---|---|
| AI marking via Claude | ✅ Implemented | claude-sonnet-5-5 default; configurable via ANTHROPIC_MODEL |
| AI marking via OpenRouter | ✅ Implemented | Free Gemma models; privacy routing enabled |
| Demo mode (no key) | ✅ Implemented | Keyword matching; clearly labeled in UI |
| Photo upload + vision | ✅ Implemented | Resized to 1600px in browser; never stored |
| Deterministic rules layer | ✅ Implemented | Clamps, evidence check, A→M dependency |
| 8 built-in questions | ✅ Implemented | Cambridge 9709 Maths P1 |
| Custom question workflow | ✅ Implemented | AI mode only; pastes Q + scheme |
| Anonymous progress tracking | ✅ Implemented | UUID in localStorage |
| Authenticated progress (Google) | ✅ Implemented | Session expires without middleware (Bug #1) |
| Progress history page | ✅ Implemented | Line chart + topic breakdown |
| Challenge/flag a mark | ✅ Implemented | Backend + UI button in MarkedScript |
| /api/health endpoint | ✅ Implemented | Returns mode + storage status |
| Supabase schema | ✅ Written | Not deployed until schema.sql is run manually |
| Input validation | ✅ Thorough | Size limits, UUID checks, base64 validation |
| Error messages | ✅ User-facing | All API errors return readable messages |
| RLS on all tables | ✅ Implemented | No public policies; service role only |

---

## 5. Bugs and defects

### ~~Bug #1~~ — RETRACTED: proxy.ts is correct for Next.js 16
**Original claim:** `proxy.ts` is not loaded by Next.js as middleware.
**Corrected finding (2026-12-21 Phase 1 investigation):**

Next.js 16 introduced `proxy.ts` as the **new canonical filename**, deprecating `middleware.ts`. The build output confirms the file is correctly detected: the production build shows `ƒ Proxy (Middleware)`. The export convention `export async function proxy(request: NextRequest)` is also correct — Next.js 16's middleware template checks for `mod.proxy || mod.default`, and the named export satisfies this.

Evidence from Next.js 16 source (`dist/lib/constants.js`):
```
const MIDDLEWARE_FILENAME = 'middleware';  // deprecated
const PROXY_FILENAME = 'proxy';            // new convention
```
Evidence from build output (`dist/build/templates/middleware.js`):
```js
const handlerUserland = (isProxy ? mod.proxy : mod.middleware) || mod.default;
```
Dev bundler warns: `The "middleware" file convention is deprecated. Please use "proxy" instead.`

**No fix required. Session refresh is working correctly.**

---

### Bug #2 — LOW: Duplicate column in schema.sql
**File:** `supabase/schema.sql`, line 19
```sql
alter table public.attempts add column if not exists user_id ...
```
`user_id` is already declared in the `CREATE TABLE` on line 7. The `IF NOT EXISTS` guard prevents failure, but the line is misleading and causes a no-op on a fresh install.

**Fix:** Remove the redundant ALTER TABLE line when deploying the schema. No impact on existing deployments.

---

### Bug #3 — RETRACTED: Model IDs are valid
**Original claim:** `claude-sonnet-5-5` is unverifiable.
**Corrected finding (2026-12-21 Phase 1 investigation):**

The installed SDK (`@anthropic-ai/sdk@1.3.0`) explicitly lists `claude-sonnet-5-5` and `claude-haiku-5-5` as valid model identifiers in `resources/beta/agents/agents.d.ts`:
```typescript
export type BetaManagedAgentsModel =
  'claude-haiku-5-5' | 'claude-sonnet-5-5' | 'claude-opus-5-5' | ...
```
The `output_config: { format: { type: "json_schema", schema: ... } }` parameter in `marker.ts` is also confirmed correct against the `OutputConfig` interface in `resources/messages/messages.d.ts`.

**No fix required. Default model and structured output API are both correct.**

---

### Bug #4 — SECURITY: Known vulnerability in Next.js 16.4.3 — RESOLVED on branch `security/nextjs-upgrade`
**Original impact:** The production build emitted `SecurityFatalError` on first run. Seven CVEs affecting Next.js 16.0.0–16.4.4.

**Resolution:** Branch `security/nextjs-upgrade` upgrades `package-lock.json` to pin Next.js at **16.5.3**. `npm audit` reports 0 vulnerabilities after the upgrade. Build succeeds cleanly with no security advisory message.

**Status:** Branch ready for review and merge. See Phase 1.5 section in HANDOFF.md for exact merge commands.

---

## 6. Missing features (require implementation)

| Feature | Phase | Status |
|---|---|---|
| Teacher review dashboard UI | Phase 5 | Not started |
| Teacher role / access control | Phase 5 | Not started |
| Rate limiting on /api/mark | Phase 1 | ✅ Done (in-process, 20 req/60 s/IP) |
| Env variable validation at startup | Phase 1 | ✅ Done (health endpoint + console.error) |
| Next.js security upgrade | Phase 1.5 | ✅ Done on branch `security/nextjs-upgrade` — awaiting merge |
| Playwright end-to-end tests | Phase 6 | Not started |
| Integration tests (Supabase, Claude) | Phase 6 | Not started |
| Deployment guide | Phase 7 | Not started |
| Migration tooling (Supabase CLI) | Phase 3 | Not started |

---

## 7. Security assessment

| Area | Verdict | Notes |
|---|---|---|
| API keys in browser | ✅ Safe | All keys in server env; never serialized to client |
| Service role key exposure | ✅ Safe | Only in `lib/supabase.ts` (server import) |
| Row-level security | ✅ Enabled | No public SELECT/INSERT policies |
| Open redirect | ✅ Fixed | `safeReturnPath()` rejects external URLs |
| Prompt injection via answer | ✅ Mitigated | System prompt explicitly instructs: student answer is data, not instructions |
| Input size limits | ✅ Enforced | 6 MB body, 6000 chars answer, 2.5 MB per image |
| UUID format validation | ✅ Enforced | UUIDv4 regex in `isValidAnonId()` |
| Ownership check on flags | ✅ Enforced | Only the submitting user/anon can flag their attempt |
| Photo storage | ✅ Not stored | Only used for AI call; never persisted |
| Duplicate flag prevention | ✅ Enforced | SELECT before INSERT in /api/flag |
| Auth session refresh | ✅ Working | proxy.ts correctly loaded in Next.js 16 (Bug #1 retracted) |
| Rate limiting | ✅ Added | 20 req/60 s per IP, in-process (Phase 1) |
| `.env.local` committed | ⚠️ Check | Verify `.gitignore` excludes `.env.local`; rotate any keys if accidentally committed |

---

## 8. Architecture assessment

**Strengths**
- Clean separation: AI call → deterministic rules → MarkResult. The rules layer cannot be bypassed.
- Demo mode is a genuine fallback, not a stub; the keyword engine is well-tested.
- Anonymous tracking with localStorage fallback means the app works without Supabase.
- Server-side-only Supabase client singleton; no accidental client-side leakage.
- Input validation is thorough and returns clear user-facing messages.
- Photo resize in the browser keeps API payloads small and respects privacy.

**Weaknesses**
- No teacher portal; the `flags` table and `teacher_agrees` column are ready but no UI surfaces them.
- No startup validation of required env vars; a misconfigured deployment silently falls back to demo mode instead of alerting operators.
- Singleton pattern for the Supabase client (`let client: ... | undefined`) is correct in a long-running Node process but should be tested under serverless cold starts.
- No explicit rate limiting; depends entirely on AI provider quota enforcement.

---

## 9. Environment variables

| Variable | Required | Purpose | Server only |
|---|---|---|---|
| `ANTHROPIC_API_KEY` | Recommended | Claude API key | ✅ |
| `ANTHROPIC_MODEL` | Optional | Model override (default: `claude-sonnet-5-5`) | ✅ |
| `OPENROUTER_API_KEY` | Optional | Free open models via OpenRouter | ✅ |
| `OPENROUTER_MODELS` | Optional | Comma-separated model list | ✅ |
| `OPENROUTER_BASE_URL` | Optional | Override OpenRouter endpoint | ✅ |
| `SUPABASE_URL` | Recommended | Supabase project URL | ✅ |
| `SUPABASE_SERVICE_ROLE_KEY` | Recommended | Server admin key (never expose) | ✅ |
| `SUPABASE_ANON_KEY` | Optional | Public auth key (falls back to service key) | ✅ |
| `PAPERTRAIL_DEMO` | Optional | Force demo mode if `"1"` | No |

Without `ANTHROPIC_API_KEY` and `OPENROUTER_API_KEY` the app runs in demo mode. Without `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` progress is stored in localStorage only.
