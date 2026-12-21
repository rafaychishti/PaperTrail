# ILAP — Implementation Roadmap

This document defines the dependency-aware implementation order for all ILAP features across Phase 1 through Phase 3.

**Note:** This roadmap defines WHAT to build in what order. HOW to build it (architecture, migration strategy) is Phase 3 Architecture and Migration. No code changes are prescribed here.

*Phase 2.2 correction (2026-12-22): TH-NN references in Sections 3.1–3.6 and Section 5.1 were systematically wrong due to a renumbering divergence between the original Phase 2 blueprint and FEATURE_REGISTER.md. All sprint table and Phase 2 feature group feature IDs have been corrected to canonical FEATURE_REGISTER.md IDs. Three additional PT-NN errors (Sprint 1 photo answer PT-03→PT-04; Sprint 5 mark override PT-14→PT-15; Sprint 5 flag review PT-14 removed, PT-24 added) were corrected in the Phase 2.2 addendum. See PHASE_2_2_AUDIT_REPORT.md for the full correction table.*

---

## 1. Dependency chain overview

The critical path runs through the data model, then the assessment engine, then product features:

```
Schema migration (P0)
  └─> Authentication + user model (P0)
        └─> Subject / Chapter / Question seeding (P0)
              ├─> Practice session (P0)
              │     └─> AI marking engine (P0)
              │           └─> Results display (P0)
              │                 └─> Progress / history (P0)
              │
              ├─> Study Hub (P1)
              │     └─> Study notes + flashcards (P1)
              │           └─> Gamification (P1)
              │
              └─> Teacher assignment workflow (P1)
                    └─> Teacher results review (P1)
                          └─> AI Insights (P1)
                                └─> Reports / analytics (P1)
```

---

## 2. Phase 0 — Foundation (now — first sprint)

**Goal:** Establish the codebase foundation. No new user-facing features. Existing PaperTrail functionality must continue to work throughout.

### 2.1 Blocking tasks

| Task | Dependency | Feature IDs |
|------|-----------|-------------|
| Migrate schema: extend `attempts` → `Submission` + `MarkResult` model | None | PT-01 through PT-25 (baseline) |
| Add `user_id` FK support (fix Bug #2: remove duplicate ALTER TABLE) | Schema | PT-02 |
| Implement Next.js App Router folder structure for ILAP pages | None | ILAP-01 |
| Set up Supabase Auth: email + password | Schema | ILAP-02 |
| Implement role-based routing (student vs teacher) | Auth | ILAP-03 |
| Establish CSS variable tokens for ILAP design system | None | ILAP-01 |
| Write test database seed data | Schema | QA-01 |
| Set up Playwright E2E test infrastructure | None | QA-01 |

### 2.2 Acceptance criteria

- All existing PaperTrail tests continue to pass
- Existing anonymous practice flow continues to work
- Schema migrated without data loss on test database

---

## 3. Phase 1 — Core product (sprints 1–6, estimated 8–10 weeks)

Phase 1 delivers a complete student practice experience, teacher assignment workflow, and study content. This is the minimum viable product for the ILAP competition demo.

### 3.1 Sprint 1: Student auth + onboarding + practice setup

**Prerequisite:** Phase 0 complete.

| Feature | Feature IDs | Effort |
|---------|------------|--------|
| Student registration and sign-in | ILAP-02 | M |
| Onboarding wizard (5 steps: role → subject → exam date → goal → first practice) | ILAP-02, ILAP-01 | M |
| Subject and chapter selection model | PT-01 (extended), TH-01 | S |
| Practice setup: subject/chapter/difficulty/question count | TH-01, ILAP-01 | M |
| Practice session question display (typed answer only) | PT-01, TH-03 | M |
| Photo answer input (mobile) | PT-04, TH-04 | M |
| Submit answer → AI marking (existing `lib/marker.ts`) | PT-01, PT-05, PT-06, PT-07 | S (preserve existing) |
| Results page: score, grade, per-question script | PT-10, PT-11, TH-07, TH-08 | M |

**Sprint 1 completion criteria:** A student can register, complete onboarding, start a practice session, submit answers, and see marked results.

### 3.2 Sprint 2: History, progress, and design system

**Prerequisite:** Sprint 1 complete.

| Feature | Feature IDs | Effort |
|---------|------------|--------|
| Practice history list | PT-25, TH-17 | S |
| Progress tab: trend chart + topic breakdown | PT-17, TH-17 | M |
| Design system implementation: typography, spacing, colour tokens | ILAP-01, DESIGN_SYSTEM_SPEC | M |
| Sidebar navigation (desktop) | ILAP-01, DESIGN_SYSTEM_SPEC §5 | M |
| Bottom tab bar (mobile) | ILAP-01, DESIGN_SYSTEM_SPEC §5 | M |
| Responsive layout for all Sprint 1 pages | ILAP-01 | M |
| Mark challenge: "I think this is wrong" button | PT-14, PT-15, TH-12 | S |

**Sprint 2 completion criteria:** Navigation works on mobile and desktop. History and progress are visible. Design system is applied.

### 3.3 Sprint 3: Study Hub

**Prerequisite:** Sprint 1 complete (chapter model in place).

| Feature | Feature IDs | Effort |
|---------|------------|--------|
| Study Hub page: chapter list with star ratings | TH-13, TH-19 | M |
| Study notes: chapter notes (Markdown + KaTeX) | TH-13, TH-47 | M |
| Study summary: condensed review version | TH-14 | S |
| Flashcard system: flip animation, know/don't-know | TH-15 | M |
| KaTeX math rendering integration | INTEGRATION_REQUIREMENTS §6 | M |
| Subject chapter seed data (Mathematics 9709 P1) | None | L |
| Spaced repetition scheduling for flashcards | TH-15, DATA_AND_DOMAIN §3.18 | M |

**Sprint 3 completion criteria:** Students can browse chapters, read notes and summaries, and practise flashcards.

### 3.4 Sprint 4: Teacher onboarding + assignment creation

**Prerequisite:** Sprint 1 auth system complete.

| Feature | Feature IDs | Effort |
|---------|------------|--------|
| Teacher registration and onboarding | ILAP-02, ILAP-03 | M |
| Teacher dashboard | TH-35, ILAP-12 | M |
| Create assignment via AI generation | TH-01, TH-29 | L |
| Create assignment via manual question entry | TH-29, PT-02 | M |
| Assignment settings: title, subject, chapters, difficulty, time limit, due date | TH-29 | M |
| Distribute assignment to individual students | TH-29, TH-48 | M |
| Student invitation flow (teacher invites student) | TH-29, ILAP-02 | M |

**Sprint 4 completion criteria:** Teacher can create an AI-generated assignment and distribute it to a student.

### 3.5 Sprint 5: Teacher results review + student assignment experience

**Prerequisite:** Sprint 4 complete.

| Feature | Feature IDs | Effort |
|---------|------------|--------|
| Student Assignments tab: list + start/status | TH-29 | M |
| Student assignment submission flow | TH-29, PT-01 | S (reuse practice engine) |
| Teacher results view: Overview tab | TH-35 | M |
| Teacher results view: Students tab | TH-35 | M |
| Teacher results view: Questions tab | TH-35 | M |
| Teacher mark override / adjustment | TH-35, PT-15 | M |
| Flag review: teacher sees pending challenges | PT-15, PT-24, TH-12 | M |

**Sprint 5 completion criteria:** Teacher can see which students submitted, review per-student scripts, and override marks.

### 3.6 Sprint 6: AI Insights + gamification + reports

**Prerequisite:** Sprints 1–5 complete.

| Feature | Feature IDs | Effort |
|---------|------------|--------|
| AI Insights card (per question + per assignment) | TH-09, ILAP-04 | M |
| Step-by-step worked solution (collapsible below script) | ILAP-05 | M |
| Strengths and weaknesses in results | ILAP-04 | S |
| XP system: award logic + display | TH-21 | M |
| Daily streak: increment/break/shield logic | TH-20 | M |
| Chapter stars: earn logic + display | TH-19 | M |
| Daily missions: 3 per day, mission types | TH-24 | M |
| Student reports: Exam Ready %, subject breakdown | TH-17, TH-18, ILAP-06 | M |
| Fix Mistakes workflow (re-attempt missed marks) | TH-49, PT-25 | M |
| Dashboard: student widget grid | ILAP-01, TH-21 | M |

**Sprint 6 completion criteria:** Gamification is live. Students have a dashboard. Reports show Exam Ready%. Fix Mistakes works.

---

## 4. Phase 1 completion checklist

Before Phase 1 is declared complete:

- [ ] All P0 and P1 acceptance criteria in STUDENT_PRODUCT_SPEC.md pass
- [ ] All P0 and P1 acceptance criteria in TEACHER_PRODUCT_SPEC.md pass
- [ ] All P0 and P1 acceptance criteria in ASSESSMENT_ENGINE_SPEC.md pass
- [ ] All QA track requirements in QA_AND_ACCEPTANCE_FRAMEWORK.md §8 pass
- [ ] Mobile layout verified for all pages (375px breakpoint)
- [ ] Desktop layout verified for all pages (1280px)
- [ ] WCAG 2.1 AA verified for student practice flow
- [ ] Demo mode works with no API keys

---

## 5. Phase 2 — Enhanced features (estimated 6–8 weeks after Phase 1)

Phase 2 adds power features that enhance the product but are not needed for the initial demo.

### 5.1 P2 feature groups

| Group | Features | Feature IDs |
|-------|---------|------------|
| Batch paper marking | Mark Papers tool, teacher uploads, OCR extraction, batch AI mark | TH-30, TH-06 |
| Advanced teacher tools | Answer key generation, copy-a-paper, print editor | TH-32, TH-33, TH-31 |
| AI Tutor | Conversational study assistant (Socratic mode) | TH-16, ILAP-08 |
| League tables | Class board, top rankings, privacy controls | TH-23, TH-27 |
| Badges system | Full badge catalogue; award animations | TH-22 |
| Canvas drawing | In-browser answer canvas for diagrams | TH-05 |
| Bookmarks | Save questions, notes, flashcards | TH-44 |
| Email notifications | Invitation emails, assignment notifications | INTEGRATION_REQUIREMENTS §7 |
| Teacher AI assistant | AI suggestions in assignment creation | TH-34 |
| Dark theme | Full dark mode implementation | DESIGN_SYSTEM_SPEC §2.3 |

### 5.2 P2 priority order

P2 features are not strictly sequential; most can be developed in parallel. Ordering by user impact:

1. AI Tutor (high student engagement value; differentiator)
2. Batch paper marking (high teacher value; major Thinka feature)
3. League tables + badges (gamification completion)
4. Canvas drawing (accessibility for diagram-heavy subjects)
5. Advanced teacher tools (quality of life; not blocking)
6. Bookmarks (quality of life)
7. Email notifications (operational need for real school use)
8. Dark theme (accessibility/preference)

---

## 6. Phase 3 — School admin + multi-workspace (estimated 4–6 weeks after Phase 2)

Phase 3 is gated on Phase 2 completion and is not required for the ILAP competition demo.

| Feature group | Feature IDs |
|--------------|-------------|
| School workspace model | TH-36, TH-37, TH-38, TH-39, TH-41 |
| Teacher management (invite, import, bulk, archive) | TH-37, SCHOOL_ADMIN_SPEC §2 |
| Student management (invite, import, bulk, archive) | TH-37, SCHOOL_ADMIN_SPEC §3 |
| Class management | TH-37, SCHOOL_ADMIN_SPEC §4 |
| School profile settings | TH-38, SCHOOL_ADMIN_SPEC §5 |
| School-wide analytics dashboard (4 lenses) | TH-36, SCHOOL_ADMIN_SPEC §6 |
| Workspace switching | TH-41, SCHOOL_ADMIN_SPEC §9 |

---

## 6b. Phase 4+ — Deferred Thinka features (retained in final scope)

Phase 4 is not planned yet. These features are retained in product scope and will be prioritised once Phase 3 ships and usage data justifies the investment.

| Feature | TH ID | Prerequisite |
|---------|-------|-------------|
| Chapter Video Lessons | TH-46 | Content production partnerships confirmed; video CDN selected |
| Native iOS and Android Apps | TH-43 | PWA metrics reviewed; App Store accounts obtained |
| Custom School Domain + Branded PWA | TH-39 | Phase 3 school workspace in production; enterprise customer requesting |
| Study Buddy System | TH-26 | Gamification fully validated; social privacy framework drafted |
| Parent Weekly Email Report | TH-28 | Email infrastructure deployed; school consent framework live |

---

## 7. Blocking decisions

These decisions must be resolved before development begins. They are documented in detail in RISKS_AND_OPEN_DECISIONS.md.

*Phase 2.1 correction: Risk IDs corrected to match RISKS_AND_OPEN_DECISIONS.md. See PHASE_2_1_DISCREPANCY_REPORT.md D-05.*

| Decision | Blocks | Priority |
|----------|--------|---------|
| DECISION-01: Schema migration strategy (Option A vs B) | Phase 0 | Critical |
| DECISION-02: Google OAuth for Phase 0, or defer to Phase 1? | Phase 0 | High |
| RISK-04: Teacher-reviewed vs auto-approved AI question generation | Sprint 4 | High |
| RISK-03: OCR accuracy for handwritten mathematical working (proof-of-concept spike required) | Phase 2 | Medium |
| RISK-07: AI Tutor Socratic guardrail implementation and teacher session visibility | Phase 2 | Medium |

---

## 8. Feature size estimates

**Size key:** XS (<1 day), S (1–2 days), M (3–5 days), L (1–2 weeks), XL (>2 weeks)

This is a rough sizing for planning only. Actual estimates must be done per sprint.

| Phase | Features | Estimated size |
|-------|---------|---------------|
| Phase 0 | Foundation + auth + schema | L–XL |
| Phase 1 Sprint 1 | Practice flow end-to-end | XL |
| Phase 1 Sprint 2 | Navigation + history + design | L |
| Phase 1 Sprint 3 | Study Hub + KaTeX | L |
| Phase 1 Sprint 4 | Teacher assignment creation | L |
| Phase 1 Sprint 5 | Teacher results review | L |
| Phase 1 Sprint 6 | AI Insights + gamification + reports | XL |
| Phase 2 | All P2 features | XL (parallel) |
| Phase 3 | School admin | XL |

**Total estimated duration:** 20–28 weeks from Phase 0 to Phase 3 completion (assuming 1 developer working full-time).

---

## 9. Items deferred beyond Phase 3

*Phase 2.1 correction: Several of the previous EXCL items were confirmed Thinka features and have been reclassified to DEFER. See PHASE_2_1_DISCREPANCY_REPORT.md D-04 and D-06. Only non-Thinka scope items remain as true exclusions.*

The following Thinka features (TH-NN) are retained in final product scope but deferred to Phase 4+. They are NOT excluded from ILAP:

| Thinka Feature | TH ID | Phase 4+ prerequisite |
|----------------|-------|----------------------|
| Chapter Video Lessons | TH-46 | Content production partnerships; video hosting infrastructure |
| Native iOS and Android Apps | TH-43 | PWA validated; distribution data shows native app required |
| Custom School Domain and PWA | TH-39 | Phase 3 school workspace complete; enterprise customer demand |
| Study Buddy System | TH-26 | Gamification validated; privacy/GDPR framework in place |
| Parent Weekly Email Report | TH-28 | School workspace consent framework; email infrastructure |

The following are true scope exclusions (not Thinka features; different product strategy required):

| Item | Reference | Reason |
|------|-----------|--------|
| Language test modules (IELTS, TOEFL, TOEIC) | EXCL-01 | Different marking conventions; not A-level subjects |
| Professional exam support (CFA, FRM, CPA, ACCA) | EXCL-02 | Post-graduate scope; separate product required |

These exclusions will not be revisited without an explicit product strategy change.

**Phase 4+ deferred items will be revisited after Phase 3 ships and usage data is available.**
