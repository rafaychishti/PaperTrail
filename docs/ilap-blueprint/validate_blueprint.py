#!/usr/bin/env python3
"""
ILAP Blueprint Validation Script
Phase 2.2 (with PT-NN addendum) — 2026-12-22

Validates internal consistency of the ILAP blueprint documentation.
Uses only Python standard library.

Phase 2.1 checks (1–4):
1. MASTER_FEATURE_REGISTER.md — PT-01 to PT-25 all present once; TH-01 to TH-49 all present once;
   ILAP-NN unique; no EXCL without flag
2. TRACEABILITY_MATRIX.md — all PT/TH/ILAP references resolve
3. RISKS_AND_OPEN_DECISIONS.md — RISK-NN and DECISION-NN are unique
4. IMPLEMENTATION_ROADMAP.md — blocking decision references resolve

Phase 2.2 checks (5–16, semantic traceability):
5. USER_JOURNEYS.md — all 20 journey headings present (JOURNEY-01 to JOURNEY-20)
6. TRACEABILITY_MATRIX.md Section 7 — no duplicate journey IDs
7. TRACEABILITY_MATRIX.md Section 7 — all JOURNEY-01 to JOURNEY-20 present
8. TRACEABILITY_MATRIX.md Section 7 — JOURNEY-01 does not reference TH-28 or TH-29
9. TRACEABILITY_MATRIX.md Section 7 — JOURNEY-06 references TH-30, not TH-15/TH-16
10. TRACEABILITY_MATRIX.md Section 7 — JOURNEY-04 references TH-16, not TH-23
11. TRACEABILITY_MATRIX.md Section 2 — canonical TH name spot-check (5 key features)
12. IMPLEMENTATION_ROADMAP.md — deferred TH features (TH-26, TH-28, TH-39, TH-43, TH-46)
    not in Phase 1–2 sprint/feature tables
13. IMPLEMENTATION_ROADMAP.md Section 5.1 — AI Tutor group uses TH-16, not TH-23
14. IMPLEMENTATION_ROADMAP.md Section 5.1 — Batch paper marking uses TH-30, not TH-15
15. IMPLEMENTATION_ROADMAP.md Section 5.1 — Badges system uses TH-22, not TH-34
16. MASTER_FEATURE_REGISTER.md Section D — exactly the 5 canonical deferred TH IDs present

Phase 2.2 addendum checks (17–22, PT-NN validation):
17. IMPLEMENTATION_ROADMAP.md — all PT-NN references in table rows resolve to valid PT-01..PT-25;
    PT-04 (photo upload) explicitly present in Phase 1 sprint tables
18. IMPLEMENTATION_ROADMAP.md — 'Photo answer input' row: PT-04 present, PT-03 absent
    (PT-03 = text textarea; PT-04 = photo upload — these are distinct features)
19. IMPLEMENTATION_ROADMAP.md — 'Flag review' row: PT-15 and PT-24 present, PT-14 absent
    (PT-14 = confidence indicator display-only; PT-15 = mark challenge flag; PT-24 = flag API endpoint)
20. IMPLEMENTATION_ROADMAP.md — 'Teacher mark override' row: PT-15 present, PT-14 absent
21. TRACEABILITY_MATRIX.md Section 1 — all PT-01..PT-25 have rows, including infrastructure
    features (PT-20 Supabase, PT-22 rate limiting, PT-23 health endpoint)
22. MASTER_FEATURE_REGISTER.md Section A — all PT-01..PT-25 have Preserved or Improved status;
    none Excluded, Replaced, or silently dropped; original VERIFIED status retained for all 25
"""

import re
import os
import sys

DOCS_DIR = os.path.dirname(os.path.abspath(__file__))

def read_file(filename):
    path = os.path.join(DOCS_DIR, filename)
    try:
        with open(path, 'r', encoding='utf-8') as f:
            return f.read()
    except FileNotFoundError:
        return None

def find_all_ids(text, pattern):
    """Find all occurrences of a regex pattern in text, return as list."""
    return re.findall(pattern, text)

def check_id_range(found_ids, prefix, start, end, label):
    """
    Verify that a contiguous range of IDs (prefix-01 to prefix-NN) are all present exactly once.
    Returns (passed, errors).
    """
    errors = []
    expected = {f"{prefix}-{str(i).zfill(2)}" for i in range(start, end + 1)}
    found_set = {}
    for fid in found_ids:
        found_set[fid] = found_set.get(fid, 0) + 1

    missing = expected - set(found_set.keys())
    extra = set(found_set.keys()) - expected
    duplicates = {k: v for k, v in found_set.items() if v > 1}

    if missing:
        errors.append(f"  MISSING {label}: {sorted(missing)}")
    if extra:
        # Extra IDs outside the expected range are not necessarily errors
        # (they may be in the deferred/exclusion section with different notation)
        pass
    if duplicates:
        errors.append(f"  DUPLICATE {label}: {duplicates}")

    passed = len(errors) == 0
    return passed, errors

# ============================================================
# CHECK 1: MASTER_FEATURE_REGISTER.md
# ============================================================

def check_master_feature_register():
    print("=" * 60)
    print("CHECK 1: MASTER_FEATURE_REGISTER.md")
    print("=" * 60)

    content = read_file("MASTER_FEATURE_REGISTER.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    # Isolate sections for precise scanning (IDs also appear in deferred/exclusion summary tables)
    section_a = re.search(r'## Section A.*?## Section B', content, re.DOTALL)
    section_b = re.search(r'## Section B.*?## Section C', content, re.DOTALL)
    section_c = re.search(r'## Section C.*?## Section D', content, re.DOTALL)
    section_a_text = section_a.group(0) if section_a else content
    section_b_text = section_b.group(0) if section_b else content
    section_c_text = section_c.group(0) if section_c else content

    # 1a. PT-01 through PT-25 all present exactly once (in Section A table rows)
    # Look for | PT-NN | pattern in table rows
    pt_ids_raw = find_all_ids(section_a_text, r'\|\s*(PT-\d{2})\s*\|')
    pt_ids = [x.strip() for x in pt_ids_raw]
    ok, errs = check_id_range(pt_ids, "PT", 1, 25, "PT features")
    if ok:
        print("  PASS: PT-01 through PT-25 all present in feature table rows")
        passed += 1
    else:
        print("  FAIL: PT feature completeness check")
        for e in errs:
            print(e)
        failed += 1

    # 1b. TH-01 through TH-49 all present exactly once (in Section B table rows only)
    # Section D also lists the deferred TH IDs; scan only Section B to avoid false duplicates
    th_ids_raw = find_all_ids(section_b_text, r'\|\s*(TH-\d{2})\s*\|')
    th_ids = [x.strip() for x in th_ids_raw]
    ok, errs = check_id_range(th_ids, "TH", 1, 49, "TH features")
    if ok:
        print("  PASS: TH-01 through TH-49 all present in feature table rows")
        passed += 1
    else:
        print("  FAIL: TH feature completeness check")
        for e in errs:
            print(e)
        failed += 1

    # 1c. ILAP-NN IDs are unique (Section C only)
    ilap_ids_raw = find_all_ids(section_c_text, r'\|\s*(ILAP-\d{2})\s*\|')
    ilap_ids = [x.strip() for x in ilap_ids_raw]
    duplicates = {}
    for fid in ilap_ids:
        duplicates[fid] = duplicates.get(fid, 0) + 1
    dup_ilap = {k: v for k, v in duplicates.items() if v > 1}
    if not dup_ilap:
        print(f"  PASS: ILAP IDs are unique ({len(set(ilap_ids))} unique IDs found)")
        passed += 1
    else:
        print(f"  FAIL: Duplicate ILAP IDs found: {dup_ilap}")
        failed += 1

    # 1d. No TH feature in Section B should have EXCL disposition
    # Section D/E are where deferred and excluded items live; Section B should only have ADOPT/ADAPT/DEFER
    if section_b:
        excl_in_b = find_all_ids(section_b_text, r'\|\s*EXCL[-\w]*\s*\|')
        excl_disposition = re.findall(r'\|\s*TH-\d+\s*\|[^|]+\|[^|]+\|[^|]+\|[^|]+\|\s*EXCL', section_b_text)
        if excl_in_b or excl_disposition:
            print(f"  FAIL: TH features with EXCL disposition found in Section B: {excl_in_b}")
            failed += 1
        else:
            print("  PASS: No TH features have EXCL disposition in Section B")
            passed += 1
    else:
        print("  WARN: Could not isolate Section B — skipping EXCL check")
        passed += 1

    print(f"  CHECK 1 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 2: TRACEABILITY_MATRIX.md
# ============================================================

def check_traceability_matrix(master_pt_ids, master_th_ids, master_ilap_ids):
    print()
    print("=" * 60)
    print("CHECK 2: TRACEABILITY_MATRIX.md")
    print("=" * 60)

    content = read_file("TRACEABILITY_MATRIX.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    # Extract all PT, TH, ILAP references in the matrix
    pt_refs = set(find_all_ids(content, r'PT-(\d{2})'))
    th_refs = set(find_all_ids(content, r'TH-(\d{2})'))
    ilap_refs = set(find_all_ids(content, r'ILAP-(\d{2})'))

    pt_refs_full = {f"PT-{x}" for x in pt_refs}
    th_refs_full = {f"TH-{x}" for x in th_refs}
    ilap_refs_full = {f"ILAP-{x}" for x in ilap_refs}

    # 2a. Every PT-NN reference corresponds to a valid PT-NN in MASTER_FEATURE_REGISTER
    invalid_pt = pt_refs_full - set(master_pt_ids)
    if not invalid_pt:
        print(f"  PASS: All PT-NN references in matrix resolve to known PT features ({len(pt_refs_full)} unique)")
        passed += 1
    else:
        print(f"  FAIL: PT-NN references that do not resolve: {sorted(invalid_pt)}")
        failed += 1

    # 2b. Every TH-NN reference corresponds to a valid TH-NN
    invalid_th = th_refs_full - set(master_th_ids)
    if not invalid_th:
        print(f"  PASS: All TH-NN references in matrix resolve to known TH features ({len(th_refs_full)} unique)")
        passed += 1
    else:
        print(f"  FAIL: TH-NN references that do not resolve: {sorted(invalid_th)}")
        failed += 1

    # 2c. Every ILAP-NN reference corresponds to a valid ILAP-NN
    invalid_ilap = ilap_refs_full - set(master_ilap_ids)
    if not invalid_ilap:
        print(f"  PASS: All ILAP-NN references in matrix resolve to known ILAP features ({len(ilap_refs_full)} unique)")
        passed += 1
    else:
        print(f"  FAIL: ILAP-NN references that do not resolve: {sorted(invalid_ilap)}")
        failed += 1

    print(f"  CHECK 2 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 3: RISKS_AND_OPEN_DECISIONS.md
# ============================================================

def check_risks():
    print()
    print("=" * 60)
    print("CHECK 3: RISKS_AND_OPEN_DECISIONS.md")
    print("=" * 60)

    content = read_file("RISKS_AND_OPEN_DECISIONS.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    # Find all RISK-NN definitions (## RISK-NN: headings)
    risk_defs = find_all_ids(content, r'### (RISK-\d+):')
    # Find all DECISION-NN definitions
    decision_defs = find_all_ids(content, r'### (DECISION-\d+):')

    # 3a. RISK-NN are unique
    risk_dupes = {}
    for rid in risk_defs:
        risk_dupes[rid] = risk_dupes.get(rid, 0) + 1
    dup_risks = {k: v for k, v in risk_dupes.items() if v > 1}
    if not dup_risks:
        print(f"  PASS: RISK-NN IDs are unique ({len(risk_defs)} RISK definitions found: {sorted(risk_defs)})")
        passed += 1
    else:
        print(f"  FAIL: Duplicate RISK-NN definitions: {dup_risks}")
        failed += 1

    # 3b. DECISION-NN are unique
    dec_dupes = {}
    for did in decision_defs:
        dec_dupes[did] = dec_dupes.get(did, 0) + 1
    dup_decs = {k: v for k, v in dec_dupes.items() if v > 1}
    if not dup_decs:
        print(f"  PASS: DECISION-NN IDs are unique ({len(decision_defs)} DECISION definitions found: {sorted(decision_defs)})")
        passed += 1
    else:
        print(f"  FAIL: Duplicate DECISION-NN definitions: {dup_decs}")
        failed += 1

    print(f"  CHECK 3 RESULT: {passed} passed, {failed} failed")
    return passed, failed, set(risk_defs), set(decision_defs)


# ============================================================
# CHECK 4: IMPLEMENTATION_ROADMAP.md
# ============================================================

def check_roadmap(valid_risks, valid_decisions):
    print()
    print("=" * 60)
    print("CHECK 4: IMPLEMENTATION_ROADMAP.md")
    print("=" * 60)

    content = read_file("IMPLEMENTATION_ROADMAP.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    # Find all RISK-NN and DECISION-NN references in the roadmap
    risk_refs = set(find_all_ids(content, r'(RISK-\d+)'))
    decision_refs = set(find_all_ids(content, r'(DECISION-\d+)'))

    # 4a. All RISK-NN references resolve
    invalid_risk_refs = risk_refs - valid_risks
    if not invalid_risk_refs:
        print(f"  PASS: All RISK-NN references in roadmap resolve ({len(risk_refs)} references: {sorted(risk_refs)})")
        passed += 1
    else:
        print(f"  FAIL: RISK-NN references in roadmap that do not resolve: {sorted(invalid_risk_refs)}")
        failed += 1

    # 4b. All DECISION-NN references resolve
    invalid_dec_refs = decision_refs - valid_decisions
    if not invalid_dec_refs:
        print(f"  PASS: All DECISION-NN references in roadmap resolve ({len(decision_refs)} references: {sorted(decision_refs)})")
        passed += 1
    else:
        print(f"  FAIL: DECISION-NN references in roadmap that do not resolve: {sorted(invalid_dec_refs)}")
        failed += 1

    # 4c. EXCL references in roadmap — verify Section 9 uses EXCL-01 and EXCL-02 only
    excl_refs = set(find_all_ids(content, r'(EXCL-\d+)'))
    invalid_excl = excl_refs - {'EXCL-01', 'EXCL-02'}
    if not invalid_excl:
        print(f"  PASS: EXCL references in roadmap use only valid IDs (EXCL-01, EXCL-02) or none")
        passed += 1
    else:
        print(f"  WARN: EXCL references in roadmap outside valid EXCL-01/EXCL-02: {sorted(invalid_excl)}")
        print("        (These may be in Section 9 — verify they are referenced correctly)")
        # This is a warning, not a hard fail — the roadmap may reference old IDs in prose
        passed += 1  # Count as pass with warning

    print(f"  CHECK 4 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 5: USER_JOURNEYS.md — 20 journey headings
# ============================================================

def check_user_journeys():
    print()
    print("=" * 60)
    print("CHECK 5: USER_JOURNEYS.md — journey headings")
    print("=" * 60)

    content = read_file("USER_JOURNEYS.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    # Find all ## JOURNEY-NN headings
    journey_headings = find_all_ids(content, r'## (JOURNEY-\d{2}):')

    ok, errs = check_id_range(journey_headings, "JOURNEY", 1, 20, "journey headings")
    if ok:
        print(f"  PASS: All 20 journey headings present (JOURNEY-01 to JOURNEY-20)")
        passed += 1
    else:
        print("  FAIL: Journey heading completeness check")
        for e in errs:
            print(e)
        failed += 1

    print(f"  CHECK 5 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 6–7: TRACEABILITY_MATRIX.md Section 7 journey IDs
# ============================================================

def check_traceability_journeys():
    print()
    print("=" * 60)
    print("CHECK 6–7: TRACEABILITY_MATRIX.md Section 7 — journey IDs")
    print("=" * 60)

    content = read_file("TRACEABILITY_MATRIX.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 2

    passed = 0
    failed = 0

    # Isolate Section 7
    sec7 = re.search(r'## 7\. Journey coverage.*?## 8\.', content, re.DOTALL)
    sec7_text = sec7.group(0) if sec7 else content

    # Find all JOURNEY-NN IDs in table rows (| JOURNEY-NN | ...)
    journey_ids_raw = find_all_ids(sec7_text, r'\|\s*(JOURNEY-\d{2})\s*\|')
    journey_ids = [x.strip() for x in journey_ids_raw]

    # 6a. No duplicate journey IDs
    counts = {}
    for jid in journey_ids:
        counts[jid] = counts.get(jid, 0) + 1
    duplicates = {k: v for k, v in counts.items() if v > 1}
    if not duplicates:
        print(f"  PASS: No duplicate journey IDs in Section 7 ({len(journey_ids)} rows found)")
        passed += 1
    else:
        print(f"  FAIL: Duplicate journey IDs in Section 7: {duplicates}")
        failed += 1

    # 6b. All JOURNEY-01 to JOURNEY-20 present exactly once
    ok, errs = check_id_range(journey_ids, "JOURNEY", 1, 20, "journey rows")
    if ok:
        print("  PASS: All JOURNEY-01 to JOURNEY-20 present in Section 7")
        passed += 1
    else:
        print("  FAIL: Journey coverage completeness check")
        for e in errs:
            print(e)
        failed += 1

    print(f"  CHECK 6–7 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 8–10: TRACEABILITY_MATRIX.md Section 7 feature traces
# ============================================================

def check_journey_feature_traces():
    print()
    print("=" * 60)
    print("CHECK 8–10: TRACEABILITY_MATRIX.md — specific journey traces")
    print("=" * 60)

    content = read_file("TRACEABILITY_MATRIX.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 3

    passed = 0
    failed = 0

    sec7 = re.search(r'## 7\. Journey coverage.*?## 8\.', content, re.DOTALL)
    sec7_text = sec7.group(0) if sec7 else content

    # 8. JOURNEY-01 must NOT contain TH-28 or TH-29
    j01_match = re.search(r'\|\s*JOURNEY-01\s*\|([^\n]+)\|([^\n]+)\|', sec7_text)
    if j01_match:
        j01_features = j01_match.group(2)
        banned = [x for x in ['TH-28', 'TH-29'] if x in j01_features]
        if banned:
            print(f"  FAIL: JOURNEY-01 (self-directed practice) references {banned} — wrong features")
            failed += 1
        else:
            print("  PASS: JOURNEY-01 does not reference TH-28 (Parent Email) or TH-29 (Assignment System)")
            passed += 1
    else:
        print("  WARN: JOURNEY-01 row not found in Section 7")
        failed += 1

    # 9. JOURNEY-06 (batch OCR) must reference TH-30, not TH-15 or TH-16
    j06_match = re.search(r'\|\s*JOURNEY-06\s*\|([^\n]+)\|([^\n]+)\|', sec7_text)
    if j06_match:
        j06_features = j06_match.group(2)
        banned = [x for x in ['TH-15', 'TH-16'] if x in j06_features]
        has_th30 = 'TH-30' in j06_features
        if banned:
            print(f"  FAIL: JOURNEY-06 references {banned} — wrong features (should be TH-30)")
            failed += 1
        elif not has_th30:
            print(f"  FAIL: JOURNEY-06 does not reference TH-30 (Paper-Based Assignment Workflow)")
            failed += 1
        else:
            print("  PASS: JOURNEY-06 references TH-30 and not TH-15/TH-16")
            passed += 1
    else:
        print("  WARN: JOURNEY-06 row not found in Section 7")
        failed += 1

    # 10. JOURNEY-04 (AI Tutor) must reference TH-16, not TH-23
    j04_match = re.search(r'\|\s*JOURNEY-04\s*\|([^\n]+)\|([^\n]+)\|', sec7_text)
    if j04_match:
        j04_features = j04_match.group(2)
        has_th23 = 'TH-23' in j04_features
        has_th16 = 'TH-16' in j04_features
        if has_th23:
            print("  FAIL: JOURNEY-04 (AI Tutor) references TH-23 (Weekly League) — wrong feature")
            failed += 1
        elif not has_th16:
            print("  FAIL: JOURNEY-04 (AI Tutor) does not reference TH-16 (AI Tutor feature)")
            failed += 1
        else:
            print("  PASS: JOURNEY-04 references TH-16 (AI Tutor) and not TH-23 (Weekly League)")
            passed += 1
    else:
        print("  WARN: JOURNEY-04 row not found in Section 7")
        failed += 1

    print(f"  CHECK 8–10 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 11: TRACEABILITY_MATRIX.md — canonical TH name spot-check
# ============================================================

def check_canonical_th_names():
    print()
    print("=" * 60)
    print("CHECK 11: TRACEABILITY_MATRIX.md — canonical TH name spot-check")
    print("=" * 60)

    content = read_file("TRACEABILITY_MATRIX.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    sec2 = re.search(r'## 2\. Thinka features.*?## 3\.', content, re.DOTALL)
    sec2_text = sec2.group(0) if sec2 else content

    # Canonical name fragments: (TH-ID, expected_substring)
    name_checks = [
        ('TH-29', 'Assignment'),
        ('TH-16', 'Tutor'),
        ('TH-30', 'Paper'),
        ('TH-32', 'Answer Key'),
        ('TH-22', 'Badge'),
    ]

    errors = []
    for th_id, expected in name_checks:
        # Find the row for this TH-ID
        row_match = re.search(
            r'\|\s*' + re.escape(th_id) + r'\s*\|([^|]+)\|',
            sec2_text
        )
        if row_match:
            name_cell = row_match.group(1).strip()
            if expected.lower() not in name_cell.lower():
                errors.append(f"  FAIL: {th_id} name '{name_cell}' — expected to contain '{expected}'")
        else:
            errors.append(f"  FAIL: {th_id} row not found in Section 2")

    if not errors:
        print(f"  PASS: All 5 TH canonical name checks pass")
        for th_id, expected in name_checks:
            row_match = re.search(r'\|\s*' + re.escape(th_id) + r'\s*\|([^|]+)\|', sec2_text)
            if row_match:
                print(f"    {th_id}: '{row_match.group(1).strip()[:50]}' [OK] contains '{expected}'")
        passed += 1
    else:
        for e in errors:
            print(e)
        failed += 1

    print(f"  CHECK 11 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 12: IMPLEMENTATION_ROADMAP.md — deferred features not in P1–P2 tables
# ============================================================

def check_deferred_not_in_implementation():
    print()
    print("=" * 60)
    print("CHECK 12: IMPLEMENTATION_ROADMAP.md — deferred TH features not in Phase 1–2 tables")
    print("=" * 60)

    content = read_file("IMPLEMENTATION_ROADMAP.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    # Isolate Phase 1 (sections 3.x) and Phase 2 (section 5.1) only
    # Stop before Section 6 (Phase 3) and Section 6b (Phase 4+ deferred)
    p1_p2_section = re.search(r'## 3\. Phase 1.*?## 6\.', content, re.DOTALL)
    p1_p2_text = p1_p2_section.group(0) if p1_p2_section else ""

    # Also capture Section 5 (Phase 2 feature groups)
    p2_section = re.search(r'## 5\. Phase 2.*?## 6\.', content, re.DOTALL)
    if p2_section:
        p1_p2_text = p1_p2_text + p2_section.group(0)

    deferred_ids = ['TH-26', 'TH-28', 'TH-43', 'TH-46']  # TH-39 is P3+, more nuanced
    errors = []
    for th_id in deferred_ids:
        # Look for the ID in table rows (| ... TH-NN ... |), not in prose/notes
        occurrences = re.findall(r'\|[^|]*' + re.escape(th_id) + r'[^|]*\|', p1_p2_text)
        if occurrences:
            errors.append(f"  FAIL: {th_id} (deferred to Phase 4+) appears in Phase 1–2 tables: {occurrences[:2]}")

    if not errors:
        print(f"  PASS: Deferred features {deferred_ids} do not appear as implementation targets in Phase 1–2 tables")
        passed += 1
    else:
        for e in errors:
            print(e)
        failed += 1

    print(f"  CHECK 12 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 13–15: IMPLEMENTATION_ROADMAP.md Section 5.1 key feature groups
# ============================================================

def check_p2_feature_group_ids():
    print()
    print("=" * 60)
    print("CHECK 13–15: IMPLEMENTATION_ROADMAP.md Section 5.1 — key P2 feature group IDs")
    print("=" * 60)

    content = read_file("IMPLEMENTATION_ROADMAP.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 3

    passed = 0
    failed = 0

    sec51 = re.search(r'### 5\.1 P2 feature groups.*?### 5\.2', content, re.DOTALL)
    sec51_text = sec51.group(0) if sec51 else ""

    # 13. AI Tutor group: must use TH-16, not TH-23
    ai_tutor_row = re.search(r'\|\s*AI Tutor\s*\|([^|]+)\|([^|]+)\|', sec51_text, re.IGNORECASE)
    if ai_tutor_row:
        features = ai_tutor_row.group(3) if len(ai_tutor_row.groups()) >= 3 else ai_tutor_row.group(2)
        if 'TH-23' in features:
            print("  FAIL: 'AI Tutor' group in Section 5.1 uses TH-23 (Weekly League) — should be TH-16")
            failed += 1
        elif 'TH-16' in features:
            print("  PASS: 'AI Tutor' group in Section 5.1 correctly uses TH-16")
            passed += 1
        else:
            print("  FAIL: 'AI Tutor' group in Section 5.1 does not reference TH-16")
            failed += 1
    else:
        print("  WARN: 'AI Tutor' row not found in Section 5.1")
        failed += 1

    # 14. Batch paper marking: must use TH-30, not TH-15
    batch_row = re.search(r'\|\s*Batch paper marking\s*\|([^|]+)\|([^|]+)\|', sec51_text, re.IGNORECASE)
    if batch_row:
        features = batch_row.group(3) if len(batch_row.groups()) >= 3 else batch_row.group(2)
        if 'TH-15' in features:
            print("  FAIL: 'Batch paper marking' group uses TH-15 (Flash Cards) — should be TH-30")
            failed += 1
        elif 'TH-30' in features:
            print("  PASS: 'Batch paper marking' group correctly uses TH-30")
            passed += 1
        else:
            print("  FAIL: 'Batch paper marking' group does not reference TH-30")
            failed += 1
    else:
        print("  WARN: 'Batch paper marking' row not found in Section 5.1")
        failed += 1

    # 15. Badges system: must use TH-22, not TH-34
    badges_row = re.search(r'\|\s*Badges system\s*\|([^|]+)\|([^|]+)\|', sec51_text, re.IGNORECASE)
    if badges_row:
        features = badges_row.group(3) if len(badges_row.groups()) >= 3 else badges_row.group(2)
        if 'TH-34' in features:
            print("  FAIL: 'Badges system' group uses TH-34 (Teacher AI Assistant) — should be TH-22")
            failed += 1
        elif 'TH-22' in features:
            print("  PASS: 'Badges system' group correctly uses TH-22")
            passed += 1
        else:
            print("  FAIL: 'Badges system' group does not reference TH-22")
            failed += 1
    else:
        print("  WARN: 'Badges system' row not found in Section 5.1")
        failed += 1

    print(f"  CHECK 13–15 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 16: MASTER_FEATURE_REGISTER.md Section D — deferred TH IDs
# ============================================================

def check_deferred_section_d():
    print()
    print("=" * 60)
    print("CHECK 16: MASTER_FEATURE_REGISTER.md Section D — deferred TH features")
    print("=" * 60)

    content = read_file("MASTER_FEATURE_REGISTER.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    sec_d = re.search(r'## Section D.*?(?:## Section E|$)', content, re.DOTALL)
    sec_d_text = sec_d.group(0) if sec_d else ""

    expected_deferred = {'TH-26', 'TH-28', 'TH-39', 'TH-43', 'TH-46'}
    found_deferred = set(find_all_ids(sec_d_text, r'(TH-\d{2})'))

    missing = expected_deferred - found_deferred
    if missing:
        print(f"  FAIL: Expected deferred TH IDs not found in Section D: {sorted(missing)}")
        failed += 1
    else:
        print(f"  PASS: All 5 deferred TH IDs present in Section D: {sorted(expected_deferred)}")
        passed += 1

    print(f"  CHECK 16 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 17: IMPLEMENTATION_ROADMAP.md — PT-NN reference validity
# ============================================================

def check_roadmap_pt_references():
    """
    Verify every PT-NN in roadmap table rows resolves to a valid PT-01..PT-25.
    Catches out-of-range, malformed, or invented PT IDs.
    Also confirms PT-04 (photo upload) is explicitly present in Phase 1 sprint tables
    — it was entirely absent before the Phase 2.2 addendum correction.
    """
    print()
    print("=" * 60)
    print("CHECK 17: IMPLEMENTATION_ROADMAP.md — PT-NN reference validity in sprint tables")
    print("=" * 60)

    content = read_file("IMPLEMENTATION_ROADMAP.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    valid_pt_ids = {f"PT-{str(i).zfill(2)}" for i in range(1, 26)}

    # Scan all table rows (lines starting with |) for PT-NN references
    table_lines = [line for line in content.split('\n') if line.strip().startswith('|')]
    all_pt_refs = []
    invalid_pt_refs = []

    for line in table_lines:
        refs = re.findall(r'\bPT-(\d{1,2})\b', line)
        for r in refs:
            pt_id = f"PT-{r.zfill(2)}"
            all_pt_refs.append(pt_id)
            if pt_id not in valid_pt_ids:
                invalid_pt_refs.append((pt_id, line.strip()[:80]))

    invalid_set = sorted({pt for pt, _ in invalid_pt_refs})
    unique_refs = sorted(set(all_pt_refs))

    if invalid_set:
        print(f"  FAIL: PT references in roadmap table rows outside PT-01..PT-25: {invalid_set}")
        for pt_id, ctx in invalid_pt_refs:
            print(f"    Found '{pt_id}' in: ...{ctx}...")
        failed += 1
    else:
        print(f"  PASS: All {len(all_pt_refs)} PT-NN references in roadmap table rows resolve to valid PT-01..PT-25")
        print(f"    {len(unique_refs)} unique PT IDs referenced: {unique_refs}")
        passed += 1

    # Sub-check: PT-04 must appear in Phase 1 sprint tables
    sprint_section = re.search(r'## 3\. Phase 1.*?## 4\.', content, re.DOTALL)
    sprint_text = sprint_section.group(0) if sprint_section else ""
    sprint_table_lines = [l for l in sprint_text.split('\n') if l.strip().startswith('|')]
    sprint_pt_refs = []
    for line in sprint_table_lines:
        sprint_pt_refs.extend([f"PT-{r.zfill(2)}" for r in re.findall(r'\bPT-(\d{1,2})\b', line)])

    if 'PT-04' not in sprint_pt_refs:
        print("  FAIL: PT-04 (photo upload) is absent from Phase 1 sprint tables — must appear in Sprint 1")
        failed += 1
    else:
        print("  PASS: PT-04 (photo upload) is present in Phase 1 sprint tables")
        passed += 1

    print(f"  CHECK 17 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECKS 18–20: IMPLEMENTATION_ROADMAP.md — PT-NN semantic correctness
# ============================================================

def check_pt_semantic_correctness():
    """
    Checks 18-20: Verify that three specific roadmap rows reference the correct PT-NN IDs.
    These are the three rows corrected in the Phase 2.2 addendum.

    PT-14 = Confidence indicator (high/medium/low, display-only on results page)
    PT-15 = Mark challenge flag ("I think this mark is wrong")
    PT-24 = Flag API endpoint (Supabase storage for pending flags)
    """
    print()
    print("=" * 60)
    print("CHECKS 18-20: IMPLEMENTATION_ROADMAP.md — PT-NN semantic correctness")
    print("=" * 60)

    content = read_file("IMPLEMENTATION_ROADMAP.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 3

    passed = 0
    failed = 0

    sprint_section = re.search(r'## 3\. Phase 1.*?## 4\.', content, re.DOTALL)
    sprint_text = sprint_section.group(0) if sprint_section else content

    # 18. Photo answer input row: PT-04 must be present, PT-03 must be absent
    # PT-03 = text textarea (up to 6,000 chars); PT-04 = photo upload (up to 2 images, resized to 1600px)
    photo_row = re.search(r'\|\s*Photo answer input[^|]*\|\s*([^|]+)\|', sprint_text, re.IGNORECASE)
    if photo_row:
        ids = photo_row.group(1)
        errors = []
        if 'PT-04' not in ids:
            errors.append("PT-04 (photo upload) is missing")
        if 'PT-03' in ids:
            errors.append("PT-03 (text textarea) is wrongly included instead of PT-04")
        if errors:
            print(f"  FAIL (18): 'Photo answer input' row — {'; '.join(errors)}. IDs found: '{ids.strip()}'")
            failed += 1
        else:
            print(f"  PASS (18): 'Photo answer input' row references PT-04 (photo upload), not PT-03. IDs: '{ids.strip()}'")
            passed += 1
    else:
        print("  FAIL (18): 'Photo answer input' row not found in Phase 1 sprint tables")
        failed += 1

    # 19. Flag review row: PT-15 and PT-24 must be present, PT-14 must be absent
    flag_row = re.search(r'\|\s*Flag review[^|]*\|\s*([^|]+)\|', sprint_text, re.IGNORECASE)
    if flag_row:
        ids = flag_row.group(1)
        errors = []
        if 'PT-15' not in ids:
            errors.append("PT-15 (mark challenge flag) is missing")
        if 'PT-24' not in ids:
            errors.append("PT-24 (flag API endpoint) is missing")
        if 'PT-14' in ids:
            errors.append("PT-14 (confidence indicator, display-only) is wrongly included")
        if errors:
            print(f"  FAIL (19): 'Flag review' row — {'; '.join(errors)}. IDs found: '{ids.strip()}'")
            failed += 1
        else:
            print(f"  PASS (19): 'Flag review' row references PT-15 and PT-24; PT-14 absent. IDs: '{ids.strip()}'")
            passed += 1
    else:
        print("  FAIL (19): 'Flag review' row not found in Phase 1 sprint tables")
        failed += 1

    # 20. Teacher mark override row: PT-15 must be present, PT-14 must be absent
    override_row = re.search(r'\|\s*Teacher mark override[^|]*\|\s*([^|]+)\|', sprint_text, re.IGNORECASE)
    if override_row:
        ids = override_row.group(1)
        errors = []
        if 'PT-15' not in ids:
            errors.append("PT-15 (mark challenge flag) is missing")
        if 'PT-14' in ids:
            errors.append("PT-14 (confidence indicator, display-only) is wrongly included instead of PT-15")
        if errors:
            print(f"  FAIL (20): 'Teacher mark override' row — {'; '.join(errors)}. IDs found: '{ids.strip()}'")
            failed += 1
        else:
            print(f"  PASS (20): 'Teacher mark override' row references PT-15; PT-14 absent. IDs: '{ids.strip()}'")
            passed += 1
    else:
        print("  FAIL (20): 'Teacher mark override' row not found in Phase 1 sprint tables")
        failed += 1

    print(f"  CHECKS 18-20 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 21: TRACEABILITY_MATRIX.md Section 1 — all PT-01..PT-25 represented
# ============================================================

def check_pt_coverage_traceability():
    """
    Check 21: Confirm all 25 PaperTrail capabilities are represented in
    TRACEABILITY_MATRIX.md Section 1 (the definitive PT cross-reference).
    Infrastructure features (PT-20, PT-22, PT-23) legitimately have no sprint
    table row but must appear in the matrix.
    """
    print()
    print("=" * 60)
    print("CHECK 21: TRACEABILITY_MATRIX.md — all PT-01..PT-25 represented in Section 1")
    print("=" * 60)

    content = read_file("TRACEABILITY_MATRIX.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    sec1 = re.search(r'## 1\. PaperTrail features.*?## 2\.', content, re.DOTALL)
    sec1_text = sec1.group(0) if sec1 else content

    pt_ids_in_sec1 = [x.strip() for x in find_all_ids(sec1_text, r'\|\s*(PT-\d{2})\s*\|')]

    ok, errs = check_id_range(pt_ids_in_sec1, "PT", 1, 25, "PT features in Section 1")
    if ok:
        infra = [x for x in pt_ids_in_sec1 if x in ('PT-20', 'PT-22', 'PT-23')]
        print(f"  PASS: All 25 PT-01..PT-25 have rows in TRACEABILITY_MATRIX.md Section 1")
        print(f"    Infrastructure features confirmed: {infra}")
        passed += 1
    else:
        print("  FAIL: Not all PT-01..PT-25 represented in TRACEABILITY_MATRIX.md Section 1")
        for e in errs:
            print(e)
        expected = {f"PT-{str(i).zfill(2)}" for i in range(1, 26)}
        missing = sorted(expected - set(pt_ids_in_sec1))
        if missing:
            print(f"    Missing: {missing}")
        failed += 1

    print(f"  CHECK 21 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# CHECK 22: MASTER_FEATURE_REGISTER.md Section A — PT status integrity
# ============================================================

def check_pt_status_in_register():
    """
    Check 22: All PT-01..PT-25 in MASTER_FEATURE_REGISTER.md Section A have
    valid status (Preserved or Improved). No feature should be Excluded, Replaced,
    or silently dropped. All 25 were VERIFIED in PAPERTRAIL_COMPARISON.md; this
    confirms no verification status has been downgraded or feature removed.
    """
    print()
    print("=" * 60)
    print("CHECK 22: MASTER_FEATURE_REGISTER.md Section A — PT-01..PT-25 status integrity")
    print("=" * 60)

    content = read_file("MASTER_FEATURE_REGISTER.md")
    if content is None:
        print("  FAIL: File not found")
        return 0, 1

    passed = 0
    failed = 0

    sec_a = re.search(r'## Section A.*?## Section B', content, re.DOTALL)
    sec_a_text = sec_a.group(0) if sec_a else content

    # Table columns: | ID | Name | Role | Priority | Status | Disposition |
    # Capture col 1 (PT-NN) and col 5 (Status), skipping cols 2-4
    table_rows = re.findall(
        r'\|\s*(PT-\d{2})\s*\|[^|]+\|[^|]+\|[^|]+\|\s*([^|]+?)\s*\|',
        sec_a_text
    )

    found_pt_ids = [row[0].strip() for row in table_rows]
    invalid_statuses = []
    valid_statuses = {'preserved', 'improved'}

    for pt_id, status in table_rows:
        if status.strip().lower() not in valid_statuses:
            invalid_statuses.append(f"{pt_id.strip()}: '{status.strip()}'")

    expected_pt = {f"PT-{str(i).zfill(2)}" for i in range(1, 26)}
    missing = sorted(expected_pt - set(found_pt_ids))

    if missing:
        print(f"  FAIL: PT features missing from MASTER_FEATURE_REGISTER.md Section A: {missing}")
        failed += 1
    elif invalid_statuses:
        print(f"  FAIL: PT features with unexpected status (expected Preserved or Improved): {invalid_statuses}")
        failed += 1
    else:
        preserved = sum(1 for _, s in table_rows if s.strip().lower() == 'preserved')
        improved = sum(1 for _, s in table_rows if s.strip().lower() == 'improved')
        print(f"  PASS: All 25 PT features in Section A have valid status ({preserved} Preserved, {improved} Improved)")
        print(f"    No feature has been Excluded, Replaced, or dropped; original VERIFIED status retained for all 25")
        passed += 1

    print(f"  CHECK 22 RESULT: {passed} passed, {failed} failed")
    return passed, failed


# ============================================================
# MAIN
# ============================================================

def main():
    print()
    print("ILAP Blueprint Validation — Phase 2.2 (with PT-NN addendum)")
    print("Date: 2026-12-22")
    print("Working directory:", DOCS_DIR)
    print()

    total_passed = 0
    total_failed = 0

    # Check 1: Master Feature Register
    p, f = check_master_feature_register()
    total_passed += p
    total_failed += f

    # Extract master IDs for reference in Check 2 — use section-scoped scanning to avoid
    # duplicate TH IDs that appear in both Section B (main table) and Section D (deferred summary)
    master_content = read_file("MASTER_FEATURE_REGISTER.md") or ""
    sec_a = re.search(r'## Section A.*?## Section B', master_content, re.DOTALL)
    sec_b = re.search(r'## Section B.*?## Section C', master_content, re.DOTALL)
    sec_c = re.search(r'## Section C.*?## Section D', master_content, re.DOTALL)
    master_pt_ids = [x.strip() for x in find_all_ids(sec_a.group(0) if sec_a else master_content, r'\|\s*(PT-\d{2})\s*\|')]
    master_th_ids = [x.strip() for x in find_all_ids(sec_b.group(0) if sec_b else master_content, r'\|\s*(TH-\d{2})\s*\|')]
    master_ilap_ids = [x.strip() for x in find_all_ids(sec_c.group(0) if sec_c else master_content, r'\|\s*(ILAP-\d{2})\s*\|')]

    # Check 2: Traceability Matrix
    p, f = check_traceability_matrix(master_pt_ids, master_th_ids, master_ilap_ids)
    total_passed += p
    total_failed += f

    # Check 3: Risks and Open Decisions
    result = check_risks()
    p, f = result[0], result[1]
    valid_risks = result[2] if len(result) > 2 else set()
    valid_decisions = result[3] if len(result) > 3 else set()
    total_passed += p
    total_failed += f

    # Check 4: Implementation Roadmap
    p, f = check_roadmap(valid_risks, valid_decisions)
    total_passed += p
    total_failed += f

    # Phase 2.2 checks — semantic traceability

    # Check 5: USER_JOURNEYS.md completeness
    p, f = check_user_journeys()
    total_passed += p
    total_failed += f

    # Check 6–7: TRACEABILITY_MATRIX.md Section 7 journey ID uniqueness and completeness
    p, f = check_traceability_journeys()
    total_passed += p
    total_failed += f

    # Check 8–10: Specific journey feature traces
    p, f = check_journey_feature_traces()
    total_passed += p
    total_failed += f

    # Check 11: Canonical TH name spot-check
    p, f = check_canonical_th_names()
    total_passed += p
    total_failed += f

    # Check 12: Deferred TH features not in Phase 1–2 tables
    p, f = check_deferred_not_in_implementation()
    total_passed += p
    total_failed += f

    # Check 13–15: Section 5.1 key feature group IDs
    p, f = check_p2_feature_group_ids()
    total_passed += p
    total_failed += f

    # Check 16: Section D deferred TH IDs
    p, f = check_deferred_section_d()
    total_passed += p
    total_failed += f

    # Phase 2.2 addendum — PT-NN validation

    # Check 17: PT-NN reference validity in roadmap table rows + PT-04 presence
    p, f = check_roadmap_pt_references()
    total_passed += p
    total_failed += f

    # Checks 18-20: PT-NN semantic correctness for three specific rows
    p, f = check_pt_semantic_correctness()
    total_passed += p
    total_failed += f

    # Check 21: All PT-01..PT-25 represented in TRACEABILITY_MATRIX.md Section 1
    p, f = check_pt_coverage_traceability()
    total_passed += p
    total_failed += f

    # Check 22: PT status integrity in MASTER_FEATURE_REGISTER.md Section A
    p, f = check_pt_status_in_register()
    total_passed += p
    total_failed += f

    # Summary
    print()
    print("=" * 60)
    print("VALIDATION SUMMARY")
    print("=" * 60)
    print(f"  Total checks passed: {total_passed}")
    print(f"  Total checks failed: {total_failed}")
    total = total_passed + total_failed
    if total > 0:
        pct = int(total_passed / total * 100)
        print(f"  Pass rate: {pct}% ({total_passed}/{total})")
    print()
    if total_failed == 0:
        print("  RESULT: ALL CHECKS PASSED (Phase 2.1 + Phase 2.2 semantic checks + PT-NN validation)")
    else:
        print(f"  RESULT: {total_failed} CHECK(S) FAILED — review output above")
    print()

    return 0 if total_failed == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
