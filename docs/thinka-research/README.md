# Phase 1 — Thinka Reverse Engineering: Research Overview

**Project:** ILAP / PaperTrail AI  
**Branch:** `ilap/thinka-rebuild`  
**Phase:** 1 (Phase 1 + 1.1 + 1.2) — Research only. No implementation performed.  
**Research dates:** Phase 1: 2026-12-21 · Phase 1.1 validation: 2026-12-21 · Phase 1.2 gap closure: 2026-12-22  
**Researcher:** Claude Sonnet 4.6 (AI-assisted reverse engineering)

---

## Scope

Comprehensive reverse-engineering of Thinka (thinka.ai) to establish a reference specification for Thinka-level product parity while preserving all existing PaperTrail features.

This directory contains all research artefacts produced in Phase 1.

---

## Research sources used

| Source | Type | Status |
|--------|------|--------|
| https://docs.thinka.ai/en-US/ | Official documentation index | ACCESSED |
| https://docs.thinka.ai/en-US/personal-teacher/ | Official teacher guide | ACCESSED |
| https://docs.thinka.ai/en-US/personal-student/ | Official student guide | ACCESSED |
| https://docs.thinka.ai/en-US/teacher/ | Official school teacher guide | ACCESSED |
| https://docs.thinka.ai/en-US/admin/ | Official admin/school guide | ACCESSED |
| https://docs.thinka.ai/en-US/more/ | Workspaces, custom domain, install | ACCESSED |
| https://www.thinka.ai/en-GB/teachers | Product marketing — teachers | RATE LIMITED (429) |
| https://www.thinka.ai/en-GB/ | Homepage | RATE LIMITED (429) |
| https://www.thinka.ai/en-US/schools | Schools page | RATE LIMITED (429) |
| https://www.thinka.ai/en-GB/pricing | Pricing page | RATE LIMITED (429) |
| https://www.thinka.ai/en-SG/pricing | SG pricing (alternative locale) | RATE LIMITED (429) |
| https://apps.apple.com/gb/app/thinka-ai-practice-platform/id1529805011 | App Store (UK) | ACCESSED |
| https://apps.apple.com/us/app/thinka-ai-practice-platform/id1529805011 | App Store (US) | ACCESSED |
| https://apps.apple.com/ph/app/thinka-ai-practice-platform/id1529805011 | App Store (PH) — Phase 1.2 | ACCESSED |
| https://toollist.ai/v4/products/thinka | Third-party feature listing | ACCESSED |
| https://navtools.ai/tool/thinka-ai | Third-party feature listing | ACCESSED |
| https://moge.ai/product/thinka | Third-party overview | ACCESSED |
| https://betalist.com/startups/thinka-ai | Product launch listing | ACCESSED |
| Web search (multiple queries) | Secondary sources | ACCESSED |

**Access limitation:** The main thinka.ai marketing website (www.thinka.ai) rate-limited all requests (HTTP 429) throughout this research session. The documentation site (docs.thinka.ai) was fully accessible. Marketing-site content was recovered via web search result snippets and third-party listings.

---

## Deliverables produced

| File | Contents |
|------|----------|
| README.md | This file — research overview and index |
| PRODUCT_OVERVIEW.md | Thinka's overall product structure, positioning, pricing, platform |
| PAGE_INVENTORY.md | All accessible pages, routes, navigation destinations |
| FEATURE_REGISTER.md | Feature-by-feature investigation with IDs, evidence, acceptance criteria |
| TEACHER_EXPERIENCE.md | Teacher workflows and functionality (personal and school) |
| STUDENT_EXPERIENCE.md | Student workflows and functionality |
| ASSESSMENT_ENGINE.md | Assessment, marking and feedback workflows |
| SCHOOL_ADMINISTRATION.md | Institutional and administrative functionality |
| USER_JOURNEYS.md | End-to-end workflow documentation |
| DESIGN_REFERENCE.md | Visual system and interaction patterns |
| EVIDENCE_LEDGER.md | Evidence sources, URLs and confidence classifications |
| PAPERTRAIL_COMPARISON.md | Mapping against all 25 existing PaperTrail features |
| UNKNOWN_AND_GAPS.md | Inaccessible functionality, unresolved questions |
| PHASE_1_FINAL_REPORT.md | Executive summary and Phase 2 recommendations |
| PHASE_1_1_VALIDATION_REPORT.md | Phase 1.1 quality audit report — 6 corrections applied, 3 gaps identified |

---

## Evidence classification key

- **OBSERVED** — Directly inspected in the product (live page viewed).
- **DOCUMENTED** — Explicitly described in official Thinka documentation.
- **INFERRED** — Reasonable conclusion from evidence, not directly confirmed.
- **UNKNOWN** — Could not be established from available sources.

---

## Completion status

Phase 1: 14 deliverables produced. See `PHASE_1_FINAL_REPORT.md` for the full completion assessment and Phase 2 priorities.

Phase 1.1: 6 factual corrections applied to existing documents. 3 coverage gaps identified. See `PHASE_1_1_VALIDATION_REPORT.md`.

Phase 1.2: 3 coverage gaps closed. 4 new feature IDs assigned (TH-46–TH-49). 2 new user journeys added (Journey 12: onboarding, Journey 13: fix mistakes). Feature register now covers 49 features. See `PHASE_1_1_VALIDATION_REPORT.md` supplementary section for gap-closure record.
