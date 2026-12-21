# Phase 1 Final Report — Thinka Reverse Engineering

**Research date:** 2026-12-21  
**Branch:** `ilap/thinka-rebuild`  
**Checkpoint commit:** `e356756`  
**Status:** Phase 1 complete. No application code was modified.

---

## Executive Summary

Phase 1 conducted a comprehensive reverse-engineering investigation of Thinka (thinka.ai), an AI-powered educational practice platform. The research produced 14 structured reference documents totalling a detailed specification of Thinka's publicly observable product.

**What was investigated:** All six major product areas — public product and positioning, teacher experience, student experience, assessment and marking engine, school administration, and navigation/design.

**What was successfully verified:** 45 distinct Thinka features documented from official sources; all 25 existing PaperTrail features mapped against Thinka equivalents; major workflows described end-to-end; pricing confirmed via App Store; school administration fully documented.

**Key access limitation:** The main marketing website (www.thinka.ai) rate-limited all requests (HTTP 429) throughout the session. Official documentation (docs.thinka.ai) was fully accessible and provided the most detailed product information. Marketing-site content was partially recovered via web search snippets.

**What remains unknown:** Live product UI details (colour, typography, exact component design), because the app requires authentication. Exact AI backend, OCR provider, and several enterprise details. See `UNKNOWN_AND_GAPS.md` for the complete list.

---

## What was investigated

### A. Public website and product discovery

The main marketing site was inaccessible (rate-limited). Key public content recovered:
- Product positioning and target audiences (teachers, students, schools).
- Pricing tiers (Free, Premium Student, Premium Teacher, School).
- Curriculum coverage (60+ curricula including GCSE, A-Level, IGCSE, IB, AP, SAT, HKDSE).
- Scale indicators (840+ schools, 65% student improvement, 29,000 hrs teacher time saved).
- Platform availability (web, iOS, Android, PWA).

### B. Teacher experience

Fully documented from official documentation:
- Assignment creation (3 methods: AI generate, upload paper, manual).
- Digital and paper-based distribution workflows.
- Print paper editor with rich-text formatting and templates.
- Reviewing submissions (per-student, per-question, per-chapter analytics).
- AI insights per assignment.
- Teacher mark override.
- Class board (gamification).
- Copy a Paper tool (similarity slider).
- Answer Key generator (triple AI verification).
- Mark Papers tool (batch OCR for up to 40 students).
- AI Assistant (class performance queries, assignment drafting).
- Mobile teacher access.
- Monthly usage limits (free and premium tiers).

### C. Student experience

Fully documented:
- Onboarding flow (curriculum, subjects, exam dates).
- Create own practice (4-step, AI-generated, unlimited).
- Five answer input methods (MC, typed, photo, canvas, paper-based).
- Instant AI marking with per-question feedback and step-by-step solutions.
- AI Insights card.
- Study tab: chapter notes, summaries, spaced-repetition flash cards.
- Full reports with average score over time, subject drill-down, chapter stars.
- Exam Ready percentage.
- Three-star chapter mastery system.
- Complete gamification: XP (detailed breakdown), daily streaks with shields, 5 badge tiers, 5 league tiers, daily missions, monthly challenges, seasonal challenges.
- Class board, study buddies, parent weekly email.
- Privacy controls.
- AI Tutor with 7 access points, natural language queries, practice generation, revision planning.

### D. Assessment and marking engine

Fully documented:
- AI marks against official rubrics for HKDSE, IGCSE, A-Level, IB.
- Per-question feedback: student answer, correct answer, step-by-step, AI comments.
- OCR for handwriting including equations (canvas, photo, teacher batch).
- Paper-based workflow end-to-end (student self-service and teacher-managed batch).
- Teacher mark override capability.
- Class results export and marked paper printing.
- Answer key triple-verification algorithm.

### E. School and administration

Fully documented:
- Three-role hierarchy: Owner, Admin, Teacher.
- Admin console: Dashboard (4 lenses), Manage Users, School Profile.
- Teacher/student management (invite, import, bulk, admin toggle).
- Class management (multi-teacher, archive, numbering shorthand).
- Data preservation policy (never-delete with archive).
- School profile (logo, name, school year, terms as date presets).
- School-wide analytics (completion rate, avg score, on-time rate, AI insights).
- Custom branded domain and PWA installation.
- Workspace switching model (one login, multiple workspaces).

### F. Navigation and design

Documented:
- Complete page inventory (marketing site, documentation site, application).
- Sidebar navigation (teacher and student).
- Mobile bottom tab navigation.
- Key UI components: progress rail, AI Insights card, chapter stars, Exam Ready ring, streak tile, flash card, similarity slider.
- Themes (light, dark, system).
- Language support (4 UI languages; tutor multilingual; notes multi-language).

Gaps: exact colour palette, typography, component pixel details — UNKNOWN without live product access.

---

## Key findings

### 1. Thinka is a full-stack learning platform; PaperTrail is a focused marking tool

Thinka covers the entire student learning lifecycle: AI question generation, practice, study materials, gamification, progress tracking, revision tools, AI tutoring, assignments, analytics, and school administration.

PaperTrail currently covers one workflow: answer a question, get it marked. This is the highest-value workflow but is narrow.

### 2. The marking workflow is philosophically similar

Both platforms:
- Accept typed and photographed handwritten answers.
- Use AI to mark against a mark scheme.
- Show per-question feedback.
- Allow students to challenge marks.
- Produce a summary and next-step advice.

PaperTrail's distinctive advantages: explicit M/A/B rules engine, quoted-evidence display per mark point, examiner-faithful visual style, no-login anonymous mode, and demo mode without an API key. These are worth preserving as differentiators.

### 3. PaperTrail lacks the features that make Thinka sticky

Thinka retains users through: gamification (streaks, XP, leagues), study materials (notes, flash cards), AI tutor, unlimited question generation, and analytics. PaperTrail has none of these. Without them, users have no reason to return after one marking session.

### 4. The teacher and school features are where Thinka generates institutional value

Thinka's school product — assignment system, batch marking, class analytics, admin console — is what drives 840+ school adoptions. PaperTrail has no equivalent and would need this to serve classrooms rather than individual students.

### 5. The question bank is the biggest immediate gap

PaperTrail has 8 questions. Thinka has unlimited AI-generated questions across 60+ curricula. Without question generation, PaperTrail cannot scale beyond those 8 questions. This is the single most impactful capability to add.

---

## Deliverables created

| File | Status |
|------|--------|
| README.md | Complete |
| PRODUCT_OVERVIEW.md | Complete |
| PAGE_INVENTORY.md | Complete |
| FEATURE_REGISTER.md | Complete (45 Thinka features) |
| TEACHER_EXPERIENCE.md | Complete |
| STUDENT_EXPERIENCE.md | Complete |
| ASSESSMENT_ENGINE.md | Complete |
| SCHOOL_ADMINISTRATION.md | Complete |
| USER_JOURNEYS.md | Complete (11 end-to-end journeys) |
| DESIGN_REFERENCE.md | Complete (UI details where available) |
| EVIDENCE_LEDGER.md | Complete (all sources catalogued) |
| PAPERTRAIL_COMPARISON.md | Complete (all 25 PT features mapped) |
| UNKNOWN_AND_GAPS.md | Complete |
| PHASE_1_FINAL_REPORT.md | This file |

---

## Recommended Phase 2 priorities

Ranked by impact on Thinka-level product parity, taking into account the ILAP competition context and existing PaperTrail strengths.

### Priority 1 — Unlimited AI question generation (TH-01)

**Why:** The biggest gap. Without question generation, PaperTrail can only mark 8 pre-written questions. With it, PaperTrail can serve any Cambridge A-Level student on any topic.

**What it requires:**
- AI prompt to generate M/A/B-style questions and mark schemes for a given topic.
- Subject and chapter selection UI.
- Difficulty selection (Easy–Master).
- Integrate generated scheme into the existing rules engine.

---

### Priority 2 — Richer results page (AI Insights + step-by-step solutions)

**Why:** The current results page is good but Thinka's is richer. Adding: AI Insights card (strengths/weaknesses/next steps), step-by-step worked solution per question, and performance-by-chapter breakdown would match Thinka's core student value proposition.

**What it requires:**
- Extend the AI prompt to return structured insights.
- Step-by-step solution added to the results display.
- Chapter/topic grouping on results.

---

### Priority 3 — Verify and stabilise Supabase + login

**Why:** PT-20 (Supabase persistence) and PT-21 (Google OAuth) are written but unverified. The progress page and mark challenge require the database. Without them, PaperTrail is a one-shot demo.

**What it requires:**
- End-to-end test with live Supabase credentials.
- Confirm attempts, flags routes work.
- Test Google OAuth flow.

---

### Priority 4 — Assignment system (teacher → student workflow)

**Why:** The assignment system is what enables classroom use. Without it, PaperTrail serves individual students only. The assignment system is the second most impactful Thinka capability after question generation.

**What it requires:**
- Teacher creates and publishes an assignment.
- Student receives and completes the assignment.
- Teacher reviews results.
- Multi-user data model (teacher/student relationship).
- Authentication required for all parties.

---

### Priority 5 — Progress/reports expansion

**Why:** The current progress page is a simple topic list. Thinka's Reports is a full analytics dashboard with time trends, subject drill-down, and chapter stars.

**What it requires:**
- Average score over time chart (exists; improve with filter).
- Subject/chapter breakdown.
- Attempt history by date.

---

### Priority 6 — Gamification foundation (streaks, XP)

**Why:** Thinka's gamification is a major driver of daily engagement and return visits. Even a minimal streak system (daily goal, streak count) would meaningfully improve return rates for ILAP judges evaluating "user engagement."

**What it requires:**
- XP earning on each attempt.
- Daily streak counter.
- Simple badge or milestone for first use.

---

### Not in Phase 2 (defer)

The following Thinka capabilities are real but not required for ILAP competition parity:

- Study notes and flash cards — high effort, low competitive differentiation for ILAP.
- Full gamification (leagues, monthly challenges, seasonal) — deferred to after core loop.
- School admin console — institutional feature, not needed for ILAP individual judging.
- Copy a Paper / Answer Key tools — teacher productivity, not core student experience.
- Parent email reports — deferred.
- Language support — deferred.

---

## Confidence assessment

| Research area | Confidence | Notes |
|---------------|-----------|-------|
| Student practice workflow | HIGH | Full guide accessed |
| Gamification | HIGH | Numerical detail in docs |
| Teacher workflows | HIGH | Full guide accessed |
| Assessment/marking engine | HIGH | Full guide accessed |
| School admin | HIGH | Full guide accessed |
| Pricing | HIGH | App Store listings confirmed |
| Design / visual | LOW | No live product access |
| Marketing copy / positioning | MEDIUM | Snippets only |
| Backend / technical stack | UNKNOWN | No technical docs |

---

## Phase 1 completion gate

Verification against Phase 1 completion criteria:

| Criterion | Status |
|-----------|--------|
| Every accessible public product area investigated | COMPLETE |
| Teacher and student experiences documented separately | COMPLETE |
| Important workflows documented | COMPLETE (11 journeys) |
| Page inventory cross-referenced with feature register | COMPLETE |
| Every existing PaperTrail feature represented in comparison | COMPLETE (all 25 features) |
| Every finding has an evidence classification | COMPLETE |
| Unknowns and inaccessible areas explicitly documented | COMPLETE |
| All 14 required deliverables exist | COMPLETE |
| No application functionality changed | CONFIRMED |

**Phase 1 is complete. Ready for Phase 2 approval.**
