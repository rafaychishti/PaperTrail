# ILAP Phase 2.1 — Discrepancy Report

Date: 2026-12-22  
Prepared by: Claude Code (Phase 2.1 Documentation Audit)  
Status: Authoritative — corrections derived from this report are applied in Stage 3

---

## Overview

This report documents all discrepancies found during the Phase 2.1 audit of the ILAP blueprint documentation. The audit compared all 17 blueprint documents against the two authoritative source documents:

1. `docs/ENGINEERING_AUDIT.md` — authoritative PaperTrail F01–F16 feature list (working features verified in codebase)
2. `docs/thinka-research/FEATURE_REGISTER.md` — authoritative TH-01 through TH-49 feature list

Discrepancies are ordered by severity (Critical → High → Medium → Low).

---

## D-01: TRACEABILITY_MATRIX.md uses a completely different TH-ID numbering system than FEATURE_REGISTER.md

**Type:** ID mismatch — systematic  
**Severity:** Critical  
**Location:** `docs/ilap-blueprint/TRACEABILITY_MATRIX.md` Sections 2.1–2.5

**Current state:**  
TRACEABILITY_MATRIX.md Section 2 assigns TH feature IDs (TH-01 through TH-49) to names that bear no resemblance to the FEATURE_REGISTER.md definitions. Examples:

| ID | TRACEABILITY_MATRIX says | FEATURE_REGISTER.md says |
|----|--------------------------|--------------------------|
| TH-01 | Student onboarding wizard | AI-Generated Practice Questions |
| TH-02 | Practice setup: subject/chapter/difficulty | Multiple Choice Questions |
| TH-03 | Typed answer input | Typed Written Answer |
| TH-04 | Photo answer input | Photo Upload for Handwritten Answers |
| TH-05 | AI question generation | In-App Handwriting Canvas |
| TH-06 | Manual question entry | Paper-Based Practice (Print → Photo → OCR) |
| TH-07 | Assignment from uploaded paper | Instant AI Marking |
| TH-08 | Assignment preview | Per-Question AI Feedback |
| TH-09 | Distribute to students/class | AI Insights Summary Card |
| TH-10 | Assignments tab (student) | Chapter Performance Breakdown |
| TH-11 | Assignment results view | Question Swap / Repeat |
| TH-12 | Teacher results (5-tab view) | Report Faulty Question |
| TH-13 | Teacher mark override | Chapter Study Notes |
| TH-14 | AI Insights per assignment | Chapter Summaries |
| TH-15 | Batch paper upload (teacher) | Flash Cards with Spaced Repetition |
| TH-16 | Batch OCR + AI mark | AI Tutor (Conversational) |
| TH-17 | Answer key generation | Progress Reports |
| TH-18 | Study chapter list (star ratings) | Exam Ready Percentage |
| TH-19 | Study notes (Markdown + math) | Chapter Stars (Mastery Tracking) |
| TH-20 | Study summary | Daily Streak System |
| TH-21 | Flashcard system (SRS) | XP (Experience Points) System |
| TH-22 | Student progress reports | Badges |
| TH-23 | AI Tutor | Weekly League |
| TH-24 | Exam date calendar | Daily Missions |
| TH-25 | Desktop sidebar navigation | Monthly and Seasonal Challenges |
| TH-26 | Student dashboard | Study Buddy System |
| TH-27 | Teacher dashboard | Class Board (Gamification) |
| TH-28 | XP system | Parent Weekly Report |
| TH-29 | Daily streak | Assignment System |
| TH-30 | Chapter stars (0–3) | Paper-Based Assignment Workflow (Teacher) |
| TH-31 | Daily missions | Print Paper Editor |
| TH-32 | League table (class board) | Answer Key Generation |
| TH-33 | Student invitation (by teacher) | Copy a Paper |
| TH-34 | Badges system | Teacher AI Assistant |
| TH-35 | Bookmarks | Class and Student Reports (Teacher Analytics) |
| TH-36 | School admin dashboard | School Admin Dashboard |
| TH-37 | Teacher/student management | School User Management |
| TH-38 | School profile settings | School Profile Settings |
| TH-39 | Custom domain / PWA | Custom School Domain and PWA |
| TH-40 | Exam date management | Exam Calendar |
| TH-41 | Workspace switching | Personal vs School Workspace Switching |
| TH-42 | iOS native app | Privacy Controls |
| TH-43 | Android native app | Mobile App (iOS and Android) |
| TH-44 | Multi-language content | Bookmarks |
| TH-45 | In-product billing | Question Paper Upload (Teacher) |
| TH-46 | Video lesson hosting | Chapter Video Lessons |
| TH-47 | Highlight notes | Highlight Notes |
| TH-48 | Share via link | Share via Link |
| TH-49 | Fix mistakes workflow | Fix Mistakes Workflow |

The TH-IDs in the traceability matrix above TH-35 happen to align correctly (TH-36 through TH-49 match between the two documents), but TH-01 through TH-35 are entirely wrong in the matrix.

**Correct state:**  
All TH-NN references in TRACEABILITY_MATRIX.md must use the names defined in FEATURE_REGISTER.md. TH-01 is "AI-Generated Practice Questions", not "Student onboarding wizard". The correct IDs for the ILAP concepts currently labelled TH-01 through TH-35 in the matrix are ILAP-NN and other TH-NN IDs.

**Proposed correction:**  
Rewrite TRACEABILITY_MATRIX.md Section 2 so that every TH-NN entry uses the correct name from FEATURE_REGISTER.md. Many items currently labelled TH-NN in the matrix are actually ILAP-NN features or misidentified PT features. The corrected matrix must use correct IDs throughout.

---

## D-02: TRACEABILITY_MATRIX.md Section 2.5 excluded TH features do not match MASTER_FEATURE_REGISTER.md

**Type:** ID mismatch — EXCL classification conflict  
**Severity:** Critical  
**Location:** `docs/ilap-blueprint/TRACEABILITY_MATRIX.md` Section 2.5 and `docs/ilap-blueprint/MASTER_FEATURE_REGISTER.md` Sections B and D

**Current state:**  
TRACEABILITY_MATRIX.md Section 2.5 lists these as excluded Thinka features:

| ID | Feature | Exclusion code |
|----|---------|----------------|
| TH-42 | iOS native app | EXCL-01 |
| TH-43 | Android native app | EXCL-01 |
| TH-44 | Multi-language content | EXCL-03 |
| TH-45 | In-product billing | EXCL-06 |
| TH-46 | Video lesson hosting | EXCL-08 |

But MASTER_FEATURE_REGISTER.md Section B lists TH-42 through TH-49 as follows:

| ID | Name from FEATURE_REGISTER | Disposition in MASTER_FEATURE_REGISTER Section B |
|----|---------------------------|--------------------------------------------------|
| TH-42 | Privacy Controls | P2 YES |
| TH-43 | Mobile App (iOS and Android) | P1 YES (PWA first) |
| TH-44 | Bookmarks | P2 YES |
| TH-45 | Question Paper Upload (Teacher) | P1 YES |
| TH-46 | Chapter Video Lessons | EXCL-05 |
| TH-47 | Highlight Notes | P2 YES |
| TH-48 | Share via Link | P2 YES |
| TH-49 | Fix Mistakes Workflow | P1 YES |

The matrix's Section 2.5 uses the wrong TH-IDs (the matrix's own mis-numbered IDs) and the wrong feature names. The only feature that the two documents agree is excluded is TH-46 (video lessons). But the matrix's excluded list is based on the wrong ID numbering system described in D-01.

**Correct state:**  
Section 2.5 of TRACEABILITY_MATRIX.md should be revised to list only TH-46 (Chapter Video Lessons) as an excluded feature, since MASTER_FEATURE_REGISTER.md identifies only TH-46 as EXCL-05. All other TH features (TH-42 through TH-49) have P1 or P2 dispositions in the master register.

**Proposed correction:**  
After fixing the ID numbering in D-01, revise Section 2.5 to reflect the actual single excluded TH feature: TH-46 → EXCL-05. Add TH-42 through TH-45 and TH-47 through TH-49 to the appropriate priority sections.

---

## D-03: TH-46 (Chapter Video Lessons) is marked EXCL but it is a confirmed Thinka feature

**Type:** Incorrect exclusion — Thinka feature must not be EXCL  
**Severity:** Critical  
**Location:** `docs/ilap-blueprint/MASTER_FEATURE_REGISTER.md` Section B, row TH-46

**Current state:**  
TH-46 Chapter Video Lessons is listed with Priority=EXCL and Disposition=EXCL-05 with the rationale "Requires significant content production; outside ILAP Phase 1–2 scope."

**Correct state:**  
The user has explicitly stated that ALL 49 Thinka features must remain in the intended final product scope. TH-46 is a documented, confirmed Thinka feature (DOCUMENTED evidence from App Store UK listing v3.19.1). It cannot be classified as EXCL. It must be reclassified as DEFER, meaning: retained in final product scope, scheduled for later phase (Phase 3 or Phase 4+). The rationale (content production cost) is valid for deferral but not for permanent exclusion.

**Proposed correction:**  
In MASTER_FEATURE_REGISTER.md Section B, change TH-46 from:
- Priority: EXCL → DEFER (Phase 4+)
- In ILAP?: EXCL-05 → DEFERRED
- Disposition: "Requires significant content production; outside ILAP Phase 1–2 scope" → "Deferred to Phase 4+: requires content production partnerships; not an engineering-only problem; retained in final product scope"

In MASTER_FEATURE_REGISTER.md Section D, TH-46 currently appears as EXCL-05 "Chapter video lessons". This entry must be reclassified as a deferred item, not an exclusion.

---

## D-04: MASTER_FEATURE_REGISTER.md Section D EXCL items include Thinka features TH-26, TH-28, TH-39, TH-43 that must be DEFER not EXCL

**Type:** Incorrect exclusion — Thinka features must not be permanently excluded  
**Severity:** Critical  
**Location:** `docs/ilap-blueprint/MASTER_FEATURE_REGISTER.md` Section D (Explicit exclusions)

**Current state:**  
Section D (Explicit exclusions) lists 8 EXCL items. Analysis of each against FEATURE_REGISTER.md:

| EXCL ID | Description in Section D | TH Feature? | Verdict |
|---------|--------------------------|-------------|---------|
| EXCL-01 | Multi-language interface (Japanese, Thai, Traditional Chinese) | Partial — TH-13 notes are "language-switchable"; not a core TH feature as a whole | May be acceptable DEFER but needs review |
| EXCL-02 | Language test modules (IELTS, TOEFL, TOEIC) | NOT a TH feature — Thinka does support language tests but this is a separate scope decision | Acceptable EXCL |
| EXCL-03 | Professional exam support (CFA, FRM, CPA, ACCA) | NOT a TH feature from research | Acceptable EXCL |
| EXCL-04 | Custom school subdomain + branded PWA | TH-39 (Custom School Domain and PWA) — IS a Thinka feature | Must be DEFER not EXCL |
| EXCL-05 | Chapter video lessons | TH-46 (Chapter Video Lessons) — IS a Thinka feature | Must be DEFER not EXCL (see D-03) |
| EXCL-06 | Study buddy social system | TH-26 (Study Buddies) — IS a Thinka feature | Must be DEFER not EXCL |
| EXCL-07 | Parent weekly email report | TH-28 (Parent Weekly Email Report) — IS a Thinka feature | Must be DEFER not EXCL |
| EXCL-08 | Native iOS and Android apps | TH-43 (Native Mobile App) — IS a Thinka feature | Must be DEFER not EXCL |

**Correct state:**  
EXCL-04 (TH-39), EXCL-05 (TH-46), EXCL-06 (TH-26), EXCL-07 (TH-28), and EXCL-08 (TH-43) must all be reclassified from EXCL to DEFER. They remain in the final product scope but are scheduled for later phases. Only EXCL-02 and EXCL-03 are acceptable permanent exclusions (they are not Thinka features and have no TH-NN ID). EXCL-01 (multi-language) partially overlaps TH-13 (language-switchable notes) and should be DEFER for the language-switching capability.

Additionally, MASTER_FEATURE_REGISTER.md Section B already lists TH-26 as "DEFERRED" and TH-28 as "DEFERRED" in the disposition column, which contradicts Section D where they appear as EXCL-06 and EXCL-07. This is an internal contradiction within the same document.

**Proposed correction:**  
1. Remove EXCL-04, EXCL-05, EXCL-06, EXCL-07, EXCL-08 from Section D
2. Rename Section D to "Section D: Deferred — Later Phases" and include TH-26, TH-28, TH-39, TH-43, TH-46 with DEFER status
3. Retain only EXCL-02 (Language test modules) and EXCL-03 (Professional exam support) as genuine exclusions in a separate "Section E: True Exclusions (not Thinka features)"
4. EXCL-01 (Multi-language interface) should be reclassified to DEFER since TH-13 notes include language-switching

---

## D-05: IMPLEMENTATION_ROADMAP.md Section 7 references RISK-IDs for blocking decisions that use DECISION-NN naming in RISKS_AND_OPEN_DECISIONS.md

**Type:** Cross-reference error — ID mismatch  
**Severity:** High  
**Location:** `docs/ilap-blueprint/IMPLEMENTATION_ROADMAP.md` Section 7 "Blocking decisions"

**Current state:**  
Section 7 of IMPLEMENTATION_ROADMAP.md references:

| Roadmap reference | Described as |
|-------------------|-------------|
| RISK-05 | Schema migration strategy (Option A vs B) |
| RISK-01 | Supabase Auth configuration |
| RISK-07 | Question generation AI prompt quality |
| RISK-09 | OCR provider selection |
| RISK-12 | AI Tutor Socratic guardrail implementation |

**Correct state per RISKS_AND_OPEN_DECISIONS.md:**  
The blocking decisions are defined as DECISION-NN, not RISK-NN:

| Correct ID | Description |
|------------|-------------|
| DECISION-01 | Schema migration strategy (Option A vs B) |
| DECISION-02 | Google OAuth for Phase 0 |
| DECISION-03 | Deployment target |

The items RISK-05, RISK-07, RISK-09, RISK-12 do exist in RISKS_AND_OPEN_DECISIONS.md but as risks (not blocking decisions), and their content does not match what the roadmap describes:

| Roadmap says RISK-XX is | RISKS_AND_OPEN_DECISIONS.md RISK-XX actually says |
|-------------------------|--------------------------------------------------|
| RISK-05: Schema migration strategy | RISK-05: Anonymous user data linkage on sign-up (completely different) |
| RISK-01: Supabase Auth configuration | RISK-01: AI marking quality degradation with P1 schema additions (completely different) |
| RISK-07: Question generation AI prompt quality | RISK-07: AI Tutor scope creep and misuse (different) |
| RISK-09: OCR provider selection | RISK-09: Streaks and time zone handling (completely different) |
| RISK-12: AI Tutor Socratic guardrail implementation | RISK-12: Supabase RLS policy complexity (completely different) |

**Proposed correction:**  
In IMPLEMENTATION_ROADMAP.md Section 7, replace RISK-05 with DECISION-01, RISK-01 with DECISION-02, and update the other references to match the actual RISKS_AND_OPEN_DECISIONS.md content:

| Old reference | New reference | Correct description |
|---------------|---------------|---------------------|
| RISK-05: Schema migration | DECISION-01: Schema migration strategy | Blocks Phase 0 |
| RISK-01: Supabase Auth | DECISION-02: Google OAuth for Phase 0 | Blocks Phase 0 |
| RISK-07: Question generation | RISK-04: AI question generation quality | Blocks Sprint 4 |
| RISK-09: OCR provider | RISK-03: Teacher OCR accuracy | Blocks Phase 2 |
| RISK-12: AI Tutor guardrail | RISK-07: AI Tutor scope creep | Blocks Phase 2 |

---

## D-06: IMPLEMENTATION_ROADMAP.md Section 9 "What is NOT in this roadmap" uses wrong EXCL IDs and descriptions

**Type:** Cross-reference error — EXCL ID mismatch  
**Severity:** High  
**Location:** `docs/ilap-blueprint/IMPLEMENTATION_ROADMAP.md` Section 9

**Current state:**  
Section 9 lists 8 EXCL items using descriptions that partially match MASTER_FEATURE_REGISTER.md but with different EXCL IDs in some cases:

| Item in Roadmap Section 9 | Reference | Status |
|---------------------------|-----------|--------|
| iOS/Android native apps | EXCL-01 | Conflict with D-04 (MASTER_FEATURE_REGISTER has this as EXCL-08) |
| Offline-first architecture | EXCL-02 | Not in MASTER_FEATURE_REGISTER at all |
| Multi-language content | EXCL-03 | Conflicts — in MASTER_FEATURE_REGISTER EXCL-03 is "Professional exam support" |
| Custom school subdomain + branded PWA | EXCL-04 | Matches MASTER_FEATURE_REGISTER EXCL-04 |
| League against other schools | EXCL-05 | MASTER_FEATURE_REGISTER EXCL-05 is "Chapter video lessons" — different |
| In-product billing / subscription management | EXCL-06 | MASTER_FEATURE_REGISTER EXCL-06 is "Study buddy social system" — different |
| Peer review / social features | EXCL-07 | MASTER_FEATURE_REGISTER EXCL-07 is "Parent weekly email" — different |
| Video lesson hosting | EXCL-08 | MASTER_FEATURE_REGISTER EXCL-08 is "Native iOS and Android apps" — different |

The EXCL-01 through EXCL-08 designations in the Roadmap correspond to the TRACEABILITY_MATRIX.md EXCL list (Section 4), not to the MASTER_FEATURE_REGISTER.md Section D. Three different documents use three different EXCL numbering schemes for the same exclusion concept.

Additionally, following D-04 corrections, several of these items (iOS/Android native, video lesson hosting, peer review/social) are Thinka features that must be reclassified as DEFER, not EXCL.

**Proposed correction:**  
After applying D-03 and D-04 corrections to MASTER_FEATURE_REGISTER.md, update Section 9 of IMPLEMENTATION_ROADMAP.md to list only the true exclusions (non-Thinka features with no scope in ILAP). Add a "Phase 4+ deferred" section listing the Thinka features that are deferred. Remove items that are now DEFER.

---

## D-07: Feature count claim "94 features tracked (25 PT + 49 TH + 12 ILAP + 8 EXCL)" is methodologically incorrect

**Type:** Count error  
**Severity:** High  
**Location:** `docs/ilap-blueprint/PHASE_2_FINAL_REPORT.md` Section 3.1; `docs/ilap-blueprint/TRACEABILITY_MATRIX.md` Section 5; `docs/ilap-blueprint/MASTER_FEATURE_REGISTER.md` Feature count verification section

**Current state:**  
Multiple documents claim "94 features tracked (25 PT + 49 TH + 12 ILAP + 8 EXCL)" or "Total features tracked: 94".

**Correct state:**  
EXCL items are dispositions (classifications of features), not additional features. Adding EXCL to the total double-counts the excluded features, since those features are already counted in PT or TH totals. TH-46 is TH-46 whether its disposition is EXCL or DEFER — it is one feature counted once in the TH-49 total. Similarly, TH-26, TH-28, TH-39, TH-43 are all already counted in TH-49.

The correct unique feature count is:
- PT features: 25 (all accounted for)
- TH features: 49 (all 49, with dispositions ADOPT/ADAPT/DEFER but not removed from scope)
- ILAP features: 12 (new capabilities beyond PT and TH)
- **Total unique features: 86**

EXCL-02 and EXCL-03 (the only true exclusions — language tests and professional exam support) are scope items, not Thinka features with TH-NN IDs. They are not counted in the 86 as they are explicitly out of scope.

The "86" in MASTER_FEATURE_REGISTER.md footer ("Total accounted for: 86") is actually the correct number; the 94 in PHASE_2_FINAL_REPORT.md is wrong (86 + 8 EXCL = 94 by double-counting).

**Proposed correction:**  
In all three documents, change "94 features tracked (25 PT + 49 TH + 12 ILAP + 8 EXCL)" to:
"86 unique features (25 PT + 49 TH + 12 ILAP). Of the 49 TH features: N adopt/adapt, M defer. Additional scope exclusions: 2 non-TH items (language tests, professional exams)."

---

## D-08: TRACEABILITY_MATRIX.md Section 4 EXCL list does not match MASTER_FEATURE_REGISTER.md Section D EXCL list

**Type:** Cross-reference error — two conflicting EXCL registers  
**Severity:** High  
**Location:** `docs/ilap-blueprint/TRACEABILITY_MATRIX.md` Section 4; `docs/ilap-blueprint/MASTER_FEATURE_REGISTER.md` Section D

**Current state:**  
TRACEABILITY_MATRIX.md Section 4 lists EXCL-01 through EXCL-08 as:
- EXCL-01: iOS/Android native apps
- EXCL-02: Offline-first architecture
- EXCL-03: Multi-language content
- EXCL-04: Custom school subdomain + branded PWA
- EXCL-05: League against other schools
- EXCL-06: In-product billing / subscription
- EXCL-07: Peer review / social features
- EXCL-08: Video lesson hosting

MASTER_FEATURE_REGISTER.md Section D lists EXCL-01 through EXCL-08 as:
- EXCL-01: Multi-language interface
- EXCL-02: Language test modules
- EXCL-03: Professional exam support
- EXCL-04: Custom school subdomain + branded PWA
- EXCL-05: Chapter video lessons
- EXCL-06: Study buddy social system
- EXCL-07: Parent weekly email report
- EXCL-08: Native iOS and Android apps

These are two completely different lists with different IDs, different ordering, and several items in one that are not in the other (Offline-first architecture appears only in TRACEABILITY_MATRIX; Language test modules and Professional exam support appear only in MASTER_FEATURE_REGISTER).

**Proposed correction:**  
After applying D-04 corrections, produce a single canonical EXCL/DEFER list in MASTER_FEATURE_REGISTER.md. TRACEABILITY_MATRIX.md Section 4 must be updated to match exactly. The two documents must reference the same EXCL IDs for the same items.

---

## D-09: TRACEABILITY_MATRIX.md PT-01 through PT-25 feature names do not match ENGINEERING_AUDIT.md working features

**Type:** ID mismatch — PT feature name misidentification  
**Severity:** High  
**Location:** `docs/ilap-blueprint/TRACEABILITY_MATRIX.md` Section 1

**Current state:**  
TRACEABILITY_MATRIX.md Section 1 maps PT-01 through PT-25 with names that differ from both ENGINEERING_AUDIT.md and MASTER_FEATURE_REGISTER.md. For example:

| PT-ID | TRACEABILITY_MATRIX says | MASTER_FEATURE_REGISTER says | ENGINEERING_AUDIT says |
|-------|--------------------------|------------------------------|------------------------|
| PT-01 | Cambridge question library | Pre-built question bank (8 Cambridge 9709 P1 questions) | 8 built-in questions |
| PT-02 | Supabase attempt persistence | Custom question mode (paste own question + mark scheme) | Custom question workflow |
| PT-03 | Photo answer capture | Text answer input (textarea, up to 6,000 chars) | (text input implied) |
| PT-04 | Photos never stored | Photo upload (up to 2 images, browser-resized to 1600px) | Photo upload + vision |
| PT-12 | Cambridge M/A/B mark types | Summary narrative (AI-generated 2–3 sentences) | Summary narrative |
| PT-13 | Rule-based adjustments | Next step advice (one concrete action) | (next step implied) |
| PT-21 | Rate limiting | Google OAuth login | Google sign-in |
| PT-22 | Input validation | Rate limiting (20 req/60s per IP, in-process) | Rate limiting |
| PT-23 | Confidence indicator | Health API endpoint | /api/health endpoint |
| PT-24 | Handwriting font for marks | Flag API endpoint | /api/flag endpoint |

The TRACEABILITY_MATRIX PT-01 through PT-25 names are a third, independent naming scheme distinct from both MASTER_FEATURE_REGISTER.md and ENGINEERING_AUDIT.md.

**Correct state:**  
PT-01 through PT-25 names in the TRACEABILITY_MATRIX must match MASTER_FEATURE_REGISTER.md Section A exactly. The MASTER_FEATURE_REGISTER.md names are the canonical names for the blueprint.

**Proposed correction:**  
Rewrite TRACEABILITY_MATRIX.md Section 1 so that PT-NN feature names match MASTER_FEATURE_REGISTER.md Section A exactly. Update page references, journey references, and acceptance criteria references to be consistent with the corrected names.

---

## D-10: DATA_AND_DOMAIN_SPEC.md references "RISK-05" for schema migration decision but should reference DECISION-01

**Type:** Cross-reference error — ID mismatch  
**Severity:** Medium  
**Location:** `docs/ilap-blueprint/DATA_AND_DOMAIN_SPEC.md` Section 5

**Current state:**  
Section 5 of DATA_AND_DOMAIN_SPEC.md states: "Migration strategy (Phase 3 decision): Decision documented in `RISKS_AND_OPEN_DECISIONS.md` as RISK-05"

**Correct state:**  
The schema migration strategy is documented as DECISION-01 in RISKS_AND_OPEN_DECISIONS.md, not RISK-05. RISK-05 is "Anonymous user data linkage on sign-up".

**Proposed correction:**  
In DATA_AND_DOMAIN_SPEC.md Section 5, change "RISK-05" to "DECISION-01".

---

## D-11: Thinka journey coverage — 13 Thinka journeys all have ILAP coverage but numbering shifted

**Type:** Journey coverage verification  
**Severity:** Medium  
**Location:** `docs/thinka-research/USER_JOURNEYS.md`; `docs/ilap-blueprint/USER_JOURNEYS.md`

**Current state:**  
Thinka has 13 documented journeys (JOURNEY-01 through JOURNEY-13 in `thinka-research/USER_JOURNEYS.md`). The ILAP blueprint has 20 journeys (JOURNEY-01 through JOURNEY-20 in `ilap-blueprint/USER_JOURNEYS.md`). Coverage mapping:

| Thinka Journey | Title | ILAP Coverage |
|----------------|-------|---------------|
| Thinka J-01 | Student creates and completes self-directed practice | ILAP JOURNEY-01 (direct adaptation) |
| Thinka J-02 | Student completes teacher assignment | ILAP JOURNEY-02 (direct adaptation) |
| Thinka J-03 | Student submits handwritten answer (photo) | ILAP JOURNEY-03 (direct adaptation) |
| Thinka J-04 | Student uses AI Tutor for revision planning | ILAP JOURNEY-04 (direct adaptation) |
| Thinka J-05 | Teacher creates and distributes assignment | ILAP JOURNEY-05 (direct adaptation) |
| Thinka J-06 | Teacher marks paper-based test (batch OCR) | ILAP JOURNEY-06 (direct adaptation, P2) |
| Thinka J-07 | Teacher generates an answer key | ILAP JOURNEY-07 (direct adaptation, P2) |
| Thinka J-08 | Teacher examines class performance | ILAP JOURNEY-08 (direct adaptation) |
| Thinka J-09 | Student studies using notes, summaries and flashcards | ILAP JOURNEY-09 (direct adaptation) |
| Thinka J-10 | Admin reviews school-wide performance | ILAP JOURNEY-10 (direct adaptation, P3) |
| Thinka J-11 | Student monitors progress and identifies weaknesses | ILAP JOURNEY-11 (direct adaptation) |
| Thinka J-12 | Student completes first-time onboarding | ILAP JOURNEY-12 (direct adaptation) |
| Thinka J-13 | Student fixes mistakes after a practice | ILAP JOURNEY-13 (direct adaptation) |

All 13 Thinka journeys have direct ILAP coverage. No Thinka journey is missing from the ILAP blueprint. This is a positive finding — no discrepancy exists for journey coverage.

**Note:** The ILAP JOURNEY numbering differs from Thinka numbering in some aspects (e.g., Admin journey is Thinka J-10 → ILAP JOURNEY-10; Fix Mistakes is Thinka J-13 → ILAP JOURNEY-13). The ILAP blueprint adds 7 additional journeys (JOURNEY-14 through JOURNEY-20) covering PaperTrail-specific and new ILAP workflows. This is correct.

**No correction needed** for journey coverage.

---

## D-12: QA_AND_ACCEPTANCE_FRAMEWORK.md acceptance criteria total (191) conflicts with TRACEABILITY_MATRIX.md total (~216)

**Type:** Count inconsistency  
**Severity:** Medium  
**Location:** `docs/ilap-blueprint/QA_AND_ACCEPTANCE_FRAMEWORK.md` Section 10; `docs/ilap-blueprint/TRACEABILITY_MATRIX.md` Section 8

**Current state:**  
QA_AND_ACCEPTANCE_FRAMEWORK.md Section 10 states: "Total: ~191" acceptance criteria across all spec documents.  
TRACEABILITY_MATRIX.md Section 8 states: "Total: ~216" acceptance criteria across all spec documents.

The count discrepancy is 25. The QA framework also does not include SCHOOL_ADMIN_SPEC.md in its tally (it lists ~15 for INTEGRATION_REQUIREMENTS.md but omits SCHOOL_ADMIN_SPEC.md's 26 criteria):

QA Framework breakdown: 65 (Student) + 55 (Teacher) + 26 (School Admin) omitted + ~30 (Assessment) + ~15 (Integration) = missing 26 from admin
Traceability Matrix breakdown: 65 + 55 + 26 + ~30 + ~15 + ~25 (QA doc) = ~216

The QA framework itself has 25 criteria (Section 6–8 quality thresholds) which are referenced by the traceability matrix but not counted in the QA framework's own total.

**Proposed correction:**  
In QA_AND_ACCEPTANCE_FRAMEWORK.md Section 10, add SCHOOL_ADMIN_SPEC.md row (26 criteria) and QA_AND_ACCEPTANCE_FRAMEWORK.md itself (~25 criteria) to reach consistency with the TRACEABILITY_MATRIX total of ~216. Update total to ~216.

---

## D-13: MASTER_FEATURE_REGISTER.md Section B TH-26 and TH-28 have contradictory dispositions within the same document

**Type:** Internal contradiction  
**Severity:** Medium  
**Location:** `docs/ilap-blueprint/MASTER_FEATURE_REGISTER.md` Section B (rows TH-26, TH-28) and Section D (EXCL-06, EXCL-07)

**Current state:**  
In Section B of MASTER_FEATURE_REGISTER.md:
- TH-26 Study Buddy System: Priority=P3, In ILAP?=DEFERRED, Disposition="Social feature; deferred to P3"
- TH-28 Parent Weekly Report: Priority=P3, In ILAP?=DEFERRED, Disposition="Weekly email to parent; deferred to P3"

But in Section D:
- EXCL-06: "Study buddy social system" — explicitly excluded
- EXCL-07: "Parent weekly email report" — explicitly excluded

These two sections directly contradict each other. The same features (TH-26 and TH-28) cannot be simultaneously "DEFERRED to P3" and "explicitly excluded."

**Proposed correction:**  
Per D-04, remove EXCL-06 and EXCL-07 from Section D entirely. The correct disposition for both is DEFER (they remain in scope for P3+). Section B dispositions (DEFERRED to P3) are correct and must be retained. Section D entries must be deleted.

---

## D-14: README.md EXCL notation conflicts with corrected scope

**Type:** Cross-reference error  
**Severity:** Low  
**Location:** `docs/ilap-blueprint/README.md` Scope summary table

**Current state:**  
README.md states "Features explicitly excluded: 8" in the scope summary.

**Correct state:**  
Following D-04 corrections, there are only 2 genuine exclusions (language test modules, professional exam support). The other 6 "EXCL" items are TH features reclassified to DEFER.

**Proposed correction:**  
Update README.md scope summary to reflect corrected counts:
- Features explicitly excluded: 2 (non-TH scope items)
- Thinka features deferred to Phase 4+: 5 (TH-26, TH-28, TH-39, TH-43, TH-46)

---

## D-15: IMPLEMENTATION_ROADMAP.md Section 6 Phase 3 feature list includes TH-39 as an included feature but it is listed as EXCL-04 in MASTER_FEATURE_REGISTER.md

**Type:** Cross-reference error  
**Severity:** Low  
**Location:** `docs/ilap-blueprint/IMPLEMENTATION_ROADMAP.md` Section 6; `docs/ilap-blueprint/MASTER_FEATURE_REGISTER.md` Section D

**Current state:**  
IMPLEMENTATION_ROADMAP.md Section 6 "Phase 3 — School admin + multi-workspace" includes:
"School workspace model: TH-36, TH-37, TH-38, TH-39, TH-41"

This includes TH-39 (Custom School Domain and PWA) in the Phase 3 feature list. However, MASTER_FEATURE_REGISTER.md Section D lists this as EXCL-04 "excluded."

**Correct state:**  
Following D-04, TH-39 should be DEFER (Phase 3+), which actually aligns with the roadmap's inclusion of TH-39 in Phase 3. The roadmap is therefore more correct than the MASTER_FEATURE_REGISTER on this point.

**Proposed correction:**  
After D-04 corrections reclassify TH-39 as DEFER, the IMPLEMENTATION_ROADMAP.md Phase 3 inclusion of TH-39 is correct and consistent. No change needed to the roadmap on this specific point (the roadmap will be corrected for Section 7 and Section 9 by D-05 and D-06).

---

## D-16: TRACEABILITY_MATRIX.md references JOURNEY-14 for fix-mistakes but TH-49 traceability row in Section 2.2 references JOURNEY-14 which the User Journeys document calls JOURNEY-13

**Type:** Cross-reference error — journey numbering  
**Severity:** Low  
**Location:** `docs/ilap-blueprint/TRACEABILITY_MATRIX.md` Section 2.2 (row TH-49); `docs/ilap-blueprint/USER_JOURNEYS.md`

**Current state:**  
TRACEABILITY_MATRIX.md Section 2.2 row TH-49: "Fix mistakes workflow | PAGE-08, PAGE-12 | J-14 | AC-S-33, AC-S-34 | P1"

USER_JOURNEYS.md in the blueprint labels the fix-mistakes journey as JOURNEY-13 (not JOURNEY-14).

However, looking at the blueprint USER_JOURNEYS.md, JOURNEY-13 is "Student fixes mistakes after a practice" and JOURNEY-14 is "Anonymous student marks a built-in question (PaperTrail demo mode)."

So the traceability matrix references J-14 for TH-49 (Fix Mistakes) but the blueprint USER_JOURNEYS.md labels this as JOURNEY-13. This is a cross-reference error.

**Proposed correction:**  
In TRACEABILITY_MATRIX.md Section 2.2, change J-14 to J-13 for TH-49 (Fix mistakes workflow). Also check PT-25 row in Section 1 which also references J-14 for the same feature — same correction needed.

---

## Summary table

| ID | Title | Severity | Files affected | Action |
|----|-------|----------|----------------|--------|
| D-01 | TRACEABILITY_MATRIX.md TH IDs are completely wrong (TH-01–TH-35) | Critical | TRACEABILITY_MATRIX.md | Rewrite TH sections with correct IDs |
| D-02 | TRACEABILITY_MATRIX.md excluded TH features list is based on wrong ID scheme | Critical | TRACEABILITY_MATRIX.md | Revise Section 2.5 |
| D-03 | TH-46 (Chapter Video Lessons) marked EXCL but must be DEFER | Critical | MASTER_FEATURE_REGISTER.md | Reclassify TH-46 to DEFER |
| D-04 | EXCL items TH-26, TH-28, TH-39, TH-43, TH-46 are Thinka features, must be DEFER | Critical | MASTER_FEATURE_REGISTER.md | Reclassify all 5 to DEFER |
| D-05 | IMPLEMENTATION_ROADMAP.md Section 7 uses wrong RISK-IDs for blocking decisions | High | IMPLEMENTATION_ROADMAP.md | Fix ID references to DECISION-01, DECISION-02, RISK-04, RISK-03, RISK-07 |
| D-06 | IMPLEMENTATION_ROADMAP.md Section 9 uses wrong EXCL IDs and includes Thinka features | High | IMPLEMENTATION_ROADMAP.md | Update Section 9 after EXCL/DEFER corrections |
| D-07 | Feature count "94" is wrong due to double-counting EXCL dispositions | High | PHASE_2_FINAL_REPORT.md, TRACEABILITY_MATRIX.md, MASTER_FEATURE_REGISTER.md | Correct count to 86 unique features |
| D-08 | Two conflicting EXCL-01 through EXCL-08 lists in different documents | High | TRACEABILITY_MATRIX.md, MASTER_FEATURE_REGISTER.md | Unify to single canonical list |
| D-09 | TRACEABILITY_MATRIX.md PT-01–PT-25 names don't match MASTER_FEATURE_REGISTER.md | High | TRACEABILITY_MATRIX.md | Align PT names to MASTER_FEATURE_REGISTER.md |
| D-10 | DATA_AND_DOMAIN_SPEC.md references RISK-05 instead of DECISION-01 | Medium | DATA_AND_DOMAIN_SPEC.md | Change RISK-05 to DECISION-01 |
| D-11 | Thinka journey coverage — all 13 covered (positive finding) | — | No action | No correction needed |
| D-12 | Acceptance criteria count 191 vs 216 conflict between two documents | Medium | QA_AND_ACCEPTANCE_FRAMEWORK.md | Add missing rows to tally |
| D-13 | TH-26 and TH-28 simultaneously DEFERRED and EXCL in same document | Medium | MASTER_FEATURE_REGISTER.md | Remove EXCL-06 and EXCL-07 from Section D |
| D-14 | README.md says "8 explicitly excluded" — incorrect after corrections | Low | README.md | Update scope summary |
| D-15 | IMPLEMENTATION_ROADMAP.md Phase 3 includes TH-39 but master register has it as EXCL-04 | Low | No action after D-04 applied | Resolved by D-04 |
| D-16 | TH-49 Fix Mistakes referenced as J-14 but should be J-13 in blueprint journeys | Low | TRACEABILITY_MATRIX.md | Change J-14 → J-13 for TH-49 and PT-25 |
