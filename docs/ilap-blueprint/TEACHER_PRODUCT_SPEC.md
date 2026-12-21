# ILAP — Teacher Product Specification

This document specifies the complete teacher-facing product experience.

---

## 1. Teacher onboarding (ILAP-07)

**Entry:** Sign up or sign in; select "I'm a teacher" role.

**Setup steps:**
1. Role selection: "I'm a teacher"
2. Subject selection: select subjects taught
3. Create or join school: Personal account (independent) or enter school code (if school has ILAP)
4. Invite students (optional during onboarding; can be done later)

**Post-onboarding:**
- Personal teacher: manages own student list
- School teacher: students pre-populated from school roster (Phase 3)

**Acceptance criteria:**
- AC-T-01: Teacher can complete onboarding in 4 steps
- AC-T-02: Teacher can invite students at any time after onboarding
- AC-T-03: School teacher sees school-imported students without manual invitation

---

## 2. Teacher dashboard (TH teacher home)

**URL:** `/teacher/dashboard`

**Elements:**
- Pending assignments awaiting submission
- Recently submitted assignments with class averages
- Students requiring attention (low grades, overdue, no activity)
- Quick links: New assignment, Mark papers, Answer key, AI assistant

**Navigation (sidebar):**
- Home
- Assignments
- Students
- Classes
- AI Assistant
- Bookmarks
- (School: Manage school — P3)

**Acceptance criteria:**
- AC-T-04: Dashboard shows pending and recently completed assignments
- AC-T-05: Students requiring attention are highlighted
- AC-T-06: Quick access to all core teacher tools from dashboard

---

## 3. Assignment creation (TH-29, TH-45)

### 3.1 Three creation methods

#### Method 1: Generate with AI (recommended)

1. New Assignment → "Generate with AI"
2. Select subject and chapters
3. Set difficulty (Easy to Master)
4. Specify question types (MCQ, short, long) and count
5. AI generates assignment in seconds
6. Teacher reviews; can edit any question
7. Options: Assign to students, Print, or both

**Acceptance criteria:**
- AC-T-07: AI generates assignment within 10 seconds
- AC-T-08: Teacher can edit any AI-generated question before assigning
- AC-T-09: Assignment includes valid mark scheme for every question

#### Method 2: Upload an existing paper (TH-45)

1. New Assignment → "Upload a paper"
2. Select subject
3. Upload: PDF, Word doc, or photos (JPG, PNG; max 10 MB; A4)
4. System OCR-converts the paper into interactive questions
5. Teacher reviews parsed questions; corrects any OCR errors
6. Assign digitally or print for paper-based workflow

**Acceptance criteria:**
- AC-T-10: Supported upload formats: PDF, JPG, PNG (at minimum)
- AC-T-11: OCR extracts questions with reasonable accuracy
- AC-T-12: Teacher can correct OCR errors before assigning

#### Method 3: Write questions manually

1. New Assignment → "Write questions"
2. Add questions one at a time: question text, type, mark scheme
3. Preview assignment
4. Assign or save as draft

**Acceptance criteria:**
- AC-T-13: Teacher can create a question from scratch with explicit mark scheme
- AC-T-14: Questions can be saved as a draft before assigning

---

## 4. Distributing assignments (TH-29)

### 4.1 Digital distribution

1. Select recipients: individual students or entire class
2. Set due date (optional) and time limit (optional)
3. Publish assignment
4. Students see assignment on their home page and Assignments tab
5. AI marks automatically on student submission

**Share via link (TH-48, P2):**
- Teacher generates a shareable link
- Link recipients can access the assignment without prior enrollment

**Acceptance criteria:**
- AC-T-15: Teacher can assign to individual students or entire class
- AC-T-16: Due date and time limit are configurable
- AC-T-17: Assignment appears in student's Assignments tab on publish
- AC-T-18 (P2): Shareable link generated for any assignment

### 4.2 Print distribution (TH-30, paper-based workflow)

1. Click Print on any assignment
2. Print dialog shows "Include Solution" toggle: off for student copy, on for marking copy
3. Teacher distributes physical paper
4. After completion, teacher uses Mark Papers tool (Section 7)

---

## 5. Reviewing assignment results (TH-35)

### 5.1 Assignment detail view

**URL:** `/teacher/assignments/:id`

**Overview tab:**
- Average grade and score for the class
- Submission progress bar (submitted / in progress / not started / overdue)
- Participant list with status per student

**Students tab:**
- Each student: score, grade, XP earned, submission time, status
- Click a student → opens their full marked submission

**Questions tab:**
- Each question: class average score, percentage correct
- Highlights questions where class average is below 50%

**Chapters tab:**
- Performance grouped by chapter/topic across the class

**AI Insights:**
- "Generate AI insights" button
- AI produces: what the class did well, where students struggled, recommended next steps

### 5.2 Teacher mark override

- Teacher opens any student's submission
- Each mark point shows the student's answer and AI's decision
- Teacher can override any mark with an inline edit
- Override reflected in class analytics immediately
- Student sees: "Your teacher reviewed this mark"

**Acceptance criteria:**
- AC-T-19: Assignment detail shows average score and submission count
- AC-T-20: Students / Questions / Chapters tabs available
- AC-T-21: Clicking a student opens their full marked submission
- AC-T-22: Teacher can override any AI mark for any student
- AC-T-23: Mark override reflected in class analytics
- AC-T-24: AI insights generated on demand for any assignment
- AC-T-25: Class results exportable to CSV

---

## 6. Student management (ILAP-07, ILAP-12)

### 6.1 Invite students

| Method | Description |
|--------|-------------|
| Individual email | Enter student email; student receives invitation |
| Share link | Copy invitation link; student follows link and joins |
| Bulk import | CSV file with names and emails (P3 — school accounts only) |

### 6.2 Student list

- All students who have accepted the teacher's invitation
- Status per student: active / inactive / no activity this week
- Quick links: view profile, view history, send assignment

### 6.3 Student profile (teacher view)

- Performance over time (chart)
- Chapter stars earned
- Assignment history
- Flagged marks awaiting review

**Acceptance criteria:**
- AC-T-26: Teacher can invite students by email
- AC-T-27: Invitation link works for students without an existing account
- AC-T-28: Teacher can view any student's performance history
- AC-T-29: Teacher can filter student list by class

---

## 7. Class management (TH-37)

- Teacher creates named classes (groups of students)
- Students enrolled in one or more classes
- Assignments distributed to entire classes

**Class board (TH-27):**
- Teacher can enable class XP board per class
- Teacher sets weekly XP goal
- Students can opt to hide themselves

**Acceptance criteria:**
- AC-T-30: Teacher can create classes and enroll students
- AC-T-31: Assignments can be distributed to an entire class
- AC-T-32: Class board can be enabled/disabled per class

---

## 8. Mark papers tool — batch OCR (TH-30) — P2

### 8.1 Workflow

1. Open Mark Papers tool
2. Optionally upload question paper (PDF or photo)
3. Optionally upload mark scheme
4. Upload each student's completed paper (up to 40 students per batch)
5. Associate each upload with a student name
6. System OCR-reads handwriting per student
7. AI marks each question against the scheme
8. Results: per-student, per-question breakdown
9. Teacher reviews and adjusts any marks
10. Export class results (CSV)
11. Print marked papers with AI feedback for each student

### 8.2 Photo requirements

- One photo per page
- Straight angle; all corners visible
- Maximum 10 MB per file
- Supported: JPG, PNG

### 8.3 Batch limits

- Up to 40 students per marking run
- Monthly usage limit: 5 papers (free), 200 papers (premium)

**Acceptance criteria:**
- AC-T-33 (P2): Teacher can upload up to 40 student papers in one batch
- AC-T-34 (P2): OCR processes handwritten answers
- AC-T-35 (P2): Results shown per-student, per-question
- AC-T-36 (P2): Teacher can adjust individual marks
- AC-T-37 (P2): Class results exportable
- AC-T-38 (P2): Marked papers printable with AI feedback

---

## 9. Answer key generation (TH-32) — P2

**Workflow:**
1. Open Answer Key tool
2. Select an assignment or upload a paper
3. Select output format: Answer only / Short working / Full solutions with marking steps
4. AI generates answer key
5. Teacher reviews and downloads

**Quality mechanism:** Triple-verification — primary AI solves, second AI checks, third AI resolves disagreements.

**Usage limits:** 3/month (free), 40/month (premium).

**Acceptance criteria:**
- AC-T-39 (P2): Answer key generated for any assignment
- AC-T-40 (P2): Three output format options available
- AC-T-41 (P2): PDF download available

---

## 10. Copy a paper tool (TH-33) — P2

**Workflow:**
1. Upload existing paper (PDF or photo)
2. Adjust similarity slider (5 steps: exact format → new topics)
3. Set difficulty
4. Generate (optionally with answer key simultaneously)
5. Review and assign or save

**Acceptance criteria:**
- AC-T-42 (P2): Teacher can upload an existing paper
- AC-T-43 (P2): Similarity slider with at least 3 positions
- AC-T-44 (P2): Generated paper has same structure as original

---

## 11. Print paper editor (TH-31) — P2

**Purpose:** Customise printed layout of assignments before distribution.

**Toolbar:**
- Undo/redo
- Text formatting: font, size, bold, italic, underline, colour
- Text alignment
- Tables
- Equation editor
- Page breaks, divider lines
- Picture insertion

**Templates:**
- Save page setup (margins, headers, footers)
- Save answer spaces: Lines / Box / Blank
- Reusable across assignments

**Print dialog:**
- "Include Solution" toggle: off for student copy, on for marking copy
- PDF download

**Acceptance criteria:**
- AC-T-45 (P2): Print editor with rich-text formatting
- AC-T-46 (P2): Template save/load
- AC-T-47 (P2): "Include Solution" toggle
- AC-T-48 (P2): PDF export from editor

---

## 12. Teacher AI assistant (TH-34) — P2

**Capabilities:**
- "How is Class 3A performing this week?"
- "Which students need extra support in Algebra?"
- "Draft a practice on Trigonometry for homework"
- "Summarise the class performance on the last assignment"

**Data access:** Own classes, students, and assignments only.

**Acceptance criteria:**
- AC-T-49 (P2): Teacher can query class performance in natural language
- AC-T-50 (P2): Assistant provides answers referencing actual class data
- AC-T-51 (P2): Assistant can draft or suggest assignments

---

## 13. Bookmarks (TH-44)

- Teacher can bookmark any question, note, or resource
- Bookmarks accessible from sidebar

**Acceptance criteria:**
- AC-T-52: Teacher can bookmark any question
- AC-T-53: Bookmarks accessible from navigation

---

## 14. Mobile teacher access

Full teacher functionality available on mobile (responsive PWA).

Specifically available on mobile:
- Assignment creation and distribution
- Class results review
- Student performance monitoring
- Mark Papers tool
- AI Assistant

**Acceptance criteria:**
- AC-T-54: Assignment creation works on mobile
- AC-T-55: Class results view works on mobile
