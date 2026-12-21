# ILAP — Master Feature Register

This register is the single source of truth for every feature in the ILAP product scope.

Columns:
- **ID** — Stable identifier used throughout all blueprint documents
- **Name** — Canonical feature name
- **Source** — Origin: PT (PaperTrail), TH (Thinka), ILAP (new), EXCL (excluded)
- **Role** — Primary user role: S=Student, T=Teacher, A=Admin
- **Priority** — P0=Foundation, P1=Core, P2=Enhancement, P3=Later, EXCL=Excluded
- **Status** — Preserved / Improved / New / Replaced / Excluded
- **Disposition** — Brief description of handling

---

## Section A: PaperTrail original features (PT-01 to PT-25)

All 25 original PaperTrail features are accounted for. No existing feature is silently dropped.

| ID | Name | Role | Priority | Status | Disposition |
|----|------|------|----------|--------|-------------|
| PT-01 | Pre-built question bank (8 Cambridge 9709 P1 questions) | S | P0 | Improved | Retained as a built-in demo bank; AI question generation (TH-01, ILAP-04) adds unlimited generation |
| PT-02 | Custom question mode (paste own question + mark scheme) | S | P1 | Improved | Extended: paste-text retained; file upload added (PDF, photo); see TH-45 |
| PT-03 | Text answer input (textarea, up to 6,000 chars) | S | P0 | Improved | Plain textarea retained; rich-text editor with math support added for P1 |
| PT-04 | Photo upload (up to 2 images, browser-resized to 1600px) | S | P0 | Improved | Retained; extended to multi-page batch for P1; limit raised from 2 |
| PT-05 | Demo mode (keyword-based marking without AI) | S | P0 | Preserved | Unchanged; critical for ILAP judges and no-key deployments |
| PT-06 | AI marking via Claude (Anthropic API) | S | P0 | Improved | Retained; prompt quality improved; better rubric calibration in P1 |
| PT-07 | AI marking via OpenRouter (Gemma models) | S | P0 | Preserved | Unchanged; keeps platform free to run |
| PT-08 | Mark scheme parsing (M/A/B point types) | S | P0 | Preserved | Core Cambridge marking convention; retained verbatim; schema extended for P1 |
| PT-09 | Rules engine (clamp, evidence required, A-mark dependency, follow-through) | S | P0 | Preserved | Safety layer is non-negotiable; retained and extended with more Cambridge conventions |
| PT-10 | Marked script display (evidence, reason, rule adjustments per point) | S | P0 | Improved | Quoted-evidence display preserved as visual identity; step-by-step solutions added |
| PT-11 | Score display (circled examiner-style score) | S | P0 | Preserved | Distinctive visual signature; preserved exactly |
| PT-12 | Summary narrative (AI-generated 2–3 sentences) | S | P1 | Improved | Expanded to full AI Insights card (strengths, weaknesses, next steps) per TH-09 |
| PT-13 | Next step advice (one concrete action) | S | P1 | Improved | Made actionable with links to practice and study; aligns with TH-09 |
| PT-14 | Confidence indicator (high/medium/low) | S | P0 | Preserved | Unique transparency feature; displayed per result |
| PT-15 | Mark challenge ("I think this mark is wrong" flag) | S/T | P1 | Improved | Student per-point flag retained; teacher review and resolution workflow added |
| PT-16 | Progress tracking by topic (latest vs first score) | S | P1 | Improved | Expanded to full analytics with charts, filters, chapter breakdown |
| PT-17 | Score trend chart (SVG line chart across attempts) | S | P1 | Improved | Chart retained; improved with time range filters and subject drill-down |
| PT-18 | Anonymous browser ID (no login required) | S | P0 | Preserved | Zero-friction entry point; unchanged |
| PT-19 | Local storage fallback for progress | S | P0 | Preserved | Works offline; unchanged; combined with Supabase on first login |
| PT-20 | Supabase database persistence | S | P0 | Improved | Schema verified and stabilised; connectivity tested in Phase 3 |
| PT-21 | Google OAuth login | S/T | P0 | Improved | Integrated with full user profile and workspace model |
| PT-22 | Rate limiting (20 req/60s per IP, in-process) | - | P0 | Preserved | Adequate for ILAP; unchanged |
| PT-23 | Health API endpoint | - | P0 | Preserved | Ops monitoring; unchanged |
| PT-24 | Flag API endpoint (mark challenges stored in Supabase) | S/T | P1 | Improved | Flag storage retained; teacher review resolution workflow added |
| PT-25 | Attempts API endpoint (progress history) | S | P0 | Improved | Retained; extended with richer data model for analytics |

---

## Section B: Thinka features (TH-01 to TH-49)

All 49 Thinka features have an explicit disposition. Some are adopted wholesale; some are adapted for Cambridge A-level; some are deferred or excluded.

| ID | Name | Role | Priority | In ILAP? | Disposition |
|----|------|------|----------|----------|-------------|
| TH-01 | AI-Generated Practice Questions | S | P1 | YES | Core gap — without it ILAP has only 8 questions. 5 difficulty levels, subject/chapter selection |
| TH-02 | Multiple Choice Questions | S | P1 | YES | Cambridge A-level uses MCQ in some subjects; include as question type |
| TH-03 | Typed Written Answer (rich-text + math) | S | P1 | YES | Improvement over PT-03 plain textarea; math rendering essential for Maths subjects |
| TH-04 | Photo Upload for Handwritten Answers | S | P0 | YES | Retained from PT-04; improved for multi-page batch |
| TH-05 | In-App Handwriting Canvas | S | P2 | YES | Digital canvas for touch devices; deferred to P2 (requires specialised OCR) |
| TH-06 | Paper-Based Practice (Print → Photo → OCR) | S/T | P2 | YES | Full paper-based workflow for exam simulation; deferred to P2 |
| TH-07 | Instant AI Marking | S | P0 | YES | Retained from PT-06; improved with Thinka-informed feedback format |
| TH-08 | Per-Question AI Feedback | S | P0 | YES | Retained from PT-10; enhanced with step-by-step solutions |
| TH-09 | AI Insights Summary Card | S | P1 | YES | Improvement over PT-12/PT-13; full insights with strengths/weaknesses/next steps |
| TH-10 | Chapter Performance Breakdown | S | P1 | YES | Results grouped by topic/chapter; feeds into Reports |
| TH-11 | Question Regeneration ("Change Question") | S | P1 | YES | Mid-session question swap from same chapter |
| TH-12 | Question Reporting (Flag Faulty Question) | S/T | P1 | YES | Student flag + AI review + teacher override; extends PT-15/PT-24 |
| TH-13 | Chapter Study Notes | S | P1 | YES | Cambridge A-level chapter notes; initial content for Maths 9709 chapters |
| TH-14 | Chapter Summaries | S | P2 | YES | Condensed key revision points per chapter |
| TH-15 | Flash Cards with Spaced Repetition | S | P2 | YES | Per-chapter flashcards with Know/Don't-know and spaced repetition scheduling |
| TH-16 | AI Tutor (Conversational) | S | P2 | YES | Contextual AI tutor with performance data access; deferred to P2 |
| TH-17 | Progress Reports (Charts, Filters, Subject Drill-Down) | S | P1 | YES | Full reports; extends PT-16/PT-17 |
| TH-18 | Exam Ready Percentage | S | P2 | YES | Stars earned ÷ total syllabus stars; never decreases |
| TH-19 | Chapter Stars (3-Level Mastery) | S | P2 | YES | Practised/Strong/Mastered; feeds Exam Ready % |
| TH-20 | Daily Streak System | S | P2 | YES | Streak maintained by daily study goal; shields; recovery mechanic |
| TH-21 | XP (Experience Points) System | S | P2 | YES | XP per answer, per practice, per difficulty; daily cap 300 XP |
| TH-22 | Badges | S | P2 | YES | Milestone badges for streaks, practices, XP, assignments, fixed mistakes |
| TH-23 | Weekly League | S | P3 | YES (P3) | Competitive XP ranking; deferred to P3 (optional, teacher-enabled) |
| TH-24 | Daily Missions | S | P2 | YES | Three daily tasks refreshed daily; +20 XP bonus for all three |
| TH-25 | Monthly and Seasonal Challenges | S | P3 | YES (P3) | Monthly/seasonal mission tracking; deferred to P3 |
| TH-26 | Study Buddy System | S | P4+ | DEFER | Social feature; deferred to Phase 4+ — requires social graph, nudge messaging, school-context privacy controls |
| TH-27 | Class Board (Gamification) | S/T | P2 | YES | Teacher-enabled class XP board; effort only, never scores |
| TH-28 | Parent Weekly Report | S/Parent | P4+ | DEFER | Weekly email to parent; deferred to Phase 4+ — requires transactional email infrastructure, GDPR parental consent framework |
| TH-29 | Assignment System (Teacher Creates, Student Completes) | S/T | P1 | YES | Core teacher capability; create → distribute → AI mark → analytics |
| TH-30 | Paper-Based Assignment Workflow (Teacher Batch OCR) | T | P2 | YES | Teacher uploads student papers; OCR + AI mark; up to 40 students/batch |
| TH-31 | Print Paper Editor | T | P2 | YES | Rich-text editor for printed paper layout; templates; answer spaces |
| TH-32 | Answer Key Generation | T | P2 | YES | AI-generated marking guides with triple-verification output |
| TH-33 | Copy a Paper | T | P2 | YES | Generate new paper from existing one with similarity slider |
| TH-34 | Teacher AI Assistant | T | P2 | YES | Conversational assistant with class data access |
| TH-35 | Class and Student Reports (Teacher Analytics) | T | P1 | YES | Assignment analytics: students tab, questions tab, chapters tab, AI insights |
| TH-36 | School Admin Dashboard | A | P3 | YES (P3) | School-wide analytics with 4 view lenses; deferred to P3 |
| TH-37 | School User Management | A | P3 | YES (P3) | Invite/import teachers/students; bulk actions; admin toggle |
| TH-38 | School Profile Settings | A | P3 | YES (P3) | School name, logo, year, terms |
| TH-39 | Custom School Domain and PWA | A | P3 | DEFER | Custom subdomain and branded PWA; deferred to P3 — requires DNS management, SSL provisioning, branded service worker |
| TH-40 | Exam Calendar | S | P2 | YES | Student adds exam dates; countdown on dashboard |
| TH-41 | Personal vs School Workspace Switching | Any | P3 | YES (P3) | One login, multiple workspaces; deferred to P3 |
| TH-42 | Privacy Controls | S | P2 | YES | Student privacy settings for league visibility, class board, buddy requests |
| TH-43 | Mobile App (iOS and Android) | Any | DEFER (P4+) | DEFER | PWA is the Phase 1–2 mobile strategy; native iOS/Android app deferred to Phase 4+ — requires separate App Store/Play Store development pipeline |
| TH-44 | Bookmarks | S/T | P2 | YES | Bookmark any question, note, or flashcard |
| TH-45 | Question Paper Upload (Teacher) | T | P1 | YES | Upload PDF/Word/photo; convert to interactive assignment; extends PT-02 |
| TH-46 | Chapter Video Lessons | S | DEFER (P4+) | DEFER | Deferred to Phase 4+: requires content production partnerships (recording, editing, hosting per chapter per subject); not an engineering-only problem; retained in final product scope |
| TH-47 | Highlight Notes | S | P2 | YES | Highlight text in chapter notes; persist highlights for revision |
| TH-48 | Share via Link | T/S | P2 | YES | Teacher shares assignment or practice via link; student sharing deferred |
| TH-49 | Fix Mistakes Workflow | S | P1 | YES | Re-answer incorrect questions; +5 XP each; counts toward streak; stars unchanged |

---

## Section C: New ILAP capabilities

These features are necessary to create a coherent product but are not sufficiently covered by PT or TH features.

| ID | Name | Role | Priority | Why needed |
|----|------|------|----------|------------|
| ILAP-01 | Cambridge Curriculum Management | S/T | P0 | PaperTrail has 8 hardcoded questions; ILAP needs a structured curriculum catalog (exam board → subject → paper → chapter) to support TH-01 question generation and TH-13 study notes |
| ILAP-02 | User Onboarding Wizard | S/T | P1 | Thinka's 5-step onboarding (role → curriculum → subjects → exam dates → plan) is the entry point for personalisation. Without it, the dashboard has no data to display |
| ILAP-03 | Student Dashboard | S | P1 | "One page for everything" — streak tile, exam countdown, assignments, recommended practices, today's missions; all widgets require their own data |
| ILAP-04 | Question Bank (Storage and Retrieval) | S/T | P0 | AI-generated questions need to be stored, associated with chapters, and retrieved; custom questions need versioning; without this, every session regenerates from scratch |
| ILAP-05 | Multi-Step Assessment Session | S | P0 | PaperTrail is single-question; Thinka is multi-question with progress rail, navigation, timer, and auto-save. ILAP must support both single (quick mark) and multi-question sessions |
| ILAP-06 | Cambridge Grade Mapping | S/T | P1 | A-level grades are A*, A, B, C, D, E (not numeric). PaperTrail shows raw score only. ILAP must map raw scores to Cambridge grade boundaries for the given subject and paper |
| ILAP-07 | Teacher/Student Invitation and Enrollment | T/S | P1 | Teachers invite students individually; students accept invitations; class assignment of students. Currently absent from PaperTrail — only anonymous progress exists |
| ILAP-08 | In-App Notifications | S/T | P2 | Assignment due dates, submission confirmations, teacher mark overrides, and new assignment notifications require a notification model |
| ILAP-09 | Progressive Web App (PWA) | Any | P1 | Mobile-first usage requires PWA manifest, service worker for offline support, and home screen installability |
| ILAP-10 | Accessibility (WCAG 2.1 AA) | Any | P1 | A school-deployed product must meet accessibility standards; current PaperTrail has basic ARIA labels but no formal accessibility audit |
| ILAP-11 | Cambridge Study Content Catalog | S | P1 | Notes, summaries, and flashcards (TH-13, TH-14, TH-15) require a content database; ILAP must define the content model and seed initial content for Cambridge 9709 Maths |
| ILAP-12 | Student–Teacher Relationship Management | S/T | P1 | The relationship between a student and teacher (invitation, acceptance, class membership, permission) needs a data model and UI; currently absent from PaperTrail |

---

## Section D: Deferred to Phase 4+ (Thinka features — retained in final scope)

These Thinka features are confirmed in the product scope but are deferred beyond Phase 3. They are NOT excluded — they will be implemented in Phase 4 or later. No feature with a TH-NN identifier is permanently excluded without explicit user approval.

*Phase 2.1 correction: These features were previously misclassified as EXCL-04 through EXCL-08. They have been reclassified to DEFER per Phase 2.1 audit. See PHASE_2_1_DISCREPANCY_REPORT.md D-03 and D-04.*

| ID | TH Feature | Rationale for deferral | Target phase |
|----|-----------|------------------------|-------------|
| TH-26 | Study Buddy System | Requires social graph, shareable invite links, nudge messaging infrastructure, and cross-student privacy controls. School-context GDPR considerations require careful design | Phase 4+ |
| TH-28 | Parent Weekly Report | Requires transactional email infrastructure (Resend/Postmark), parent consent management, opt-in workflows. GDPR-sensitive — parental data requires school workspace consent framework in place first | Phase 4+ |
| TH-39 | Custom School Domain and PWA | Requires DNS management, SSL certificate provisioning, branded service worker. Enterprise DevOps feature; needs Phase 3 school workspace as prerequisite | Phase 3+ |
| TH-43 | Native iOS and Android Apps | PWA is the mobile strategy for Phase 1–3. Native app requires separate development pipeline, App Store/Play Store accounts, and release management. Only warranted if distribution data shows PWA insufficient | Phase 4+ |
| TH-46 | Chapter Video Lessons | Requires content production partnerships (recording, editing, hosting per chapter per subject). Not an engineering-only problem. Content must be commissioned before this can be implemented | Phase 4+ |

---

## Section E: True scope exclusions (not Thinka features)

These items are permanently out of ILAP scope. They are NOT Thinka features and have no TH-NN identifier. They would require a separate product strategy to implement.

| ID | Feature | Source | Rationale | Reconsideration |
|----|---------|--------|-----------|----------------|
| EXCL-01 | Language test modules (IELTS, TOEFL, TOEIC) | Thinka product (non-A-level offering) | These are not A-level subjects; they require different question types, marking rubrics, and content that ILAP is not designed to provide | Separate product if language testing scope is added |
| EXCL-02 | Professional exam support (CFA, FRM, CPA, ACCA) | TH US App Store (non-A-level offering) | Out of scope; these are post-graduate professional qualifications with different marking conventions | Separate product for professional exam preparation |

---

## Acceptance criteria summary

Each feature's specific acceptance criteria (AC) are defined in the relevant specification documents:
- Student features: `STUDENT_PRODUCT_SPEC.md`
- Teacher features: `TEACHER_PRODUCT_SPEC.md`
- Assessment engine: `ASSESSMENT_ENGINE_SPEC.md`
- School admin: `SCHOOL_ADMIN_SPEC.md`
- Platform features: `PAGE_AND_NAVIGATION_SPEC.md`

---

## Feature count verification

*Updated in Phase 2.1 audit. See PHASE_2_1_DISCREPANCY_REPORT.md D-07.*

| Category | Count | Notes |
|----------|-------|-------|
| PaperTrail features (PT-01 to PT-25) | 25 | All preserved; see Section A |
| Thinka features (TH-01 to TH-49) | 49 | All in scope; dispositions: adopt, adapt, or defer |
| New ILAP capabilities (ILAP-01 to ILAP-12) | 12 | Beyond PT and TH |
| **Total unique features** | **86** | |
| Thinka features deferred to Phase 4+ (Section D) | 5 | TH-26, TH-28, TH-39, TH-43, TH-46 — still in scope |
| True scope exclusions (Section E — not TH features) | 2 | EXCL-01, EXCL-02 — permanently out of scope |

**TH-01 through TH-49 disposition breakdown:**
- ADOPT (P0–P3, included in Phase 1–3): 44 features
- DEFER (Phase 4+, retained in final scope): 5 features (TH-26, TH-28, TH-39, TH-43, TH-46)
- EXCL: 0 — no Thinka feature is permanently excluded

Verification:
- All 25 PT features: CONFIRMED accounted for in Section A
- All 49 TH features: CONFIRMED accounted for in Section B with explicit disposition
- Thinka features TH-26, TH-28, TH-39, TH-43, TH-46 previously misclassified as EXCL — corrected to DEFER in Phase 2.1
- Zero orphan features: Cross-reference with TRACEABILITY_MATRIX.md (see note — matrix requires correction per D-01 through D-09)
