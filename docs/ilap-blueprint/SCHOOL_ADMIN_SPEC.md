# ILAP — School Administration Specification

School administration features are Phase 3. This document specifies requirements for future implementation.

---

## 1. School workspace model (TH-36 to TH-39, TH-41)

### 1.1 Roles

| Role | Who | Permissions |
|------|-----|-------------|
| Owner | The account that created the school | All admin permissions; can delete the school |
| Admin | Teacher with admin access | Manage curriculum, people, school-wide reports; cannot delete school |
| Teacher | Standard teacher in school | Teaching features only |
| Student | Student enrolled in school | Student features only |

### 1.2 Access

- School workspace accessed via own URL path (e.g. `/s/school-code/`) or via workspace switcher (TH-41)
- Admin console accessed via sidebar: account name → "Manage school" (visible to owners and admins only)

### 1.3 Data separation

- School workspace data kept separate from personal workspace data
- Students and teachers in a school workspace do not see personal workspace data

**Acceptance criteria (P3):**
- AC-A-01: School workspace data is separated from personal workspace data
- AC-A-02: Admin console accessible only to owners and admins
- AC-A-03: Teacher and student role permissions correctly enforced

---

## 2. Teacher management (TH-37)

### 2.1 Inviting teachers

| Method | Description |
|--------|-------------|
| Individual email invite | Email sent; teacher receives invitation |
| Bulk import from file | CSV/Excel file with teacher roster |
| Create account directly | Admin sets name + password; no email confirmation required |

### 2.2 Teacher profile management

Admin can edit any teacher's card:
- Name, email
- Subjects assigned
- Classes assigned
- Admin access toggle (grants/revokes admin role)
- Archive (teacher cannot log in; data preserved; seat freed)

### 2.3 Bulk teacher actions

Select multiple teachers then apply:
- Add subject
- Add class
- Grant admin
- Archive

**Acceptance criteria (P3):**
- AC-A-04: Admin can invite teachers by email
- AC-A-05: Admin can import teachers from a CSV file
- AC-A-06: Admin can create a teacher account without email confirmation
- AC-A-07: Admin can grant or revoke admin access per teacher
- AC-A-08: Archived teachers cannot log in; their data is preserved

---

## 3. Student management (TH-37)

### 3.1 Inviting students

| Method | Description |
|--------|-------------|
| Individual email invite | Email sent; student receives invitation |
| Bulk import from file | Class roster CSV/Excel |
| Create account directly | Admin sets credentials |

### 3.2 Student enrollment

- Students enrolled in one or more classes
- Class numbering: student number within class (e.g. student #15 in class 2A)
- Student search shorthand: "2A15" finds student 15 in class 2A

### 3.3 Bulk student actions

- Add to class
- Archive

**Acceptance criteria (P3):**
- AC-A-09: Admin can import students from a CSV file
- AC-A-10: Students can be enrolled in multiple classes
- AC-A-11: Class-and-number shorthand supported in student search

---

## 4. Class management (TH-37)

| Action | Description |
|--------|-------------|
| Create class | Named class with optional year group |
| Rename class | Update class name |
| Archive class | Makes class inaccessible; data preserved |
| Assign teachers | Multiple teachers can co-teach |
| Enrol students | Manage student roster |

**Class view tabs:**
- Enrolled: student list in the class
- Teaching: teachers assigned to the class

**Acceptance criteria (P3):**
- AC-A-12: Admin can create, rename, and archive classes
- AC-A-13: Multiple teachers can be assigned to a single class
- AC-A-14: Archived classes retain all data and can be restored

---

## 5. School profile settings (TH-38)

| Setting | Description |
|---------|-------------|
| School name | Displayed across the school workspace |
| School logo | Branding image uploaded by admin |
| School year (From / To) | Defines "Current school year" date preset for reports |
| Terms | Named term periods (e.g. "Autumn Term"); appear as filter presets in reports |

**Acceptance criteria (P3):**
- AC-A-15: Admin can set school name and upload logo
- AC-A-16: School year dates define report filter presets
- AC-A-17: Named terms appear as filter options in all reports

---

## 6. School-wide analytics dashboard (TH-36)

### 6.1 Overview metrics

| Metric | Description |
|--------|-------------|
| Assignments | Total published assignments (with active count) |
| Completion rate | Percentage of students who submitted |
| Average score | Mean score across submitted assignments |
| On-time rate | Percentage submitted by the due date |

### 6.2 Four view lenses

| Lens | Shows |
|------|-------|
| By Assignment | Each assignment as a row with its metrics |
| By Teacher | Each teacher's aggregate metrics |
| By Class | Each class's aggregate metrics |
| By Student | Each student's aggregate metrics |

**Drill-down:** Clicking any row opens the full report for that entity.

### 6.3 Filtering

- Filter pills (multi-select): Subject, Teacher, Class, Status
- Date range: Current school year / Current term / Custom
- OR within a filter type; AND across types

### 6.4 AI insights for admins

Every opened teacher/class/student report includes "Generate AI insights" button.

**Acceptance criteria (P3):**
- AC-A-18: Dashboard shows school-wide metrics with filter support
- AC-A-19: Four view lenses available
- AC-A-20: Clicking a row opens full report
- AC-A-21: AI insights generated on demand for any report

---

## 7. Data preservation policy

Thinka model: "thinka never deletes school data."

ILAP equivalent:
- Archived users and classes become inaccessible but retain all data
- Archiving frees seat allocation
- Archived data recoverable at any time by admin
- Hard deletion requires explicit Owner action with confirmation

**Acceptance criteria (P3):**
- AC-A-22: Archived users cannot log in but data is preserved
- AC-A-23: Archived data is recoverable by admin

---

## 8. Custom domain and PWA (TH-39, EXCL-04)

**Status:** EXCL-04 — deferred to P3+ enterprise feature.

When implemented:
- School workspace accessible at a custom subdomain
- Subdomain shows school branding (name, logo, favicon)
- PWA installable from the branded subdomain on iOS and Android

This requires DNS management, SSL certificate provisioning, and branded service worker configuration. Not in ILAP Phase 1–2 scope.

---

## 9. Workspace switching (TH-41)

**Status:** P3

One login holds multiple workspaces: one personal, any number of school workspaces. Users switch via a sidebar icon. Data is visibly separate between workspaces.

**Acceptance criteria (P3):**
- AC-A-24: Student/teacher with personal and school accounts can switch between them
- AC-A-25: Switching preserves in-progress session state
- AC-A-26: School workspace data never shown in personal workspace context
