# ILAP — Integration Requirements

This document defines all external service dependencies, API integrations, and third-party library requirements for ILAP.

---

## 1. Integration inventory

| Integration | Type | Phase | Purpose | Blocking |
|------------|------|-------|---------|---------|
| Supabase | BaaS (DB + Auth) | P0 | Database, authentication, RLS | Yes |
| Anthropic Claude API | AI | P0 | Primary AI marking engine | No (demo mode fallback) |
| OpenRouter | AI | P0 | Fallback AI provider (Gemma) | No |
| Google OAuth | Auth | P0 | Social sign-in | No (email/password fallback) |
| KaTeX | Library | P1 | Math rendering in study content | No |
| Resend / Postmark | Email | P2 | Invitation emails, notifications | No |
| OCR Service | AI/Vision | P2 | Batch paper scanning (Mark Papers) | No |
| PWA / Service Worker | Browser API | P3 | Offline capability, installability | No |

---

## 2. Supabase

**Basis:** Existing PaperTrail integration (observed in codebase).

### 2.1 Services used

| Service | Usage |
|---------|-------|
| PostgreSQL database | All persistent data storage |
| Row-Level Security (RLS) | Data access control per user/role |
| Supabase Auth | User account management, session tokens |
| Storage (optional, P2+) | Teacher-uploaded question paper images |

### 2.2 Access pattern (PT-04 security constraint preserved)

- **Service role key:** Server-side only (Next.js API routes). Never exposed to browser.
- **Anon key:** Read-only browser access where needed. No write permissions via anon key.
- All database writes go through Next.js API routes with server-side validation.

### 2.3 Authentication flows

| Flow | Method | Notes |
|------|--------|-------|
| Email + password | Supabase Auth | Primary sign-in method |
| Google OAuth | Supabase Auth + Google | Supplementary; requires Google console config |
| Magic link | Supabase Auth | Optional; for teacher invitation acceptance |
| Anonymous | localStorage UUID | PT-18/19 preserved; no Supabase Auth session |

### 2.4 Environment variables

| Variable | Purpose | Server-only |
|----------|---------|-------------|
| `SUPABASE_URL` | Project URL | No (safe to expose) |
| `SUPABASE_ANON_KEY` | Public anon key | No (safe to expose) |
| `SUPABASE_SERVICE_ROLE_KEY` | Admin key | **Yes — never client-side** |

### 2.5 Connection requirements

- **Connection pooling:** PgBouncer (transaction mode) for serverless Next.js API routes.
- **Direct connection:** Not required for P0–P2 (serverless compatible).
- **Region:** Closest to target user base (UK — `eu-west-2` preferred).

### 2.6 RLS policy requirements

| Table | Policy |
|-------|--------|
| attempts / Submission | Student can read own rows; teacher can read class students' rows; service role can write |
| flags / Flag | Student can insert/read own rows; teacher can read + update flags for their assignments |
| Study content (notes, flashcards) | Anyone authenticated can read; service role only for writes |
| Gamification (XP, streaks, stars) | Student can read own; service role writes |
| Teacher-only data (assignments) | Teacher can CRUD own; students can read where distributed |

---

## 3. Anthropic Claude API

**Basis:** Existing `lib/marker.ts` integration (observed).

### 3.1 Usage

- **Primary AI marking engine** for all student answer evaluations.
- Structured JSON output via `response_format: { type: "json_object" }`.
- System prompt preserved from PaperTrail with additions for ILAP P1 fields.

### 3.2 Model selection

| Model | Use case | Notes |
|-------|----------|-------|
| `claude-haiku-4-5-20251001` | Per-question marking (P0) | Current default; fast and cost-effective |
| `claude-sonnet-4-6` | AI Insights generation (P1) | Higher quality narrative summaries |
| `claude-haiku-4-5-20251001` | AI Tutor responses (P1) | Latency-sensitive conversational use |
| `claude-haiku-4-5-20251001` | Question generation (P1) | Batch generation; cost sensitive |

**Note:** Model selection must be configurable via environment variable to allow upgrades without code changes.

### 3.3 Environment variables

| Variable | Purpose | Server-only |
|----------|---------|-------------|
| `ANTHROPIC_API_KEY` | Claude API authentication | **Yes** |
| `AI_MODEL` | Override default model | Yes |

### 3.4 Rate limiting and quotas

- PaperTrail's existing rate limiter (20 req/60s/IP) preserved for the marking endpoint.
- For question generation (teacher-side, P1): separate rate limit (5 req/60s/teacher).
- For AI Tutor (P1): per-student session rate limit (30 messages/session, 10 sessions/day).

### 3.5 Error handling

| Error | Behaviour |
|-------|-----------|
| API key missing or invalid | Fall back to demo mode (PT-05); do not surface API error to student |
| Rate limit exceeded (429) | Retry with exponential backoff (3 attempts); then demo mode fallback |
| Model unavailable | Fall back to OpenRouter (PT-07) |
| Malformed JSON response | Re-prompt once; on second failure, return structured error result |
| Timeout (>30s) | Cancel request; return timeout error; offer retry |

### 3.6 Cost estimation (informational)

| Operation | Approx. tokens | Model | Cost per request |
|-----------|---------------|-------|-----------------|
| Mark one answer (8 mark points) | ~2,000 in + 800 out | Haiku | ~$0.001 |
| AI Insights (full submission) | ~3,000 in + 500 out | Sonnet | ~$0.02 |
| Generate 10 questions | ~1,500 in + 2,000 out | Haiku | ~$0.003 |
| AI Tutor message | ~2,000 in + 400 out | Haiku | ~$0.001 |

---

## 4. OpenRouter (Gemma fallback)

**Basis:** Existing `lib/marker.ts` OpenRouter integration (PT-07, observed).

### 4.1 Usage

- Fallback when Anthropic API is unavailable.
- Same structured JSON output schema.
- Current model: `google/gemma-3-27b-it`.

### 4.2 Environment variables

| Variable | Purpose | Server-only |
|----------|---------|-------------|
| `OPENROUTER_API_KEY` | OpenRouter authentication | **Yes** |
| `OPENROUTER_MODEL` | Model override | Yes |

### 4.3 Fallback chain

```
Anthropic Claude API
  → (on error) OpenRouter (Gemma)
    → (on error) Demo mode (PT-05)
```

### 4.4 Limitations when using OpenRouter

- OpenRouter does not guarantee the same structured JSON compliance as Claude.
- Response schema validation required before persisting results.
- Some ILAP P1 fields (step_by_step_solution, strengths, weaknesses) may require schema defaults if Gemma omits them.

---

## 5. Google OAuth

### 5.1 Usage

- Supplementary sign-in option alongside email/password.
- Configured via Supabase Auth OAuth providers.
- Required scopes: `email`, `profile` (openid).

### 5.2 Configuration requirements

| Item | Required for |
|------|-------------|
| Google Cloud Console project | OAuth 2.0 client credentials |
| Authorised redirect URIs | `{SUPABASE_URL}/auth/v1/callback` |
| OAuth consent screen | App name, logo, privacy policy URL |

### 5.3 Environment variables

| Variable | Notes |
|----------|-------|
| `GOOGLE_CLIENT_ID` | Configured in Supabase dashboard (not .env) |
| `GOOGLE_CLIENT_SECRET` | Configured in Supabase dashboard (not .env) |

---

## 6. KaTeX (math rendering)

**Basis:** ILAP design decision (see DESIGN_SYSTEM_SPEC.md §3.2).

### 6.1 Usage

- Required for: study notes, summaries, flashcards, question text, mark scheme, results, AI Tutor messages.
- Render mode: **server-side** (preferred; avoids layout shift) with client-side hydration fallback.
- Syntax: `$...$` inline, `$$...$$` display math.

### 6.2 Package

```
katex: ^0.16.x
```

### 6.3 Accessibility

- KaTeX renders with MathML fallback by default.
- `aria-hidden` on decorative math elements.
- Screen reader annotation via MathML (WCAG 2.1 requirement from DESIGN_SYSTEM_SPEC.md §14).

### 6.4 Scope (P1 implementation)

| Content type | Phase | Notes |
|-------------|-------|-------|
| Study notes | P1 | Markdown with embedded math |
| Flashcards (front/back) | P1 | Inline math in question/answer |
| Question prompt | P1 | Display math for equations |
| Mark scheme | P1 | Display per mark point |
| SubmissionAnswer (typed) | P1 | Student input preview |
| AI Tutor messages | P1 | AI may return math notation |

---

## 7. Email service (P2)

### 7.1 Usage

| Email type | Trigger |
|-----------|---------|
| Teacher invitation | Teacher invites student by email |
| Student assignment notification | Teacher publishes assignment to class |
| Assignment due reminder | 24h before due date (optional) |
| Welcome email | On first sign-up |
| Password reset | Standard Supabase Auth flow (built-in) |

### 7.2 Provider options

| Provider | Notes |
|---------|-------|
| Resend | Developer-friendly; generous free tier; recommended |
| Postmark | High deliverability; good for transactional |
| Supabase built-in SMTP | For password reset only; not suitable for custom templates |

### 7.3 Environment variables (P2)

| Variable | Purpose |
|----------|---------|
| `EMAIL_API_KEY` | Resend or Postmark API key |
| `EMAIL_FROM` | Sender address (e.g. `noreply@ilap.app`) |

---

## 8. OCR service (P2)

### 8.1 Usage

- Required for: Batch Paper Marking (TH-15, TH-16) — teacher uploads scanned paper answer sheets; OCR extracts per-student, per-question answer text.
- Phase 2 feature; not required for P0/P1.

### 8.2 Provider options

| Provider | Notes |
|---------|-------|
| Google Cloud Vision API | High accuracy; good handwriting support |
| AWS Textract | Structured document extraction; good for form-style papers |
| Azure Computer Vision | Comparable to Google; good UK data residency options |
| Claude vision | Use Claude's vision capability directly on answer images |

**Recommendation:** Use Claude's vision capability (Anthropic API) for handwriting OCR to avoid adding a third provider dependency. Evaluate accuracy against Cambridge-style handwritten working in Phase 2 spike.

### 8.3 Requirements

- Must handle handwritten mathematical working.
- Must segment answer areas per question (requires template/column approach).
- Output: structured text per (student, question) pair.
- Never store the uploaded scan beyond the OCR extraction operation (PT-04 principle extended to teacher uploads).

### 8.4 Environment variables (P2)

| Variable | Purpose |
|----------|---------|
| `OCR_PROVIDER` | "claude" | "vision" | "textract" |
| `GOOGLE_VISION_KEY` | If using Google Vision |

---

## 9. Progressive Web App (P3)

### 9.1 Requirements

- Next.js App Router PWA setup (`next-pwa` or custom service worker).
- Web App Manifest with ILAP icons, name, theme colour.
- Offline fallback page for no-network state.
- Push notification permission request (optional, for assignment reminders).

### 9.2 iOS/Android install

- "Add to Home Screen" prompt on mobile.
- Required manifest fields: `name`, `short_name`, `icons` (192px + 512px), `start_url`, `display: standalone`, `theme_color`, `background_color`.

### 9.3 Custom domain (EXCL-04 — deferred)

- School-branded subdomain (e.g. `eton.ilap.app`) is EXCL-04 and not in P1–P2 scope.
- When implemented: DNS CNAME record + Vercel custom domain + branded manifest per subdomain.

---

## 10. Analytics and monitoring (informational, P2+)

Not required for P0/P1. Noted here for future reference.

| Tool | Purpose |
|------|---------|
| Vercel Analytics | Page performance, Web Vitals |
| Sentry | Error tracking and alerting |
| PostHog / Plausible | Product analytics (privacy-first) |

---

## 11. Environment variable summary

| Variable | Phase | Server-only | Required |
|----------|-------|-------------|---------|
| `SUPABASE_URL` | P0 | No | Yes |
| `SUPABASE_ANON_KEY` | P0 | No | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | P0 | Yes | Yes |
| `ANTHROPIC_API_KEY` | P0 | Yes | No (demo mode fallback) |
| `OPENROUTER_API_KEY` | P0 | Yes | No (Claude fallback) |
| `AI_MODEL` | P0 | Yes | No (defaults to Haiku) |
| `OPENROUTER_MODEL` | P0 | Yes | No (defaults to Gemma) |
| `EMAIL_API_KEY` | P2 | Yes | No (P2+) |
| `EMAIL_FROM` | P2 | Yes | No (P2+) |
| `OCR_PROVIDER` | P2 | Yes | No (P2+) |
| `NEXT_PUBLIC_SUPABASE_URL` | P0 | No | Yes (client-side Supabase) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | P0 | No | Yes (client-side Supabase) |

**Security note:** `SUPABASE_SERVICE_ROLE_KEY` and `ANTHROPIC_API_KEY` must never appear in `NEXT_PUBLIC_` variables. Any route that exposes these to the browser is a critical security vulnerability.

---

## 12. Integration testing requirements

| Integration | Test approach |
|------------|--------------|
| Supabase DB | Integration tests with test database or local Supabase instance |
| AI marking (Claude) | Unit tests against mocked responses; contract tests for JSON schema |
| AI marking (OpenRouter) | Unit tests against mocked responses; schema validation test |
| Demo mode | Unit tests (keyword matching logic) |
| Google OAuth | Manual smoke test in staging; not unit testable |
| KaTeX | Snapshot tests for rendered output; visual regression test |
| OCR (P2) | Integration test with sample handwritten answer scans |
