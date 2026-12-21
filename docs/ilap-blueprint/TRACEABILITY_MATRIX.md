# ILAP — Traceability Matrix

This document cross-references all feature IDs (PT-XX, TH-XX, ILAP-XX, EXCL-XX) against the pages (PAGE-XX), user journeys (JOURNEY-XX), and acceptance criteria (AC-XX) that implement or verify them.

---

## 1. PaperTrail features (PT-01 to PT-25)

*Phase 2.1 correction: PT feature names aligned to MASTER_FEATURE_REGISTER.md Section A. Previous names were inconsistent. See PHASE_2_1_DISCREPANCY_REPORT.md D-09.*

| Feature ID | Feature name (from MASTER_FEATURE_REGISTER.md) | Pages | Journeys | Acceptance criteria | Phase |
|-----------|------------------------------------------------|-------|---------|-------------------|-------|
| PT-01 | Pre-built question bank (8 Cambridge 9709 P1 questions) | PAGE-05, PAGE-06, PAGE-07 | J-01, J-14 | AC-S-14, AC-AE-19 | P0 |
| PT-02 | Custom question mode (paste own question + mark scheme) | PAGE-03 | J-15 | AC-S-14 | P1 |
| PT-03 | Text answer input (textarea, up to 6,000 chars) | PAGE-07 | J-01, J-02, J-15 | AC-AE-01 to AC-AE-03 | P0 |
| PT-04 | Photo upload (up to 2 images, browser-resized to 1600px) | PAGE-07 | J-03 | AC-AE-04 to AC-AE-06 | P0 |
| PT-05 | Demo mode (keyword-based marking without AI) | PAGE-07, PAGE-08 | J-14 | AC-AE-17 to AC-AE-20 | P0 |
| PT-06 | AI marking via Claude (Anthropic API) | — (infrastructure) | J-01, J-02 | AC-AE-26 to AC-AE-28 | P0 |
| PT-07 | AI marking via OpenRouter (Gemma models) | — (infrastructure) | J-01, J-02 | — | P0 |
| PT-08 | Mark scheme parsing (M/A/B point types) | PAGE-08, PAGE-11 | J-01, J-02 | AC-AE-13 | P0 |
| PT-09 | Rules engine (clamp, evidence required, A-mark dependency, follow-through) | — (rules engine) | J-01, J-02 | AC-AE-13 to AC-AE-16 | P0 |
| PT-10 | Marked script display (evidence, reason, rule adjustments per point) | PAGE-08, PAGE-11 | J-01, J-02, J-03 | AC-AE-29, AC-AE-30 | P0 |
| PT-11 | Score display (circled examiner-style score) | PAGE-08, PAGE-11 | J-01, J-02 | AC-AE-32 | P0 |
| PT-12 | Summary narrative (AI-generated 2–3 sentences) | PAGE-08, PAGE-11 | J-01, J-02 | AC-AE-33 | P1 |
| PT-13 | Next step advice (one concrete action) | PAGE-08 | J-01 | AC-AE-34 | P1 |
| PT-14 | Confidence indicator (high/medium/low) | PAGE-08 | J-01, J-03 | AC-AE-35 to AC-AE-37 | P0 |
| PT-15 | Mark challenge ("I think this mark is wrong" flag) | PAGE-08, PAGE-11 | J-16 | AC-AE-38 to AC-AE-42 | P1 |
| PT-16 | Progress tracking by topic (latest vs first score) | PAGE-10 | J-11 | AC-S-46 | P1 |
| PT-17 | Score trend chart (SVG line chart across attempts) | PAGE-10 | J-11 | AC-S-46 | P1 |
| PT-18 | Anonymous browser ID (no login required) | — (infrastructure) | J-14 | AC-S-02 | P0 |
| PT-19 | Local storage fallback for progress | PAGE-10 | J-14 | AC-S-03 | P0 |
| PT-20 | Supabase database persistence | — (infrastructure) | J-01, J-02 | AC-D-01 | P0 |
| PT-21 | Google OAuth login | PAGE-02, PAGE-03 | J-12 | AC-S-04 | P0 |
| PT-22 | Rate limiting (20 req/60s per IP, in-process) | — (infrastructure) | — | AC-I-01 | P0 |
| PT-23 | Health API endpoint | — (infrastructure) | — | AC-I-02 | P0 |
| PT-24 | Flag API endpoint (mark challenges stored in Supabase) | — (infrastructure) | J-16 | AC-AE-38 | P1 |
| PT-25 | Attempts API endpoint (progress history) | PAGE-09 | J-01, J-11 | AC-S-57, AC-S-58 | P0 |

---

## 2. Thinka features (TH-01 to TH-49)

*Phase 2.1 correction: TH feature IDs and names corrected to match FEATURE_REGISTER.md. Previous TH-01 through TH-35 entries in this section used incorrect names. See PHASE_2_1_DISCREPANCY_REPORT.md D-01.*

### 2.1 P0 priority features

| Feature ID | Feature name (from FEATURE_REGISTER.md) | Pages | Journeys | Acceptance criteria | Phase |
|-----------|----------------------------------------|-------|---------|-------------------|-------|
| TH-04 | Photo Upload for Handwritten Answers | PAGE-07 | J-03 | AC-S-19 | P0 |
| TH-07 | Instant AI Marking | PAGE-07, PAGE-08 | J-01, J-02 | AC-AE-26 to AC-AE-28 | P0 |
| TH-08 | Per-Question AI Feedback | PAGE-08, PAGE-11 | J-01, J-02, J-03 | AC-AE-29 to AC-AE-32 | P0 |

### 2.2 P1 priority features

| Feature ID | Feature name (from FEATURE_REGISTER.md) | Pages | Journeys | Acceptance criteria | Phase |
|-----------|----------------------------------------|-------|---------|-------------------|-------|
| TH-01 | AI-Generated Practice Questions | PAGE-05, PAGE-06 | J-01 | AC-S-10 to AC-S-13, AC-AE-21 to AC-AE-25 | P1 |
| TH-02 | Multiple Choice Questions | PAGE-07 | J-01, J-02 | AC-S-15 | P1 |
| TH-03 | Typed Written Answer (rich-text + math) | PAGE-07 | J-01, J-02 | AC-S-18, AC-AE-01 to AC-AE-03 | P1 |
| TH-09 | AI Insights Summary Card | PAGE-08, PAGE-11 | J-01, J-02 | AC-AE-33, AC-AE-34 | P1 |
| TH-10 | Chapter Performance Breakdown | PAGE-08, PAGE-11 | J-01, J-02 | AC-S-26 | P1 |
| TH-11 | Question Regeneration ("Change Question") | PAGE-07 | J-01 | AC-S-20 | P1 |
| TH-12 | Question Reporting (Flag Faulty Question) | PAGE-07, PAGE-08 | J-01, J-20 | AC-AE-38 | P1 |
| TH-13 | Chapter Study Notes | PAGE-17 | J-09 | AC-S-37, AC-S-38 | P1 |
| TH-17 | Progress Reports (Charts, Filters, Subject Drill-Down) | PAGE-10 | J-11 | AC-S-46 to AC-S-50 | P1 |
| TH-29 | Assignment System (Teacher Creates, Student Completes) | PAGE-13, PAGE-19 to PAGE-22 | J-02, J-05 | AC-T-07 to AC-T-18, AC-S-33 to AC-S-36 | P1 |
| TH-35 | Class and Student Reports (Teacher Analytics) | PAGE-22 | J-08 | AC-T-19 to AC-T-25 | P1 |
| TH-45 | Question Paper Upload (Teacher) | PAGE-19 | J-05 | AC-T-10 to AC-T-12 | P1 |
| TH-49 | Fix Mistakes Workflow | PAGE-08, PAGE-12 | J-13 | AC-S-28 to AC-S-32 | P1 |

### 2.3 P2 priority features

| Feature ID | Feature name (from FEATURE_REGISTER.md) | Pages | Journeys | Acceptance criteria | Phase |
|-----------|----------------------------------------|-------|---------|-------------------|-------|
| TH-05 | In-App Handwriting Canvas | PAGE-07 | J-03 | AC-AE-09 to AC-AE-12 | P2 |
| TH-06 | Paper-Based Practice (Print → Photo → OCR) | PAGE-07 | J-03 | AC-AE-07, AC-AE-08 | P2 |
| TH-14 | Chapter Summaries | PAGE-17 | J-09 | AC-S-37 | P2 |
| TH-15 | Flash Cards with Spaced Repetition | PAGE-18 | J-09 | AC-S-39, AC-S-40 | P2 |
| TH-16 | AI Tutor (Conversational) | PAGE-29 | J-04 | AC-S-42 to AC-S-45 | P2 |
| TH-18 | Exam Ready Percentage | PAGE-10 | J-11, J-18 | AC-S-49 | P2 |
| TH-19 | Chapter Stars (3-Level Mastery) | PAGE-16, PAGE-10 | J-11, J-18 | AC-S-48 | P2 |
| TH-20 | Daily Streak System | PAGE-04, PAGE-28 | J-01, J-19 | AC-S-51 | P2 |
| TH-21 | XP (Experience Points) System | PAGE-04, PAGE-28 | J-01, J-13 | AC-S-52, AC-S-53 | P2 |
| TH-22 | Badges | PAGE-28 | — | AC-S-54 | P2 |
| TH-24 | Daily Missions | PAGE-28 | J-01, J-17 | AC-S-55 | P2 |
| TH-27 | Class Board (Gamification) | PAGE-28 | — | AC-S-56 | P2 |
| TH-30 | Paper-Based Assignment Workflow (Teacher) | PAGE-26, PAGE-27 | J-06 | AC-T-33 to AC-T-38 | P2 |
| TH-31 | Print Paper Editor | PAGE-20 | J-05 | AC-T-45 to AC-T-48 | P2 |
| TH-32 | Answer Key Generation | PAGE-20 | J-07 | AC-T-39 to AC-T-41 | P2 |
| TH-33 | Copy a Paper | PAGE-19 | J-05 | AC-T-42 to AC-T-44 | P2 |
| TH-34 | Teacher AI Assistant | PAGE-19 | J-05 | AC-T-49 to AC-T-51 | P2 |
| TH-40 | Exam Calendar | PAGE-15 | J-20 | AC-S-64, AC-S-65 | P2 |
| TH-42 | Privacy Controls | PAGE-30 | — | AC-S-62 | P2 |
| TH-44 | Bookmarks | PAGE-31 | — | AC-S-59, AC-S-60 | P2 |
| TH-47 | Highlight Notes | PAGE-17 | J-09 | AC-S-41 | P2 |
| TH-48 | Share via Link | PAGE-11 | — | AC-T-18 | P2 |

### 2.4 P3 priority features

| Feature ID | Feature name (from FEATURE_REGISTER.md) | Pages | Journeys | Acceptance criteria | Phase |
|-----------|----------------------------------------|-------|---------|-------------------|-------|
| TH-23 | Weekly League | PAGE-28 | — | AC-S-56 (class board variant) | P3 |
| TH-25 | Monthly and Seasonal Challenges | PAGE-28 | — | — | P3 |
| TH-36 | School Admin Dashboard | PAGE-33 | J-10 | AC-A-18 to AC-A-21 | P3 |
| TH-37 | School User Management | PAGE-34, PAGE-35 | J-10 | AC-A-04 to AC-A-14 | P3 |
| TH-38 | School Profile Settings | PAGE-36 | — | AC-A-15 to AC-A-17 | P3 |
| TH-39 | Custom School Domain and PWA | — (Phase 3+) | — | — | Phase 3+ |
| TH-41 | Personal vs School Workspace Switching | PAGE-37 | — | AC-A-24 to AC-A-26 | P3 |

### 2.5 Deferred Thinka features (Phase 4+ — retained in final scope)

*Phase 2.1 correction: These features were previously misclassified as excluded. They are retained in product scope, deferred to Phase 4+. See PHASE_2_1_DISCREPANCY_REPORT.md D-02 through D-04.*

| Feature ID | Feature name (from FEATURE_REGISTER.md) | Deferral reason |
|-----------|----------------------------------------|-----------------|
| TH-26 | Study Buddy System | Phase 4+ — social graph and GDPR privacy framework required |
| TH-28 | Parent Weekly Email Report | Phase 4+ — email infrastructure and parental consent framework |
| TH-43 | Mobile App (iOS and Android) | Phase 4+ — PWA is Phase 1–3 mobile strategy; native only if warranted by data |
| TH-46 | Chapter Video Lessons | Phase 4+ — content production partnerships required |

---

## 3. ILAP-original features (ILAP-01 to ILAP-12)

| Feature ID | Feature name | Pages | Journeys | Acceptance criteria | Phase |
|-----------|-------------|-------|---------|-------------------|-------|
| ILAP-01 | ILAP design system (examiner meets edtech) | All pages | All | AC-S-01, visual QA | P0 |
| ILAP-02 | Supabase Auth + role-based routing | PAGE-02, PAGE-03 | J-13 | AC-S-04, AC-T-01 | P0 |
| ILAP-03 | Teacher onboarding wizard | PAGE-03 | J-13 | AC-T-01 to AC-T-03 | P1 |
| ILAP-04 | AI Insights card (Strengths/Improve/Next) | PAGE-08, PAGE-11, PAGE-22 | J-01 | AC-AS-20 to AC-AS-22 | P1 |
| ILAP-05 | Step-by-step worked solution | PAGE-08, PAGE-11 | J-01 | AC-AS-23 | P1 |
| ILAP-06 | Exam Ready % metric | PAGE-10 | J-09, J-12 | AC-S-38 | P1 |
| ILAP-07 | OpenRouter provider selector | — (infrastructure) | — | AC-I-05 | P0 |
| ILAP-08 | Socratic AI Tutor (guiding, not answering) | PAGE-29 | J-04 | AC-S-71 | P2 |
| ILAP-09 | Cambridge M/A/B rules engine (extended) | — (infrastructure) | J-01, J-02 | AC-AS-09 to AC-AS-12 | P0 |
| ILAP-10 | WCAG 2.1 AA accessibility | All pages | All | QA §5.3 | P1 |
| ILAP-11 | Student progress reports (combined) | PAGE-10 | J-09, J-12 | AC-S-35 to AC-S-38 | P1 |
| ILAP-12 | Teacher class-level analytics | PAGE-22, PAGE-32 | J-09 | AC-T-30 to AC-T-32 | P1 |

---

## 4. Scope exclusions (not Thinka features)

*Phase 2.1 correction: Previous EXCL-01 through EXCL-08 list conflicted with MASTER_FEATURE_REGISTER.md and included Thinka features that cannot be excluded. Only 2 genuine scope exclusions remain. See PHASE_2_1_DISCREPANCY_REPORT.md D-04 and D-08. Thinka-sourced features previously listed here (native apps, video lessons, study buddy, parent email) have been reclassified to DEFER in Section 2.5 above.*

| Feature ID | Description | Why excluded (not deferred) |
|-----------|------------|----------------------------|
| EXCL-01 | Language test modules (IELTS, TOEFL, TOEIC) | Not A-level subjects; different marking rubrics; not a Thinka feature with TH-NN ID in ILAP scope |
| EXCL-02 | Professional exam support (CFA, FRM, CPA, ACCA) | Post-graduate scope; different marking conventions; separate product required |

---

## 5. Feature counts

*Phase 2.1 correction: Total corrected from 94 to 86 unique features. EXCL items are dispositions, not additional features. See PHASE_2_1_DISCREPANCY_REPORT.md D-07.*

| Category | Count | Notes |
|----------|-------|-------|
| PaperTrail features (PT-01 to PT-25) | 25 | All preserved |
| Thinka features (TH-01 to TH-49) | 49 | All in scope; see Section 2 for dispositions |
| ILAP-original features (ILAP-01 to ILAP-12) | 12 | New capabilities |
| **Total unique features** | **86** | |
| Thinka features deferred to Phase 4+ | 5 | TH-26, TH-28, TH-39, TH-43, TH-46 — still in scope |
| True scope exclusions (non-TH features) | 2 | EXCL-01, EXCL-02 — out of scope permanently |

| TH Priority | Count | Features |
|-------------|-------|---------|
| P0 (foundation) | 3 | TH-04, TH-07, TH-08 |
| P1 (core product) | 13 | TH-01 to TH-03, TH-09 to TH-13, TH-17, TH-29, TH-35, TH-45, TH-49 |
| P2 (enhancement) | 22 | TH-05, TH-06, TH-14 to TH-16, TH-18 to TH-22, TH-24, TH-27, TH-30 to TH-34, TH-40, TH-42, TH-44, TH-47, TH-48 |
| P3 (school admin) | 6 | TH-23, TH-25, TH-36 to TH-39, TH-41 |
| Phase 4+ deferred | 5 | TH-26, TH-28, TH-39 (also in P3+), TH-43, TH-46 |

Note: TH-39 (Custom Domain) appears in both P3 and Phase 4+ as it is a Phase 3+ feature requiring school workspace as prerequisite.

---

## 6. Page coverage

| Phase | Pages | Coverage |
|-------|-------|---------|
| P0 | PAGE-01 to PAGE-12 | Home, auth, dashboard, practice setup, session, results, progress, history |
| P1 | PAGE-13 to PAGE-29 | Assignments, study hub, notes, flashcards, teacher dashboard, assignment creation, results, gamification, AI tutor |
| P2 | PAGE-30 to PAGE-32 | Batch marking, bookmarks, teacher analytics |
| P3 | PAGE-33 to PAGE-37 | School admin console |

All 37 pages (PAGE-01 to PAGE-37) + 9 modals (MODAL-01 to MODAL-09) are covered in PAGE_AND_NAVIGATION_SPEC.md.

---

## 7. Journey coverage

*Phase 2.2 correction (2026-12-22): Journey titles, numbering, and feature traces fully corrected to match USER_JOURNEYS.md. Previous table had wrong TH-NN IDs in every journey, duplicate JOURNEY-13, and journey titles that did not match USER_JOURNEYS.md definitions (journeys 6–13, 17–20). See PHASE_2_2_AUDIT_REPORT.md for the full correction table.*

| Journey ID | Title | Features traced |
|-----------|-------|----------------|
| JOURNEY-01 | Student creates and completes a self-directed practice | PT-01 to PT-14, TH-01, TH-02, TH-03, TH-07, TH-08, TH-09, TH-49, ILAP-05 |
| JOURNEY-02 | Student completes a teacher assignment | TH-29, TH-07, TH-08, TH-09, ILAP-12 |
| JOURNEY-03 | Student submits a handwritten answer | PT-04, TH-04 |
| JOURNEY-04 | Student uses AI Tutor for revision planning | TH-16, ILAP-08 |
| JOURNEY-05 | Teacher creates and distributes an assignment | TH-29, TH-01, TH-45, TH-48 |
| JOURNEY-06 | Teacher marks a paper-based test (batch OCR) | TH-30 |
| JOURNEY-07 | Teacher generates an answer key | TH-32 |
| JOURNEY-08 | Teacher reviews class assignment performance | TH-35 |
| JOURNEY-09 | Student studies notes, summaries, and flashcards | TH-13, TH-14, TH-15 |
| JOURNEY-10 | Admin reviews school-wide performance (P3) | TH-36 |
| JOURNEY-11 | Student monitors progress and identifies weaknesses | TH-17, TH-18, TH-19, PT-16, PT-17 |
| JOURNEY-12 | Student completes first-time onboarding | ILAP-02, PT-21 |
| JOURNEY-13 | Student fixes mistakes after a practice | TH-49, TH-20, TH-21 |
| JOURNEY-14 | Anonymous student marks a built-in question | PT-01, PT-05, PT-08, PT-09, PT-10, PT-11, PT-14, PT-18, PT-19 |
| JOURNEY-15 | Authenticated student marks a custom question | PT-02, PT-03, PT-06, PT-08, PT-09, PT-10 |
| JOURNEY-16 | Student challenges a mark point | PT-15, PT-24 |
| JOURNEY-17 | Teacher invites a student | ILAP-07, ILAP-12 |
| JOURNEY-18 | Student earns a chapter star and advances Exam Ready % | TH-19, TH-18, PT-16 |
| JOURNEY-19 | Student uses Fix Mistakes to maintain daily streak | TH-20, TH-49 |
| JOURNEY-20 | Teacher marks a practice as reviewed and closes flags | PT-15, PT-24, TH-12 |

All 20 journeys (JOURNEY-01 to JOURNEY-20) are defined in USER_JOURNEYS.md.

---

## 8. Acceptance criteria coverage summary

| Spec document | Criteria count | Coverage claim |
|--------------|---------------|---------------|
| STUDENT_PRODUCT_SPEC.md | 65 | All student features P0–P2 |
| TEACHER_PRODUCT_SPEC.md | 55 | All teacher features P0–P2 |
| SCHOOL_ADMIN_SPEC.md | 26 | All admin features P3 |
| ASSESSMENT_ENGINE_SPEC.md | ~30 | All marking / AI engine requirements |
| INTEGRATION_REQUIREMENTS.md | ~15 | All external service requirements |
| QA_AND_ACCEPTANCE_FRAMEWORK.md | ~25 | QA process and AI quality requirements |
| **Total** | **~216** | P0 through P3 |

**All features with phase P0 or P1 have at least one acceptance criterion.** P2 and P3 features have acceptance criteria in their respective spec documents. EXCL features have no acceptance criteria (they are out of scope).
