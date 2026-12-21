# ILAP — QA and Acceptance Framework

This document defines the quality assurance framework, acceptance criteria organisation, and testing requirements for ILAP.

---

## 1. Framework overview

ILAP has three QA tracks that run in parallel. All three must pass before a feature is considered complete.

| Track | What it verifies | Who owns it |
|-------|-----------------|-------------|
| Functional | Business logic, data correctness, API contracts | Engineering |
| Visual | UI fidelity, responsive behaviour, accessibility | Engineering + Design |
| AI | Marking accuracy, structured output, demo mode reliability | Engineering + Domain |

**Distinction:** Test suites verify code correctness. Feature acceptance verifies product correctness. Both are required. A feature with passing tests but broken user experience is not complete.

---

## 2. Acceptance criteria conventions

Acceptance criteria in the product specs (STUDENT_PRODUCT_SPEC.md, TEACHER_PRODUCT_SPEC.md, etc.) follow this format:

```
AC-{DOMAIN}-{NUMBER}: {Testable statement in present tense}
```

**Domain codes:**

| Code | Domain |
|------|--------|
| S | Student product |
| T | Teacher product |
| A | School admin product |
| AS | Assessment engine |
| D | Data / domain |
| I | Integration |
| Q | QA process itself |

**States:** Each AC has one of three states in any given test run:
- **Pass** — Criterion verified
- **Fail** — Criterion not met; blocks release
- **Partial** — Criterion met with known limitations; documented exception required

---

## 3. Feature completion levels

A feature may be built at different completion levels. The level must be declared before development begins.

| Level | Definition | Acceptable for |
|-------|-----------|----------------|
| **Mocked** | UI implemented; data is hardcoded or seeded; no real API calls | Early design validation; demo without backend |
| **Partial** | Core happy path works with real data; edge cases incomplete | Phase 1 MVP (stated explicitly) |
| **Production-functional** | All acceptance criteria met; error handling; edge cases; tested | Phase 2+ release; ILAP competition demo |

**Rule:** If a feature is Mocked or Partial, the product spec for that feature must be annotated with the declared level and known limitations. Shipping Mocked work without declaring it is a bug, not a feature.

---

## 4. Functional QA track

### 4.1 Unit tests

Required for all pure logic:

| Module | Tests required |
|--------|---------------|
| `lib/rules.ts` | All 6 rules; boundary conditions; edge cases (all M failed → A must fail) |
| `lib/marker.ts` | Fallback chain logic; demo mode detection; structured output parsing |
| Gamification logic | XP award calculations; streak increment/break logic; star level thresholds |
| Grade boundary mapping | All grades A*–U; boundary edge cases |
| SRS scheduling | Next review date calculation; know/don't-know logic |

### 4.2 Integration tests

Required for all API routes and database operations:

| Endpoint | Tests required |
|----------|---------------|
| `POST /api/mark` | Happy path (AI + demo); malformed input; rate limit hit; missing API key |
| `GET /api/attempts` | Student sees own; anon_id fallback; empty state |
| All new ILAP routes (P1+) | Per-route functional tests |
| Supabase RLS | Each role cannot read/write data they should not access |

### 4.3 End-to-end tests

Required for all critical user journeys (priority order):

| Journey | E2E test required |
|---------|------------------|
| JOURNEY-01: Self-directed practice | Yes (P0) |
| JOURNEY-02: Teacher assignment (student side) | Yes (P1) |
| JOURNEY-05: Teacher creates and distributes assignment | Yes (P1) |
| JOURNEY-13: First-time onboarding | Yes (P1) |
| JOURNEY-07: Batch paper marking | Yes (P2) |

**Tool:** Playwright (preferred; works with Next.js App Router).

### 4.4 Regression tests

- Run full unit + integration test suite on every PR.
- E2E tests on staging deploy.
- No feature is complete if it breaks an existing passing test without documented justification.

---

## 5. Visual QA track

### 5.1 Responsive layout verification

All pages (PAGE-01 to PAGE-37) must be verified at three breakpoints:

| Breakpoint | Width | Verification method |
|------------|-------|-------------------|
| Mobile (xs) | 375px | Manual or automated screenshot |
| Tablet (md) | 768px | Manual or automated screenshot |
| Desktop (lg) | 1280px | Manual or automated screenshot |

**Minimum requirement:** No content overflow, no unreadable text, no broken layouts at any breakpoint.

### 5.2 Component visual checks

The following components have strict visual requirements (design identity components):

| Component | Standard |
|-----------|---------|
| Marked script (MarkedScript.tsx) | Must match spec in DESIGN_SYSTEM_SPEC.md §7 exactly |
| Circled score | Handwriting font; circle drawn correctly; not clipped |
| Mark labels (M1✓, A0✗) | Handwriting font; ink-in animation present |
| Progress rail | Filled/empty/flagged states distinct; clickable |
| AI Insights card | Correct sections (Strengths/Improve/Next step); distinct styling |
| Chapter stars | 0–3 stars clearly distinguished; tooltip on hover |

### 5.3 Accessibility verification

All pages must pass:

| Check | Tool |
|-------|------|
| Colour contrast (4.5:1 minimum) | axe-core or Lighthouse |
| Keyboard navigation | Manual walkthrough of each interactive flow |
| Focus indicators visible | Manual check; screenshot evidence |
| Screen reader labels | axe-core ARIA audit |
| Math content | KaTeX MathML renders correctly |
| Reduced motion | Test with `prefers-reduced-motion: reduce` set in OS |

**Standard:** WCAG 2.1 Level AA (from DESIGN_SYSTEM_SPEC.md §14).

### 5.4 Theme verification

Both light and dark themes must be verified for:
- Text legibility
- Component borders and backgrounds
- Mark colour semantics (red must remain red in both themes)
- No invisible elements (white-on-white, black-on-black)

---

## 6. AI QA track

### 6.1 Marking accuracy requirements

The AI marking output must meet these standards before P1 completion:

| Requirement | Threshold |
|------------|-----------|
| Structured JSON output parses without error | 100% of calls |
| Mark awarded ≤ max marks for each point | 100% (enforced by rules engine) |
| Evidence field populated for each mark point | 100% when answer text present |
| evidence field is a quote from the student's answer, not invented | ≥95% (manual audit sample) |
| A-mark correctly withheld when M-mark failed | 100% (rules engine test) |
| Score total equals sum of mark point results | 100% (arithmetic check) |

### 6.2 Demo mode requirements

| Requirement | Threshold |
|------------|-----------|
| Demo mode activates when no API key present | 100% |
| Demo mode returns valid structured output | 100% |
| Demo mode score is deterministic (same input → same output) | 100% |
| Demo mode does not make external API calls | 100% |
| Demo banner displayed when demo mode is active | 100% |

### 6.3 AI Insights quality criteria (P1)

Evaluated by domain expert spot-check on 20 sample submissions:

| Criterion | Standard |
|-----------|---------|
| Summary is specific to the student's answer, not generic | ≥90% |
| Strengths correctly identify what the student did well | ≥85% |
| To-improve points are actionable, not vague | ≥85% |
| Next step recommendation is relevant to the chapter | ≥90% |
| No hallucinated content (claims about answer not in text) | ≥95% |

### 6.4 AI Tutor quality criteria (P1)

| Criterion | Standard |
|-----------|---------|
| Response is Socratic (guides to answer, not gives it directly) | ≥80% |
| Response stays in subject scope | ≥95% |
| Response handles "off-topic" requests gracefully | Manual check |
| No harmful or inappropriate content | 100% |

### 6.5 Question generation quality (P1)

| Criterion | Standard |
|-----------|---------|
| Generated questions parse as valid Question model | 100% |
| Mark scheme has at least 1 mark point | 100% |
| Total marks match sum of mark point max_marks | 100% |
| Generated question is on the requested chapter topic | ≥85% (manual audit) |
| Difficulty label matches actual difficulty (expert assessment) | ≥75% |

---

## 7. Test data requirements

### 7.1 Seed data

A test database seed is required before P1 development. It must include:

| Entity | Quantity |
|--------|---------|
| Subjects | 2 (Mathematics 9709, Physics 9702) |
| Chapters per subject | 5 |
| Questions per chapter | 3 built-in + 2 AI-generated |
| Mark points per question | 3–6 |
| Students | 5 (3 in a class, 2 independent) |
| Teachers | 2 (1 with class, 1 without) |
| Submissions | 20 across students and questions |
| Assignments | 3 (1 published, 1 draft, 1 past due) |

### 7.2 Edge case test data

| Scenario | Required for |
|----------|-------------|
| Student answer with zero marks (all points missed) | Marking display |
| Student answer with full marks (all points awarded) | Marking display; grade boundary |
| Anonymous user submission | PT-18/19 regression |
| Submission from demo mode | Demo mode display |
| Assignment past due date | Late badge display; submission lock |
| Student with 0-day streak | Streak display |
| Student with longest streak = 30 days | Streak milestone |
| Chapter with 0 stars and chapter with 3 stars | Star display |

---

## 8. Release criteria by phase

### Phase 0 (current PaperTrail)

Already shipped. Treated as baseline; regression tests must continue to pass.

### Phase 1 (P0 + P1 features)

Before Phase 1 is considered complete:

- [ ] All P0 and P1 acceptance criteria in STUDENT_PRODUCT_SPEC.md pass
- [ ] All P0 and P1 acceptance criteria in TEACHER_PRODUCT_SPEC.md pass
- [ ] All P0 and P1 acceptance criteria in ASSESSMENT_ENGINE_SPEC.md pass
- [ ] All existing PaperTrail tests pass (no regressions)
- [ ] Marked script component matches design spec exactly
- [ ] Demo mode works with no API keys configured
- [ ] KaTeX renders math in study notes and question text
- [ ] WCAG 2.1 AA verified for student practice flow (JOURNEY-01)
- [ ] Mobile layout verified for all student pages
- [ ] AI marking accuracy meets §6.1 thresholds on 50-answer sample

### Phase 2 (P2 features)

Additional criteria before Phase 2 is complete:

- [ ] All P2 acceptance criteria pass
- [ ] Batch OCR (JOURNEY-07) is production-functional
- [ ] E2E tests cover all 5 priority journeys
- [ ] Dark theme verified on all pages
- [ ] Email invitation flow tested in staging
- [ ] All pages at WCAG 2.1 AA

### Phase 3 (P3 — School Admin)

- [ ] All P3 acceptance criteria in SCHOOL_ADMIN_SPEC.md pass
- [ ] Multi-workspace data isolation verified (AC-A-01)
- [ ] Admin role permissions correctly enforced (AC-A-03)

---

## 9. Known testing gaps (open items)

| Gap | Impact | Resolution path |
|----|--------|----------------|
| No E2E test infrastructure exists yet | P1 risk | Set up Playwright in Phase 1 implementation |
| No test database seed data exists | P1 risk | Create in Phase 1 alongside schema migration |
| AI marking accuracy not formally baselined | P1 risk | Sample 50 student answers during P1 development |
| OCR accuracy against handwritten working unknown | P2 risk | Proof-of-concept spike in Phase 2 planning |
| Dark theme not designed in detail | P1 risk | Design review before dark theme implementation |

---

## 10. Acceptance criteria summary (by spec document)

*Phase 2.1 correction: SCHOOL_ADMIN_SPEC.md (26 criteria) and QA_AND_ACCEPTANCE_FRAMEWORK.md itself (~25 quality thresholds) added to the tally. Total corrected from ~191 to ~216. See PHASE_2_1_DISCREPANCY_REPORT.md D-12.*

| Document | Criteria count | Phase range |
|----------|---------------|-------------|
| STUDENT_PRODUCT_SPEC.md | 65 | P0–P3 |
| TEACHER_PRODUCT_SPEC.md | 55 | P0–P3 |
| SCHOOL_ADMIN_SPEC.md | 26 | P3 |
| ASSESSMENT_ENGINE_SPEC.md | ~30 (see doc) | P0–P2 |
| INTEGRATION_REQUIREMENTS.md | ~15 (see doc) | P0–P2 |
| QA_AND_ACCEPTANCE_FRAMEWORK.md (quality thresholds §6) | ~25 | P0–P3 |
| **Total** | **~216** | P0–P3 |

**Traceability:** Every acceptance criterion is linked to at least one Feature ID (PT-XX, TH-XX, or ILAP-XX) in the MASTER_FEATURE_REGISTER.md. Full cross-reference in TRACEABILITY_MATRIX.md.
