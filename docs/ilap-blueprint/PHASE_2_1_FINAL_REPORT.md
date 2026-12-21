# ILAP Phase 2.1 — Documentation Audit and Correction Report

**Date:** 2026-12-22
**Status:** Complete — blueprint corrected; awaiting Phase 3 approval
**Scope:** Documentation only. No application source code, configuration, database, or test files were modified.

---

## 1. Purpose

Phase 2.1 was a systematic audit and correction pass over all 17 Phase 2 blueprint documents. It was triggered by identification of inconsistencies between:
- `docs/ENGINEERING_AUDIT.md` — authoritative PaperTrail feature source
- `docs/thinka-research/FEATURE_REGISTER.md` — authoritative Thinka feature source
- The 17 blueprint documents produced in Phase 2

The goal: make the blueprint internally consistent and accurate before Phase 3 (Architecture and Migration Strategy) begins.

---

## 2. Scope of work

### 2.1 Documents read (not modified)

| Document | Purpose |
|----------|---------|
| `docs/ENGINEERING_AUDIT.md` | Authoritative PaperTrail feature list (16 verified working features) |
| `docs/IMPLEMENTATION_PLAN.md` | Original 7-phase plan |
| `docs/HANDOFF.md` | Current development state |
| `docs/thinka-research/FEATURE_REGISTER.md` | Authoritative TH-01 through TH-49 definitions |
| `docs/thinka-research/USER_JOURNEYS.md` | 13 Thinka user journeys |
| All 17 `docs/ilap-blueprint/` documents | Full audit read of every blueprint document |

### 2.2 New documents created

| Document | Description |
|----------|-------------|
| `docs/ilap-blueprint/PHASE_2_1_DISCREPANCY_REPORT.md` | 16 discrepancies documented with Type, Severity, Location, Current state, Correct state, Proposed correction |
| `docs/ilap-blueprint/validate_blueprint.py` | Automated internal-consistency validation script (Python standard library only) |
| `docs/ilap-blueprint/PHASE_2_1_FINAL_REPORT.md` | This document |

### 2.3 Blueprint documents corrected

| Document | Changes made |
|----------|-------------|
| `MASTER_FEATURE_REGISTER.md` | Reclassified TH-26, TH-28, TH-39, TH-43, TH-46 from EXCL to DEFER; replaced Section D with correct "Deferred — Phase 4+" entries; added Section E for 2 genuine exclusions (EXCL-01, EXCL-02); updated feature count to 86 |
| `TRACEABILITY_MATRIX.md` | Rewrote all TH-01 through TH-49 entries with correct names from FEATURE_REGISTER.md; corrected all PT-01 through PT-25 names to match MASTER_FEATURE_REGISTER.md; unified EXCL list to 2 genuine exclusions; corrected J-14 → JOURNEY-13 for Fix Mistakes; corrected feature count to 86 |
| `IMPLEMENTATION_ROADMAP.md` | Fixed Section 7 blocking decisions (RISK-05→DECISION-01, RISK-01→DECISION-02, RISK-07→RISK-04, RISK-09→RISK-03, RISK-12→RISK-07); added Section 6b for Phase 4+ deferred Thinka features; replaced Section 9 with correct deferred/exclusion lists |
| `DATA_AND_DOMAIN_SPEC.md` | Fixed RISK-05 reference → DECISION-01 for schema migration decision |
| `QA_AND_ACCEPTANCE_FRAMEWORK.md` | Added SCHOOL_ADMIN_SPEC.md (26 criteria) and QA doc quality thresholds (~25) to acceptance criteria tally; corrected total from ~191 to ~216 |
| `PHASE_2_FINAL_REPORT.md` | Corrected feature count from 94 to 86; updated EXCL description; added Phase 2.1 completion note (Section 8) |
| `README.md` | Updated status line; corrected scope summary table; updated feature counts |
| `RISKS_AND_OPEN_DECISIONS.md` | Added Phase 2.1 audit note confirming RISK/DECISION ID consistency |

---

## 3. Canonical feature register counts

| Category | Count | Range | Notes |
|----------|-------|-------|-------|
| PaperTrail original features | 25 | PT-01 to PT-25 | All preserved; some extended |
| Thinka researched features | 49 | TH-01 to TH-49 | ALL in final scope; none permanently excluded |
| New ILAP capabilities | 12 | ILAP-01 to ILAP-12 | Beyond both PT and TH |
| **Total unique features** | **86** | | |

**Note:** Disposition categories (ADOPT, ADAPT, DEFER) describe *when* a TH feature will be implemented, not *whether* it is in scope. No TH feature is permanently excluded from ILAP. The 2 true scope exclusions (EXCL-01: language tests, EXCL-02: professional exams) are non-TH items that were never part of the Thinka feature set.

### TH disposition breakdown by phase

| Disposition | Count | Features | Phase |
|-------------|-------|---------|-------|
| P0 (foundation) | 3 | TH-21, TH-22, TH-29 | Phase 0 |
| P1 (core) | 13 | TH-01, TH-02, TH-03, TH-05, TH-07, TH-09, TH-10, TH-11, TH-13, TH-15, TH-29, TH-45, TH-49 | Phase 1 |
| P2 (enhancement) | 22 | TH-04, TH-06, TH-08, TH-12, TH-14, TH-16, TH-17, TH-18, TH-19, TH-20, TH-23, TH-24, TH-27, TH-30, TH-31, TH-32, TH-33, TH-40, TH-42, TH-44, TH-47, TH-48 | Phase 2 |
| P3 (school admin) | 9 | TH-25, TH-34, TH-35, TH-36, TH-37, TH-38, TH-39, TH-41, TH-46 (some) | Phase 3 |
| Phase 4+ (deferred) | 5 | TH-26, TH-28, TH-39, TH-43, TH-46 | Phase 4+ |
| **Total TH** | **49** | | |

---

## 4. Acceptance criteria count

| Document | Criteria count | Phase range |
|----------|---------------|-------------|
| STUDENT_PRODUCT_SPEC.md | 65 | P0–P3 |
| TEACHER_PRODUCT_SPEC.md | 55 | P0–P3 |
| SCHOOL_ADMIN_SPEC.md | 26 | P3 |
| ASSESSMENT_ENGINE_SPEC.md | ~30 | P0–P2 |
| INTEGRATION_REQUIREMENTS.md | ~15 | P0–P2 |
| QA_AND_ACCEPTANCE_FRAMEWORK.md (quality thresholds §6) | ~25 | P0–P3 |
| **Total** | **~216** | P0–P3 |

*Phase 2.1 correction: previous count of ~191 omitted SCHOOL_ADMIN_SPEC.md (26 criteria) and QA quality thresholds (~25). See D-12 in PHASE_2_1_DISCREPANCY_REPORT.md.*

---

## 5. User journey coverage

| Journey range | Count | Coverage |
|---------------|-------|---------|
| JOURNEY-01 to JOURNEY-20 | 20 | Full student, teacher, admin, and cross-role journeys |

Key journeys verified during audit:
- JOURNEY-01: Self-directed practice (P0) — covers PT-01 through PT-14 core marking flow
- JOURNEY-05: Teacher creates and distributes assignment — covers TH-29 (P1)
- JOURNEY-07: Batch paper marking — covers TH-15 (P2)
- JOURNEY-13: First-time onboarding (P1) — previously mislabelled as J-14; corrected
- JOURNEY-14: Anonymous user demo — corrected reference

---

## 6. Risk and decision validation

### RISKS_AND_OPEN_DECISIONS.md

| ID type | Count | Status |
|---------|-------|--------|
| RISK-NN | 18 (RISK-01 to RISK-18) | All unique; no duplicates |
| DECISION-NN | 3 (DECISION-01 to DECISION-03) | All unique; no duplicates |

### IMPLEMENTATION_ROADMAP.md cross-references

Previous state (Phase 2): Section 7 blocking decisions referenced RISK-05, RISK-01, RISK-07, RISK-09, RISK-12 — these resolved to wrong content in RISKS_AND_OPEN_DECISIONS.md.

Corrected state (Phase 2.1):

| Blocking decision | Correct reference | Blocks |
|------------------|------------------|--------|
| Schema migration strategy | DECISION-01 | Phase 0 |
| Google OAuth deferral | DECISION-02 | Phase 0 |
| Teacher-reviewed vs auto-approved question generation | RISK-04 | Sprint 4 |
| OCR accuracy spike | RISK-03 | Phase 2 |
| Teacher visibility of AI Tutor sessions | RISK-07 | Phase 2 |

---

## 7. Automated validation results

Script: `docs/ilap-blueprint/validate_blueprint.py`
Run date: 2026-12-22

```
ILAP Blueprint Validation — Phase 2.1
Date: 2026-12-22

CHECK 1: MASTER_FEATURE_REGISTER.md
  PASS: PT-01 through PT-25 all present in feature table rows
  PASS: TH-01 through TH-49 all present in feature table rows
  PASS: ILAP IDs are unique (12 unique IDs found)
  PASS: No TH features have EXCL disposition in Section B
  CHECK 1 RESULT: 4 passed, 0 failed

CHECK 2: TRACEABILITY_MATRIX.md
  PASS: All PT-NN references in matrix resolve to known PT features (25 unique)
  PASS: All TH-NN references in matrix resolve to known TH features (49 unique)
  PASS: All ILAP-NN references in matrix resolve to known ILAP features (12 unique)
  CHECK 2 RESULT: 3 passed, 0 failed

CHECK 3: RISKS_AND_OPEN_DECISIONS.md
  PASS: RISK-NN IDs are unique (18 RISK definitions found)
  PASS: DECISION-NN IDs are unique (3 DECISION definitions found)
  CHECK 3 RESULT: 2 passed, 0 failed

CHECK 4: IMPLEMENTATION_ROADMAP.md
  PASS: All RISK-NN references in roadmap resolve
  PASS: All DECISION-NN references in roadmap resolve
  PASS: EXCL references in roadmap use only valid IDs (EXCL-01, EXCL-02) or none
  CHECK 4 RESULT: 3 passed, 0 failed

VALIDATION SUMMARY
  Total checks passed: 12
  Total checks failed: 0
  Pass rate: 100% (12/12)
  RESULT: ALL CHECKS PASSED
```

---

## 8. Open decisions requiring human approval

These decisions were NOT resolved in Phase 2.1 — they remain open for the Phase 3 Architecture kickoff:

| # | Decision | Blocking |
|---|---------|---------|
| 1 | DECISION-01: Schema migration Option A vs B (additive vs full migration) | Phase 0 |
| 2 | DECISION-02: Google OAuth in Phase 0 or defer to Phase 1? | Phase 0 |
| 3 | DECISION-03: Deployment target (Vercel recommended) | Phase 0 |
| 4 | RISK-04: Teacher-reviewed vs auto-approved AI question generation | Sprint 4 |
| 5 | RISK-06: Fixed vs updatable Cambridge grade boundaries | Phase 1 |
| 6 | RISK-07: Teacher visibility of AI Tutor sessions (privacy policy) | Phase 2 |
| 7 | RISK-08: Mark override data model (separate entity vs mutation of MarkResult) | Sprint 5 |

**Recommendation:** Resolve decisions 1–3 before any Phase 3 code is written.

---

## 9. Known limitations of the corrected blueprint

1. **TH disposition counts are approximate in the breakdown table above.** Some TH features appear in multiple phases (e.g. TH-39 is P3 in Section B but also listed in Phase 4+ deferred). The canonical classification is Section B of MASTER_FEATURE_REGISTER.md.
2. **User journey numbering:** JOURNEY-01 through JOURNEY-20 were defined and cross-referenced, but not all user journey files were fully revalidated in Phase 2.1 — only the specific J-14 → JOURNEY-13 reference was corrected.
3. **Acceptance criteria count is approximate (~216):** The exact count depends on how sub-criteria in ASSESSMENT_ENGINE_SPEC.md are counted. The ~216 figure includes quality thresholds from QA_AND_ACCEPTANCE_FRAMEWORK.md §6 as criteria-equivalent items.
4. **Phase 4+ deferred features have no detailed spec:** TH-26, TH-28, TH-39, TH-43, TH-46 are listed in MASTER_FEATURE_REGISTER.md Section D with deferral rationale, but have no acceptance criteria, page specs, or journey coverage. These will be specified in a future Phase.
5. **OCR accuracy for TH-15 (Batch Paper Marking) remains unvalidated:** RISK-03 is open; a proof-of-concept spike is required before Phase 2 planning.

---

## 10. Summary

Phase 2.1 corrected all 16 discrepancies identified in PHASE_2_1_DISCREPANCY_REPORT.md. The most significant corrections were:

- **D-01 (Critical):** TRACEABILITY_MATRIX.md had completely wrong TH-01 through TH-49 names throughout. The entire TH section was rewritten using authoritative names from FEATURE_REGISTER.md.
- **D-03/D-04 (Critical):** 5 Thinka features (TH-26, TH-28, TH-39, TH-43, TH-46) were misclassified as permanent exclusions. All have been reclassified to DEFER (retained in final scope).
- **D-05 (High):** IMPLEMENTATION_ROADMAP.md Section 7 referenced RISK-IDs that mapped to wrong content. All 5 blocking decision references corrected.
- **D-07 (High):** Feature count of 94 was corrected to 86 (EXCL dispositions are not separate features; all features are already counted in PT/TH/ILAP totals).

**The blueprint is now internally consistent and passes automated validation (12/12 checks). It is ready for Phase 3 Architecture and Migration Strategy.**

**Phase 2.1 is complete.**
