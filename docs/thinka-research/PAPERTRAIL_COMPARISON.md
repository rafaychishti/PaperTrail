# PaperTrail vs Thinka — Comparison Matrix

Mapping of all 25 existing PaperTrail features against Thinka capabilities.

The 25-feature register is derived from the Phase 0 forensic audit of the PaperTrail codebase. Each PaperTrail feature is cross-referenced against the Thinka Feature Register (FEATURE_REGISTER.md).

**Important:** This matrix records what exists and what differs. It does not modify PaperTrail feature statuses. No existing PaperTrail feature is discarded because Thinka lacks an equivalent.

---

## Feature comparison table

| PT-ID | PaperTrail Feature | PT Status | Thinka Equivalent | Gap / Difference | Must Preserve | Needs Improvement | New Required |
|-------|-------------------|-----------|------------------|-----------------|---------------|-------------------|--------------|
| PT-01 | Pre-built question bank (8 Cambridge 9709 P1 questions) | VERIFIED | TH-01 (AI-generated, unlimited) | PT: static 8 questions; Thinka: unlimited AI-generated per session. Major gap in question volume. | Yes — built-in demo questions useful for ILAP judges | Yes — need AI-generated questions on demand | AI question generation engine |
| PT-02 | Custom question mode (paste own question + mark scheme) | VERIFIED | TH-45 (upload paper) + TH-29 (manual) | PT: paste text; Thinka: upload PDF/Word or write manually. Direction is similar; PT text-paste is simpler but less powerful. | Yes — paste-your-own is core ILAP differentiator | Yes — extend to support file upload | File upload question ingestion |
| PT-03 | Text answer input (textarea, up to 6000 chars) | VERIFIED | TH-03 (typed answer in rich-text editor) | PT: plain textarea; Thinka: rich-text editor with math formula tool. | Yes | Yes — add math formula input | Rich-text editor with math support |
| PT-04 | Photo upload (up to 2 images, browser-resized to 1600px) | VERIFIED | TH-04 (photo upload) + TH-06 (paper-based) | PT: 2 photos, browser-resized; Thinka: unlimited photos per session, batch processing. Very similar. | Yes | Yes — extend to multi-page batch | Multi-page photo batch processing |
| PT-05 | Demo mode (keyword-based marking without AI) | VERIFIED | None (Thinka always uses AI; free tier has daily limits) | PT: fully offline demo mode; Thinka: no equivalent. Important for ILAP judges without API key. | Yes — keep for reliability and demos | No | None |
| PT-06 | AI marking via Claude (Anthropic API) | VERIFIED | TH-07 (AI marking, rubric-aligned) | PT: Claude via Anthropic SDK; Thinka: proprietary AI (rubric-aligned). Both use AI. | Yes | Yes — improve prompt quality and rubric calibration | Better rubric calibration |
| PT-07 | AI marking via OpenRouter (Gemma models) | VERIFIED | None (Thinka: proprietary backend, no open-model fallback visible) | PT: free tier via OpenRouter; Thinka: no such fallback. Keeps PaperTrail free to run. | Yes | No — keep as cost-free option | None |
| PT-08 | Mark scheme parsing (M/A/B point types) | VERIFIED | TH-07 (AI marks against official rubrics; scheme embedded) | PT: explicit M/A/B parsing; Thinka: implicit rubric alignment. PT approach more transparent for Cambridge marking conventions. | Yes — M/A/B logic is core ILAP claim | Yes — more robust parsing | None |
| PT-09 | Rules engine (clamp, evidence required, A-mark dependency, follow-through) | VERIFIED | TH-07 + TH-08 (AI applies rubric rules) | PT: deterministic rule layer on top of AI; Thinka: rules embedded in AI prompt/rubric. PT rules engine is a differentiator for reliability. | Yes — safety layer is a key ILAP claim | Yes — extend to handle more Cambridge conventions | None |
| PT-10 | Marked script display (evidence, reason, rule adjustments per point) | VERIFIED | TH-08 (per-question feedback) | PT: shows exact working quoted as evidence per mark point; Thinka: shows correct answer, step-by-step, AI comments. PT is more examiner-faithful (quoted evidence is unique). | Yes — examiner-style is core visual identity | Yes — add step-by-step solutions | Step-by-step worked solution |
| PT-11 | Score display (circled examiner-style score) | VERIFIED | TH-07 (grade + score shown) | PT: distinctive handwritten circled score aesthetic; Thinka: clean digital grade display. | Yes — visual signature of PaperTrail | No | None |
| PT-12 | Summary narrative (AI-generated) | VERIFIED | TH-09 (AI Insights card) | PT: 2–3 sentence summary; Thinka: "AI Insights" card with strengths/weaknesses/next steps. Thinka is richer. | Yes | Yes — expand to insights format | AI Insights card pattern |
| PT-13 | Next step advice (AI-generated, one concrete action) | VERIFIED | TH-09 (AI Insights, suggested actions) | PT: single next-step sentence; Thinka: suggested actions ("Fix mistakes," "Try harder," "New Practice"). Similar intent, Thinka more interactive. | Yes | Yes — make next step actionable with links | Actionable next steps |
| PT-14 | Confidence indicator (high/medium/low) | VERIFIED | UNKNOWN | Thinka does not appear to surface a confidence score to students. PT's confidence indicator is a unique feature for transparency. | Yes — unique transparency feature | No | None |
| PT-15 | Mark challenge ("I think this mark is wrong" flag) | VERIFIED | TH-12 (faulty question flag + teacher override) | PT: student flags a specific mark point; Thinka: student reports faulty question (AI reviews), teacher can override. PT is more granular (per mark point). | Yes — granular challenge is unique | Yes — add teacher review workflow | Teacher mark review workflow |
| PT-16 | Progress tracking by topic (latest vs first score) | VERIFIED | TH-17 (Reports, chapter breakdown) | PT: simple topic list with first/latest %; Thinka: full analytics dashboard with time trends, subject/chapter drill-down, stars. Thinka is significantly richer. | Yes | Yes — expand to full analytics | Full reports + chapter analytics |
| PT-17 | Score trend chart (SVG line chart across attempts) | VERIFIED | TH-17 (average score over time chart) | PT: basic SVG line chart; Thinka: polished chart with filter options. Same intent. | Yes | Yes — improve chart with filters | Filter options for time range |
| PT-18 | Anonymous browser ID (no login required) | VERIFIED | None (Thinka requires sign-up/sign-in) | PT: works without any account; Thinka: requires a free account. PT's no-account approach is simpler but limits personalisation. | Yes — no-barrier entry for ILAP demos | No — keep as quick-start | None |
| PT-19 | Local storage fallback for progress | VERIFIED | None (Thinka: cloud-based only) | PT: works offline; Thinka: requires connectivity. | Yes — reliability feature | No | None |
| PT-20 | Supabase database persistence | VERIFIED (schema written, connectivity unverified) | No specific TH feature ID (Thinka uses cloud-based backend; not a named user-facing feature — TH-36/TH-37 cover school analytics and user management, not cloud storage architecture) | PT: Supabase attempt log; Thinka: full cloud storage. PT needs Supabase working. | Yes | Yes — verify and stabilise | Cloud persistence verified |
| PT-21 | Google OAuth login | VERIFIED (routes written) | TH-41 (workspace login) | PT: Google OAuth for optional login; Thinka: email/OAuth login to personal + school accounts. PT login written but minimally integrated. | Yes | Yes — integrate login into progress fully | Multi-workspace auth model |
| PT-22 | Rate limiting (20 req/60s per IP, in-process) | VERIFIED | UNKNOWN (Thinka uses server-side limits) | PT: in-process rate limiter; Thinka: server-enforced. Both protect the AI endpoint. | Yes | No — adequate for ILAP | None |
| PT-23 | Health API endpoint | VERIFIED | UNKNOWN (Thinka: internal; not documented) | PT: /api/health for ops; Thinka: standard SaaS infra assumed. Keep for ILAP monitoring. | Yes | No | None |
| PT-24 | Flag API endpoint (mark challenges stored) | VERIFIED | TH-12 (question reporting) | PT: flags stored in Supabase; Thinka: flags reviewed by AI + teacher. Similar concept, different resolution. | Yes | Yes — add review resolution loop | Flag resolution workflow |
| PT-25 | Attempts API endpoint (progress history) | VERIFIED | TH-17 (reports + history) | PT: /api/attempts serves progress page; Thinka: full reports API. Keep but extend. | Yes | Yes — richer data model | Extended analytics API |

---

## Summary

### Features PaperTrail has that Thinka does not

| PT Feature | Significance |
|-----------|-------------|
| PT-05 Demo mode (keyword marking) | Allows ILAP demos without API key; important for judges |
| PT-07 OpenRouter / free model fallback | Keeps platform free to run |
| PT-08/09 Explicit M/A/B rules engine | Cambridge-specific marking conventions, deterministic safety layer |
| PT-10 Quoted-evidence per mark point | Examiner-faithful display unique to PaperTrail |
| PT-11 Circled examiner-style score | Distinctive visual identity |
| PT-14 Confidence indicator | Unique transparency mechanism |
| PT-18 No-login anonymous mode | Zero-friction entry point |
| PT-19 Local storage fallback | Works offline / without database |

### Features Thinka has that PaperTrail lacks (Phase 2+ priorities)

| Thinka Feature | Priority | Rationale |
|---------------|----------|-----------|
| TH-01 Unlimited AI-generated questions | HIGH | Core user value; without it, PaperTrail has only 8 questions |
| TH-09 AI Insights card (strengths/weaknesses/next steps) | HIGH | Richer than current summary |
| TH-13/14/15 Study notes, summaries, flash cards | MEDIUM | Full revision platform |
| TH-16 AI Tutor | MEDIUM | Personalised learning |
| TH-17 Full reports with charts and filters | HIGH | Richer than current progress page |
| TH-19 Chapter stars / mastery tracking | MEDIUM | Motivational progress model |
| TH-20/21/22/23/24/25 Gamification (streaks, XP, badges, leagues) | MEDIUM | Engagement and retention |
| TH-29 Assignment system (teacher creates, students complete) | HIGH | Multi-user classroom use |
| TH-30 Teacher batch paper marking | HIGH | Core teacher time-saving feature |
| TH-31 Print paper editor | MEDIUM | Professional teacher tools |
| TH-32 Answer key generation | MEDIUM | Teacher productivity |
| TH-33 Copy a paper | MEDIUM | Teacher productivity |
| TH-35/36 Class/school analytics | HIGH (school version) | Institutional value |
| TH-37/38/39 School admin, custom domain | LOW (Phase 3+) | Enterprise features |
| TH-40 Exam calendar | LOW | Useful but not core |
| TH-46 Chapter video lessons | LOW (Phase 3+) | High content-production effort; outside ILAP scope |
| TH-47 Highlight Notes | MEDIUM | Student study aid; implementable as text highlighting within study content |
| TH-48 Share via Link | MEDIUM | Useful for sharing assignments and practices; teacher-side confirmed, student-side INFERRED |
| TH-49 Fix Mistakes workflow | HIGH | Core engagement driver: streak mechanic, +5 XP per corrected mistake, daily activity requirement |

### Features both products share (parity areas)

| Area | PaperTrail | Thinka |
|------|-----------|--------|
| AI marking of written answers | ✓ | ✓ |
| Photo of handwritten work | ✓ | ✓ |
| Per-question feedback | ✓ | ✓ |
| Mark challenge / flag | ✓ | ✓ |
| Progress tracking | Basic | Full |
| Custom question paste | ✓ | Richer (file upload) |
| Score display | ✓ | ✓ |

---

## Research confidence for comparison

Each comparison entry is DOCUMENTED where the PaperTrail feature is confirmed in source code and the Thinka equivalent is confirmed in official documentation. Gaps marked UNKNOWN represent areas where additional research or live product access would improve confidence.
