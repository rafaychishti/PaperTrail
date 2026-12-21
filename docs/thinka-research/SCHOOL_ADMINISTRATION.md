# Thinka — School Administration

---

## Overview

The school workspace is a separate, institutional deployment of Thinka that runs alongside personal accounts. School workspaces are managed by an Owner (the account that created the school) and optionally by Admins (teachers granted admin access).

**School domain:** `https://<school>.app.thinka.ai`  
**Admin console access:** Manage school → entry in sidebar after clicking account name

**Evidence:** DOCUMENTED (admin guide)

---

## Roles

| Role | Who | Permissions |
|------|-----|-------------|
| Owner | The account that created the school workspace | All admin permissions; can delete the school |
| Admin | Teacher with admin access | Manage curriculum, people, view school-wide reports; cannot delete the school |
| Teacher | Standard teacher in the school | Teaching features only |
| Student | Student enrolled in the school | Student features only |

**Admin access toggle:** An owner opens a teacher's card and switches "Admin access" on. Applied immediately. Displays "Admin" badge on the teacher's profile.

**Evidence:** DOCUMENTED (admin guide)

---

## Admin console structure

The admin console has three top-level areas:

| Area | Purpose |
|------|---------|
| Dashboard | School-wide performance analytics |
| Manage Users | Teachers, students, and classes |
| School Profile | Institutional settings |

**Navigation:** Profile / account name in sidebar → "Manage school" (visible to owners and admins only)

**Evidence:** DOCUMENTED (admin guide)

---

## Teacher management

### Inviting teachers

| Method | Description |
|--------|-------------|
| Individual invite | Enter email; teacher receives invitation |
| Import from file | Bulk upload from roster file |
| Create account | Admin sets name and password; teacher can log in immediately without email confirmation |

### Bulk teacher actions

Select multiple teachers then apply:
- Add subject
- Add class
- Grant admin
- Archive

### Teacher profile editing

Admin can open any teacher's card to:
- Edit name, email
- Assign subjects
- Assign classes
- Grant/revoke admin access
- Archive

**Evidence:** DOCUMENTED (admin guide)

---

## Student management

### Inviting students

| Method | Description |
|--------|-------------|
| Individual invite | Enter email; student receives invitation |
| Import from file | Bulk upload from class roster |
| Create account | Admin sets credentials |

### Student enrollment

- Students enrolled in one or more classes.
- Class numbering supported: student can be assigned a number within a class.
- Student search shorthand: "2A15" finds student who is number 15 in class 2A.

### Bulk student actions

Similar to teachers: add class, archive.

**Evidence:** DOCUMENTED (admin guide)

---

## Class management

| Action | Description |
|--------|-------------|
| Create class | Named class with optional year group |
| Rename class | Update class name |
| Archive class | Makes class inaccessible; data preserved |
| Assign teachers | Multiple teachers can co-teach |
| Enroll students | Manage student roster |

**Tabs on class view:**
- **Enrolled** — student list in the class
- **Teaching** — teachers assigned to the class

**Evidence:** DOCUMENTED (admin guide)

---

## Data preservation policy

"thinka never deletes school data."

Archived users and classes:
- Become inaccessible (can't sign in / be assigned new work).
- Free up seat allocations for new members.
- Retain all created content (assignments, results, history).
- Can be recovered at any time by an admin.

**Evidence:** DOCUMENTED (admin guide — verbatim quote)

---

## School Profile settings

| Setting | Description |
|---------|-------------|
| School name | Displayed on custom domain and app |
| School logo | Branding image |
| School year (From / To) | Defines "Current school year" date preset for reports |
| Terms | Named term periods that create additional date filter presets |

**School year example:** Sep 1 – Aug 31. This date range becomes the "Current school year" preset across all dashboards and reports.

**Terms:** Admin creates named terms (e.g., "Autumn Term," "Spring Term"). Each term appears as a quick date filter option throughout the platform.

**Evidence:** DOCUMENTED (admin guide)

---

## School-wide analytics dashboard

### Metrics displayed

| Metric | Description |
|--------|-------------|
| Assignments | Total published assignments (with active count) |
| Completion rate | Percentage of students who submitted |
| Average score | Mean score across submitted assignments |
| On-time rate | Percentage submitted by the due date |

### Four view lenses

| Lens | Shows |
|------|-------|
| By Assignment | Each assignment as a row with its metrics |
| By Teacher | Each teacher's aggregate metrics |
| By Class | Each class's aggregate metrics |
| By Student | Each student's aggregate metrics |

**Drill-down:** Clicking any row in the By Teacher, By Class, or By Student lens opens the full report for that entity — in the same layout teachers see, with dashboard filters carried over.

### Filtering

- **Filter pills** (multi-select): Subject, Teacher, Class, Status.
- Combining pills: OR within a filter type, AND across filter types.
- **Date range:** Current school year, current term, custom date range.

**Evidence:** DOCUMENTED (admin guide)

---

## AI insights for admins

Every teacher, class, and student report opened from the Dashboard includes a "Generate AI insights" button.

**AI insights content (per report):**
- What improved.
- Where students struggled.
- What to look at next / recommended interventions.

**Evidence:** DOCUMENTED (admin guide)

---

## Custom domain and branding

**Custom domain:** `https://<school>.app.thinka.ai`

Behaviour of the school domain:
- Sign-in page shows school branding (logo, name).
- Browser tab shows school name.
- Favicon shows school branding.
- Pinned to that school: no workspace switcher shown.
- Access restricted to school members only.

**PWA installation:**
- iOS: tap Share → "Add to Home Screen."
- Android: browser menu → "Add to home screen."
- Result: full-screen, app-like experience with school branding.
- No App Store download required.

**Evidence:** DOCUMENTED (more/ page)

---

## School-tier features vs personal account

| Feature | Personal account | School workspace |
|---------|-----------------|-----------------|
| Student management | Manual invites only | Import, bulk manage, numbered roster |
| Class management | Basic groups | Full class administration |
| School-wide dashboard | None | 4 lenses, filters, AI insights |
| Custom domain | No | Yes (<school>.app.thinka.ai) |
| PWA install | Generic branding | School-branded |
| Admin roles | N/A | Owner, Admin, Teacher |
| Data preservation | N/A | Never-delete policy with archiving |
| School year / terms | N/A | Configurable date presets |
| Seat licensing | N/A | Contact for quote; pricing model UNKNOWN — described as "scales with school size" per web snippet but per-seat/per-school/tiered structure unconfirmed |

**Evidence:** DOCUMENTED (admin guide, more/ page)

---

## School plan pricing

Pricing scales with school size. Contact Thinka for a quote.

**Included in school plan:**
- Bulk student and teacher accounts (all receive full premium access within the school workspace).
- School-wide analytics.
- Custom curriculum integration.
- Dedicated account management.
- Onboarding training.

**Evidence:** DOCUMENTED (web search snippet)
