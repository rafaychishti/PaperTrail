# ILAP Product Blueprint — README

**Version:** 1.0  
**Date:** 2026-12-22  
**Branch:** `ilap/thinka-rebuild`  
**Status:** Phase 2.1 complete — documentation corrected; awaiting Phase 3 approval

---

## Purpose

This directory is the authoritative Phase 2 engineering-ready product specification for the ILAP application. It was created by synthesising:

- 49 Thinka features researched across 14 Phase 1 documents
- 25 existing PaperTrail features verified against the codebase
- Phase 1.1 validation (6 corrections applied)
- Phase 1.2 gap closure (4 new features: TH-46, TH-47, TH-48, TH-49)
- Direct codebase inspection: 12 routes, 3 components, 11 lib modules, Supabase schema, tests

No application source code was modified during Phase 2.

---

## Document index

| File | Purpose |
|------|---------|
| `README.md` | This file — blueprint overview and document index |
| `PRODUCT_VISION.md` | Product definition, target users, differentiation |
| `MASTER_FEATURE_REGISTER.md` | Complete feature inventory (25 PT + 49 TH + 12 ILAP + exclusions) |
| `STUDENT_PRODUCT_SPEC.md` | Complete student experience specification |
| `TEACHER_PRODUCT_SPEC.md` | Complete teacher experience specification |
| `ASSESSMENT_ENGINE_SPEC.md` | AI marking and assessment engine requirements |
| `SCHOOL_ADMIN_SPEC.md` | School administration and permissions |
| `PAGE_AND_NAVIGATION_SPEC.md` | Page-by-page requirements and navigation |
| `USER_JOURNEYS.md` | 20 end-to-end ILAP user journeys |
| `DATA_AND_DOMAIN_SPEC.md` | Conceptual data entities and relationships |
| `DESIGN_SYSTEM_SPEC.md` | Visual direction and interaction system |
| `INTEGRATION_REQUIREMENTS.md` | External services and AI integrations |
| `QA_AND_ACCEPTANCE_FRAMEWORK.md` | Testing strategy and acceptance criteria |
| `IMPLEMENTATION_ROADMAP.md` | Dependency-aware priorities (P0–P3) |
| `RISKS_AND_OPEN_DECISIONS.md` | Uncertainties and decisions requiring approval |
| `TRACEABILITY_MATRIX.md` | Links between features, pages, journeys and tests |
| `PHASE_2_FINAL_REPORT.md` | Executive summary and completion assessment |

---

## ID conventions

Stable identifiers used throughout all documents:

| Prefix | Meaning | Examples |
|--------|---------|---------|
| `PT-NN` | PaperTrail original feature | PT-01 through PT-25 |
| `TH-NN` | Thinka researched feature | TH-01 through TH-49 |
| `ILAP-NN` | New ILAP capability (beyond PT and TH) | ILAP-01 through ILAP-12 |
| `EXCL-NN` | Explicitly excluded feature | EXCL-01 through EXCL-08 |
| `PAGE-NN` | ILAP page or screen | PAGE-01 through PAGE-37 |
| `JOURNEY-NN` | End-to-end user journey | JOURNEY-01 through JOURNEY-20 |
| `AC-NN` | Acceptance criterion | Within each feature or page spec |
| `RISK-NN` | Identified risk or open decision | RISK-01 through RISK-18 |

---

## Scope summary

| Category | Count | Notes |
|----------|-------|-------|
| PaperTrail features accounted for | 25 | PT-01 to PT-25 |
| Thinka features with disposition | 49 | TH-01 to TH-49; all in final scope |
| New ILAP capabilities added | 12 | ILAP-01 to ILAP-12 |
| **Total unique features** | **86** | |
| Thinka features deferred to Phase 4+ | 5 | TH-26, TH-28, TH-39, TH-43, TH-46 |
| True scope exclusions (non-TH features) | 2 | Language tests, professional exams |
| Pages specified | 37 | PAGE-01 to PAGE-37 |
| User journeys documented | 20 | JOURNEY-01 to JOURNEY-20 |
| Data entities defined | 24 | |

*Phase 2.1 correction: "Features explicitly excluded: 8" revised. 5 of the previous 8 EXCL items were confirmed Thinka features and reclassified to DEFER. Only 2 genuine scope exclusions remain.*

---

## Relationship to other documentation

- Research basis: `docs/thinka-research/` (14 documents)
- Existing audit: `docs/ENGINEERING_AUDIT.md`
- Current handoff state: `docs/HANDOFF.md`
- Phase 2 must be approved before Phase 3 (Architecture and Migration Strategy) begins.

---

## Phase 2 boundary

This specification covers product requirements, data requirements, and implementation planning only. It does not modify:

- Application source code
- Database schema
- Configuration files
- Package dependencies
- Supabase project settings

All such changes are Phase 3 and later.
