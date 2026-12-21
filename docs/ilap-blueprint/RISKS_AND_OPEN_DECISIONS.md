# ILAP — Risks and Open Decisions

This document catalogues risks, uncertainties, and decisions that require human approval before implementation can proceed. It is not a list of resolved decisions — it is a list of things that are still open.

**Convention:**
- **RISK-NN** — A risk that could affect project success
- **DECISION-NN** — A decision that must be made before a Phase can begin
- Status: **Open** / **Decided** / **Mitigated** / **Deferred**

---

## Critical decisions (must resolve before Phase 0)

### DECISION-01: Schema migration strategy

**Question:** Should existing PaperTrail data be migrated to the new ILAP schema, or should new tables be added alongside the existing ones?

**Option A — Additive (keep `attempts` + `flags`; add new tables around them)**
- Pros: Zero risk to existing data; existing code keeps working; can be done incrementally
- Cons: Two parallel data models creates long-term debt; `attempts` and ILAP `Submission` will diverge; analytics across both is awkward
- Recommended if: Speed is the priority; PaperTrail still needs to work in production during migration

**Option B — Full migration (`attempts` → `Submission`; `flags` → `Flag` extended)**
- Pros: Single clean model; analytics is consistent; no long-term debt
- Cons: Requires a migration script with rollback plan; existing code must be updated at the same time; risk of data loss if migration script has a bug
- Recommended if: There are only small amounts of data in `attempts` today (which appears to be the case)

**Status:** Open — awaiting human decision before Phase 0 begins.

**Recommendation:** Option B. The existing `attempts` table has limited production data (product is in pre-launch state). The long-term debt of maintaining two models is not worth the short-term risk reduction.

---

### DECISION-02: Google OAuth for Phase 0

**Question:** Is Google OAuth required for the Phase 0 release, or can it be deferred to Phase 1?

**Impact:** Google OAuth requires a configured Google Cloud Console project with OAuth consent screen, privacy policy URL, and app verification. This takes 1–3 days to set up and may require domain verification.

**Status:** Open.

**Recommendation:** Defer to Phase 1. Email + password is sufficient for Phase 0 development. Implement Google OAuth in Sprint 1 or 2.

---

### DECISION-03: Deployment target

**Question:** Where will ILAP be hosted?

**Options:**
- Vercel (recommended): Zero-config Next.js deployment; automatic preview deploys on PRs; edge network
- Fly.io: Good for containerised apps; more control
- Self-hosted: Maximum control; maximum maintenance burden

**Status:** Open.

**Recommendation:** Vercel. PaperTrail is likely already on Vercel. No reason to change.

---

## High-priority risks (resolve before Phase 1 Sprint 4)

### RISK-01: AI marking quality degradation with ILAP P1 schema additions

**Risk:** Adding `step_by_step_solution`, `strengths`, and `weaknesses` to the marking output schema (P1) may degrade the quality of the existing mark points (evidence quoting, reason generation) if the prompt becomes too long or if the model prioritises the new fields.

**Probability:** Medium. The marking prompt is already long and complex.

**Impact:** High. Degraded evidence quoting would break PaperTrail's core differentiator (PT-10).

**Mitigation plan:**
1. Keep P1 fields in a separate AI call ("generate insights") rather than adding them to the marking call
2. Only add P1 fields to marking call after A/B testing against 50-answer baseline
3. Fallback: If combined call degrades marking quality, split into two separate calls (mark → then insights)

**Status:** Open — decision needed before Sprint 6.

---

### RISK-02: Spaced repetition scheduling correctness

**Risk:** The SRS algorithm for flashcard scheduling (FlashcardAttempt.next_review_at) may not be calibrated correctly for A-level exam preparation timelines.

**Probability:** Low–Medium.

**Impact:** Low. Flashcards still work; students just review suboptimally.

**Mitigation:** Use a simple SM-2 algorithm as a starting point. Tune in Phase 2 based on user feedback.

**Status:** Mitigated (acceptable risk for P1 launch).

---

### RISK-03: Teacher OCR accuracy for handwritten working

**Risk:** Cambridge A-level students write mathematical working (integrals, matrices, graphs) that is structurally different from prose text. OCR accuracy may be insufficient for meaningful AI marking of batch paper submissions.

**Probability:** Medium. Handwriting OCR on mathematical notation is a known hard problem.

**Impact:** High if unacceptable. TH-15 (Batch Paper Marking) is a major Thinka feature; poor OCR would make it unusable.

**Mitigation plan:**
1. Proof-of-concept spike: scan 10 real Cambridge answer sheets; measure OCR accuracy manually
2. If Claude vision is chosen: test Haiku vs Sonnet vs Opus on a sample batch
3. Set honest accuracy expectations in the UI: "OCR may misread handwriting; teacher review is recommended"
4. Provide "Edit OCR output" before AI marking is triggered

**Status:** Open — spike required before Phase 2 planning.

---

### RISK-04: AI question generation quality and Cambridge syllabus fidelity

**Risk:** AI-generated questions may not be at the correct Cambridge difficulty, may not align with the specific mark scheme conventions (M/A/B), or may be factually incorrect.

**Probability:** Medium–High. Question generation is generative and hard to constrain.

**Impact:** Medium. If questions are poor quality, teachers will not use them and will fall back to manual entry. Practice mode is unaffected.

**Mitigation plan:**
1. Require teacher review and approval before AI-generated questions enter the question bank
2. Build a "flag this question" mechanism visible to teachers
3. Admin can approve/reject generated questions before they become "builtIn"
4. Seed the initial question bank with manually authored questions

**Status:** Open — requires product decision: teacher-reviewed vs auto-approved. DECISION needed.

---

### RISK-05: Anonymous user data linkage on sign-up

**Risk:** PT-18/19 (anon UUID in localStorage) must be linked to the authenticated user on first sign-up. If the linkage fails (tab closed mid-sign-up, localStorage cleared), the student's anonymous history is permanently unrecoverable.

**Probability:** Low for active sign-up flow. Medium for edge cases.

**Impact:** Low. Anonymous history is nice-to-have; losing it is not critical.

**Mitigation:** Current PT approach preserved. Document the limitation in onboarding: "Sign in before practising to save your history automatically."

**Status:** Mitigated (acceptable risk; PT behaviour preserved).

---

### RISK-06: Cambridge grade boundaries

**Risk:** Grade boundaries for Cambridge A-level vary by subject, paper, and sitting. Using fixed boundaries may produce incorrect grades.

**Probability:** High. Cambridge boundaries change each year.

**Impact:** Medium. If a grade is wrong, it undermines trust in the product.

**Mitigation plan:**
1. Phase 0–1: Use approximate historic boundaries as defaults, clearly labelled "indicative grade"
2. Phase 2: Allow admin to update grade boundaries per subject per year
3. Never claim the grade is "official Cambridge" — it is an estimate

**Status:** Open — requires product decision: use fixed indicative or updatable?

---

## Medium-priority risks (address before Phase 2)

### RISK-07: AI Tutor scope creep and misuse

**Risk:** Students may use the AI Tutor to get direct answers to assignment questions, defeating the educational purpose. The tutor may also stray into non-academic topics.

**Probability:** High (this is a known issue with AI tutors in education).

**Impact:** Medium. Undermines the product's educational integrity; could cause reputational harm.

**Mitigation:**
1. System prompt includes explicit Socratic instructions: "guide the student, do not give the answer"
2. Topic constraint: Tutor is scoped to the student's enrolled subjects
3. Rate limiting per session (30 messages) and per day (10 sessions)
4. Session history visible to teachers (opt-in in settings)

**Status:** Open — teacher visibility of AI Tutor sessions requires privacy policy decision.

---

### RISK-08: Mark override data model

**Risk:** When a teacher overrides a mark (TH-13), there is no clear model for how the override is stored vs the original AI result. If the original MarkResult is mutated, the AI's accuracy baseline cannot be measured.

**Probability:** Low (design decision to make early).

**Impact:** Medium. If we can't measure AI accuracy vs teacher corrections, we can't improve the AI.

**Mitigation:** Store teacher override as a separate `MarkOverride` entity linked to `MarkPointResult`, never mutate the original. Compute displayed score from: original + accepted overrides.

**Status:** Open — DECISION needed before Sprint 5.

---

### RISK-09: Streaks and time zone handling

**Risk:** "Daily study" streaks depend on date calculations. If a student is in a different time zone from the server, they may lose a streak unfairly (e.g. they study at 11:30pm local time but the server records it as the next UTC day).

**Probability:** Medium. ILAP targets UK students; most will be UTC/UTC+1.

**Impact:** Low. Streak loss is frustrating but not harmful.

**Mitigation:** Store `DailyStreak.last_study_date` using the student's local date (sent from client), not the server UTC date.

**Status:** Mitigated (design decision documented in DATA_AND_DOMAIN_SPEC §3.15).

---

### RISK-10: Assignment print distribution scalability

**Risk:** Teacher distributing an assignment to 30 students as printed paper (TH-09 print variant) requires generating 30 PDFs. At large class sizes this may be slow or fail.

**Probability:** Low (most printing use cases are small classes; <30 students).

**Impact:** Low–Medium. Teacher-facing; can be retried.

**Mitigation:** Queue PDF generation with progress indicator. Use server-side Puppeteer or a PDF service.

**Status:** Deferred (P2 feature; will address in Phase 2 planning).

---

### RISK-11: Thinka feature parity completeness

**Risk:** Thinka's live product may have features that were not documented in their public documentation and therefore were not captured in Phase 1 research. ILAP could ship a product that is missing Thinka features that users expect.

**Probability:** Medium. Thinka's app is behind authentication; Phase 1 research was limited to public docs and descriptions.

**Impact:** Low for competition demo (judges likely see the Blueprint, not Thinka). Medium for real-world competition once product is live.

**Mitigation:** Phase 1.2 added a gap-analysis pass. All 49 Thinka features have been given explicit disposition in the MASTER_FEATURE_REGISTER.md. Accept remaining uncertainty as a known limitation.

**Status:** Mitigated (accepted residual risk).

---

## Lower-priority risks (monitor, address before Phase 3)

### RISK-12: Supabase RLS policy complexity

**Risk:** As the data model grows, RLS policies become more complex and harder to test. A poorly written RLS policy can silently expose data to the wrong role.

**Mitigation:** Each new table's RLS policy is reviewed before merge. Integration tests explicitly verify cross-role data isolation (STUDENT cannot read TEACHER-only data, etc.).

**Status:** Open — test plan required.

---

### RISK-13: Question bank content moderation

**Risk:** Teachers can upload or manually create questions. Uploaded questions could contain inappropriate content, copyright material, or malformed mark schemes.

**Mitigation (Phase 1):** Teacher-created questions are only visible within that teacher's assignments; they are not shared to the global question bank without admin approval.

**Status:** Mitigated for P1 scope.

---

### RISK-14: Session token security

**Risk:** Next.js App Router cookie handling; Supabase JWT token storage. If tokens are stored insecurely or exposed to XSS, users' sessions can be hijacked.

**Mitigation:** Use Supabase Auth's recommended cookie pattern for Next.js App Router (`@supabase/ssr`). Cookies set as HttpOnly, Secure, SameSite=Lax. CSP headers configured.

**Status:** Open — security review required before P1 launch.

---

### RISK-15: Exam date calendar accuracy

**Risk:** Pre-populated Cambridge exam dates (from TH-24) need to be accurate and updated annually. Stale exam dates would give students incorrect countdown timers.

**Mitigation:** Exam dates are stored as editable data (not hardcoded). Provide mechanism for admin to update annually. Display source ("Cambridge 2026 timetable") so students know where the date comes from.

**Status:** Open — content update mechanism required before Phase 1 release.

---

### RISK-16: PWA offline capability scope

**Risk:** "Offline" mode requires careful scoping. Full offline marking is impossible (requires AI call). Partial offline (read study notes) is achievable. Overpromising offline capability erodes trust.

**Mitigation:** PWA is P3 (deferred). When implemented, clearly define offline-available features (study notes, flashcard review from cache) vs online-required features (practice, marking, AI tutor).

**Status:** Deferred to P3.

---

### RISK-17: Data export and GDPR compliance

**Risk:** UK students have GDPR data subject access rights. ILAP must be able to export a student's data on request and delete it if requested.

**Impact:** Legal compliance requirement.

**Mitigation:** Implement "Export my data" and "Delete my account" in student settings (Phase 1 P1 feature AC-S-55 / AC-S-56 in STUDENT_PRODUCT_SPEC.md).

**Status:** Open — legal review recommended before launch.

---

### RISK-18: AI provider cost at scale

**Risk:** At large scale (10,000+ students submitting answers daily), AI marking costs could become significant.

**Current estimate:** ~$0.001 per answer (Haiku). At 10,000 answers/day = $10/day = ~$300/month. Manageable.

**Mitigation:** Monitor costs via Anthropic dashboard. Implement per-student daily usage limits if needed. Demo mode (free) always available as fallback.

**Status:** Mitigated (acceptable risk at current and projected scale).

---

## Open decisions summary

| Decision | Blocks | Status |
|---------|--------|--------|
| DECISION-01: Schema migration Option A vs B | Phase 0 | **Open** |
| DECISION-02: Google OAuth in Phase 0 | Phase 0 | **Open** |
| DECISION-03: Deployment target | Phase 0 | **Open** |
| RISK-04 decision: Teacher-reviewed vs auto-approved question generation | Sprint 4 | **Open** |
| RISK-06 decision: Fixed vs updatable grade boundaries | Phase 1 | **Open** |
| RISK-07 decision: Teacher visibility of AI Tutor sessions | Phase 2 | **Open** |
| RISK-08 decision: Override data model (separate entity vs mutation) | Sprint 5 | **Open** |

**These decisions must be resolved before the relevant development phase begins.** They should be the first agenda items in the Phase 3 Architecture kickoff meeting.

---

## Phase 2.1 audit note

Phase 2.1 (documentation audit, 2026-12-22) confirmed that RISK-NN and DECISION-NN identifiers in this document are internally consistent and unique. No duplicate IDs were found. The audit also identified that IMPLEMENTATION_ROADMAP.md Section 7 previously referenced wrong RISK-IDs for blocking decisions — this has been corrected in that document to reference DECISION-01, DECISION-02, RISK-04, RISK-03, and RISK-07 correctly. See PHASE_2_1_DISCREPANCY_REPORT.md D-05.
