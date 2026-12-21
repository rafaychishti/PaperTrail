# ILAP — Page and Navigation Specification

This document specifies every page, significant modal, and navigation structure in ILAP.

---

## Navigation system

### Desktop (sidebar)

**Student sidebar:**
| Item | URL | Icon concept |
|------|-----|-------------|
| Home | /dashboard | House |
| Practice | /practice | Pencil |
| Assignments | /assignments | Clipboard |
| History | /history | Clock |
| Study | /study | Book |
| AI Tutor | /tutor | Sparkle |
| Reports | /reports | Chart |
| Bookmarks | /bookmarks | Bookmark |
| Profile | /profile | Person |

**Teacher sidebar:**
| Item | URL |
|------|-----|
| Home | /teacher/dashboard |
| Assignments | /teacher/assignments |
| Students | /teacher/students |
| Classes | /teacher/classes |
| AI Assistant | /teacher/assistant |
| Bookmarks | /teacher/bookmarks |
| Tools | /teacher/tools |

**Admin sidebar (P3):**
| Item | URL |
|------|-----|
| Overview | /admin/dashboard |
| Analytics | /admin/analytics |
| Users | /admin/users |
| Classes | /admin/classes |
| School Profile | /admin/school |

### Mobile (bottom tab bar)

**Student bottom tabs:**
1. Practice
2. Study
3. AI Tutor
4. Reports
5. Profile

**Teacher bottom tabs:**
1. Assignments
2. Students
3. Tools
4. Profile

---

## Student pages

### PAGE-01: Student Dashboard

**URL:** `/dashboard`  
**Role:** Student  
**Purpose:** Central hub — all student activity in one view  
**Entry point:** Default page after sign-in; nav sidebar Home

**Layout:**
- Full-width header: streak tile + exam countdown (side by side)
- Widget grid (2 columns desktop, 1 column mobile):
  - Pending assignments
  - Today's missions
  - Recommended practices
  - Recent sessions
  - Active challenges
  - Class board (if teacher-enabled)

**Interactions:**
- Streak tile: tap to open goal settings
- Assignment item: tap to start
- Mission item: tap to see details
- Recommended practice: tap to open practice setup pre-filled
- Recent session: tap to view results

**Empty state:** Onboarding prompts ("Select subjects to get personalised recommendations")

**Loading state:** Skeleton placeholders for each widget

**Error state:** Widgets load independently; failed widgets show "Couldn't load" with retry

**Responsive:** 2-column grid → 1-column on mobile

**Features:** PT-16, PT-17, PT-18, PT-19, TH-20, TH-21, TH-24, TH-27, TH-29, TH-40, ILAP-03

---

### PAGE-02: Practice Setup

**URL:** `/practice/new`  
**Role:** Student  
**Purpose:** Configure and generate a practice session  
**Entry point:** "+ Create practice" button; "Practise" button on chapter pages

**Layout:**
- Step indicator (1–4)
- Current step form
- Back / Next buttons

**Steps:**
1. Subject selection (search + recent subjects)
2. Chapter selection (multi-select checklist from subject's syllabus)
3. Difficulty selection (5 cards with descriptions)
4. Configuration (question types, count, time limit)

**Interactions:**
- Subject search filters list
- Chapters: select all / deselect all
- Difficulty: single select
- "Generate by AI" button on step 4

**Loading state:** "Generating your practice questions…" with progress indicator (10s maximum)

**Empty state:** Step 1 shows "No subjects found — check your profile settings"

**Error state:** Generation failure shows specific message; retry available

**Responsive:** Vertical stepper on mobile

**Features:** TH-01, TH-02, TH-03, TH-04, ILAP-01, ILAP-04

---

### PAGE-03: Practice Session

**URL:** `/practice/:id`  
**Role:** Student  
**Purpose:** Answer questions in a session  
**Entry point:** Practice Setup completion; Resume from dashboard

**Layout:**
- Top bar: timer (if set), question count (3/10), progress rail
- Main: question text + answer input
- Bottom: Prev / Next / Submit buttons + tool buttons

**Progress rail:** Clickable; shows answered/unanswered/flagged per question

**Answer input:** Swapped in based on question type (MCQ, typed, photo)

**Tool buttons:**
- 🔄 Change Question
- 🚩 Flag Question
- 💡 Ask AI for a Hint (opens AI Tutor panel; pre-submit only)

**Loading state:** Spinner while loading session from server

**Empty state:** N/A (session always has at least 1 question)

**Error state:** If answer save fails, warning shown; local auto-save fallback

**Responsive:** One question per screen on mobile (swipeable)

**Features:** PT-01 through PT-09, TH-01 through TH-11, ILAP-05

---

### PAGE-04: Practice Results

**URL:** `/practice/:id/results`  
**Role:** Student  
**Purpose:** View marked results for a completed session  
**Entry point:** Auto-navigated after submission; History list

**Layout:**
- Summary header: grade ring, score, XP earned
- AI Insights card (expandable)
- Suggested actions bar: Fix Mistakes / Try Harder / New Practice
- Per-question accordion list
- Chapter performance tab
- History tab

**Per-question accordion:**
- Collapsed: score, topic, one-line summary
- Expanded: evidence, reason, rule adjustments, step-by-step solution, challenge link

**Loading state:** "Marking your answers…" with progress steps (optional)

**Error state:** If marking fails for any question, that question shows error state; others shown normally

**Responsive:** Single column on mobile; accordion collapses by default

**Features:** PT-10 through PT-17, TH-07 through TH-10, TH-09, TH-49, ILAP-06

---

### PAGE-05: Fix Mistakes Session

**URL:** `/practice/:id/fix-mistakes`  
**Role:** Student  
**Purpose:** Re-answer only incorrectly answered questions  
**Entry point:** "Fix N mistakes" button on results screen

**Layout:** Same as Practice Session but:
- Header shows "Fixing N mistakes" instead of session title
- Only incorrect questions present
- "+5 XP per corrected mistake" reminder shown

**After each question:**
- If corrected: "+5 XP" animation shown
- If still wrong: step-by-step solution displayed

**Responsive:** Same as Practice Session

**Features:** TH-49

---

### PAGE-06: Assignments List (Student)

**URL:** `/assignments`  
**Role:** Student  
**Purpose:** View all pending, in-progress, and completed assignments  
**Entry point:** Sidebar / nav; dashboard assignments widget

**Layout:**
- Filter tabs: All / Pending / Completed / Late
- Assignment list (sorted by due date)

**Assignment item:** Subject, chapter, question count, time limit, due date, status badge

**Empty state:** "No assignments yet. When a teacher assigns you work, it will appear here."

**Loading state:** Skeleton list items

**Responsive:** Card list on all screen sizes

**Features:** TH-29, ILAP-07, ILAP-12

---

### PAGE-07: Assignment Session

**URL:** `/assignments/:id/session`  
**Role:** Student  
**Purpose:** Complete an assigned task  
**Entry point:** "Start now" on assignment list; "I'm ready!" after summary

**Layout:** Identical to PAGE-03 (Practice Session) with assignment context in header

**Pre-session summary:** Assignment title, teacher name, questions, time, due date.

**Features:** TH-29, ILAP-05

---

### PAGE-08: Assignment Results (Student)

**URL:** `/assignments/:id/results`  
**Role:** Student  
**Purpose:** View marked results for a submitted assignment  
**Entry point:** Auto-navigated after submission

**Layout:** Identical to PAGE-04 (Practice Results) with assignment context

**Additional:** Note indicating teacher can review this result

**Features:** TH-07, TH-08, TH-09, TH-35, ILAP-06

---

### PAGE-09: Study Hub

**URL:** `/study`  
**Role:** Student  
**Purpose:** Browse subjects and chapters for study resources  
**Entry point:** Sidebar Study; bottom tab Study

**Layout:**
- Subject cards (recently accessed at top)
- Each card: subject name, star progress summary
- Search bar

**Empty state:** "Select subjects in your profile to see study resources"

**Responsive:** 2-3 column card grid → 1 column mobile

**Features:** TH-13, TH-14, TH-15, TH-19, ILAP-11

---

### PAGE-10: Chapter View

**URL:** `/study/:subjectId/:chapterId`  
**Role:** Student  
**Purpose:** Study notes, summaries, and flashcards for a chapter  
**Entry point:** Study Hub; "Revise this chapter" links in results

**Layout:**
- Chapter header: name, star level, Exam Ready contribution
- Tab navigation: Notes / Summary / Flash Cards / (Highlights P2)
- Content area
- Floating "Ask AI" button (bottom right)

**Notes tab:** Full chapter notes with math rendering; "🌐" language toggle (P3)

**Summary tab:** Key revision points; bullet-style

**Flash Cards tab:**
- Card count + mastery stats
- "Start session" button
- Flash card session in full-screen overlay (PAGE-11)

**Highlights tab (P2):** All highlights made in this chapter's notes

**Loading state:** Skeleton for content area

**Error state:** "Content unavailable — check your connection"

**Responsive:** Tab navigation collapses to dropdown on mobile

**Features:** TH-13, TH-14, TH-15, TH-47, ILAP-11

---

### PAGE-11: Flash Card Session (overlay)

**URL:** Modal/overlay on PAGE-10  
**Role:** Student  
**Purpose:** Complete a timed flash card session with spaced repetition  
**Entry point:** "Start session" on Flash Cards tab

**Layout (full screen):**
- Card number (3/15)
- Card face (front → flip → back)
- "Tap to flip" prompt
- Know / Don't know buttons (after flip)
- Exit / progress shown

**Session complete view:**
- Known: X, Don't know: Y
- Next review timing for each "Don't know" card
- "Practice now" button (opens Practice Setup pre-filled)

**Features:** TH-15

---

### PAGE-12: AI Tutor

**URL:** `/tutor`  
**Role:** Student  
**Purpose:** Conversational AI with student performance context  
**Entry point:** Sidebar AI Tutor; bottom tab; inline buttons; practice session

**Layout:**
- Chat thread (messages top to bottom)
- Input field + send button
- History button (previous conversations)
- New conversation button

**Suggested practice card:** Subject, chapters, difficulty, count. "Create practice" button links to PAGE-02 pre-filled.

**Empty state:** Suggested starter prompts ("How am I doing?", "Plan my revision for Friday")

**Responsive:** Full-screen on mobile; side panel on desktop

**Features:** TH-16

---

### PAGE-13: Reports Overview

**URL:** `/reports`  
**Role:** Student  
**Purpose:** Performance analytics and progress  
**Entry point:** Sidebar Reports; bottom tab Reports

**Layout:**
- Filter bar: Last 7 days / Last 30 days / All time / Custom
- KPI card row: practices attempted, avg score, questions attempted
- Average score over time (line chart)
- Subject list with star summaries

**Responsive:** Chart scales to container; KPI cards wrap on mobile

**Features:** TH-17, TH-18, TH-19, PT-16, PT-17

---

### PAGE-14: Subject Report

**URL:** `/reports/:subjectId`  
**Role:** Student  
**Purpose:** Subject-level performance drill-down  
**Entry point:** Clicking a subject on PAGE-13

**Layout:**
- Exam Ready % ring
- Score trend chart for this subject
- "Next Stars" section: closest-to-star chapters with "Practise" buttons
- Best chapters / Worst chapters
- "All chapters" full list with star icons

**Features:** TH-17, TH-18, TH-19

---

### PAGE-15: Practice History

**URL:** `/history`  
**Role:** Student  
**Purpose:** Complete record of all practice sessions and assignments  
**Entry point:** Sidebar History

**Layout:**
- Filter: All / Practices / Assignments
- Timeline list grouped by date
- Each entry: subject, chapter, score, grade, date

**Empty state:** "Nothing here yet — complete a practice to start your history"

**Features:** PT-16, PT-17, TH-17

---

### PAGE-16: Bookmarks

**URL:** `/bookmarks`  
**Role:** Student/Teacher  
**Purpose:** Saved questions, notes, and flashcards  
**Entry point:** Sidebar Bookmarks

**Layout:**
- Tabs: Questions / Notes / Flash Cards
- Item list per tab with remove button

**Empty state per tab:** "No bookmarked [questions/notes/flash cards] yet"

**Features:** TH-44

---

### PAGE-17: Student Profile

**URL:** `/profile`  
**Role:** Student  
**Purpose:** Personal profile, badge collection, and settings  
**Entry point:** Sidebar Profile; bottom tab Profile

**Layout:**
- Avatar, display name, subjects
- Streak statistics (current streak, longest streak)
- Badge collection (most recent 6; "See all" expands)
- Settings sections (see PAGE-18)

**Responsive:** Single column; badges in a grid

**Features:** PT-21, TH-20, TH-21, TH-22, TH-42, ILAP-02

---

### PAGE-18: Settings

**URL:** `/settings`  
**Role:** Student/Teacher  
**Purpose:** App configuration and preferences  
**Entry point:** Profile page

**Sections:**
- Learning profile (subjects, exam dates, exam board)
- Appearance (theme: light/dark/system)
- Daily goal (Casual/Regular/Serious)
- Notifications (P2)
- Privacy (league visibility, class board, name/photo)
- Account (email, sign out, delete account)

**Features:** TH-42, ILAP-02, PT-21

---

### PAGE-19: Onboarding Wizard

**URL:** `/onboarding`  
**Role:** Student/Teacher (new users)  
**Purpose:** Initial setup and personalisation  
**Entry point:** Auto-triggered for new authenticated users

**Layout:** Full-page wizard with step indicator and progress bar

**Steps:** 5 steps (see STUDENT_PRODUCT_SPEC.md Section 1)

**Skip option:** Available after step 1; defaults to English/A-Level/Maths

**Features:** ILAP-02, PT-21

---

## Shared pages

### PAGE-20: Sign In

**URL:** `/login`  
**Role:** Any  
**Purpose:** Authenticate existing user  
**Entry point:** Nav sign-in button; redirect from protected routes

**Layout:**
- Google Sign In button (OAuth)
- Email/password form
- "Sign up" link

**Features:** PT-21

---

### PAGE-21: Sign Up

**URL:** `/signup`  
**Role:** Any (new users)  
**Purpose:** Create a new account  
**Entry point:** "Sign up" link; landing page CTA

**Layout:**
- Google Sign In button
- Email/password form with confirm password
- Role selection (student/teacher)
- Terms of service checkbox

**Features:** PT-21, ILAP-02

---

### PAGE-22: Auth Callback

**URL:** `/auth/callback`  
**Role:** Any  
**Purpose:** OAuth code exchange and redirect  
**Entry point:** OAuth provider redirect (auto)

**Features:** PT-21

---

### PAGE-23: 404 / Error

**URL:** `*` (not matched)  
**Purpose:** Handle unknown routes and unexpected errors  
**Layout:** Friendly error message, return to home button

---

## Teacher pages

### PAGE-24: Teacher Dashboard

**URL:** `/teacher/dashboard`  
**Role:** Teacher  
**Purpose:** Overview of active assignments, class activity, and student alerts  
**Entry point:** Default page after teacher sign-in

**Layout:**
- Active assignments with submission progress
- Students requiring attention
- Quick action buttons (New Assignment, Mark Papers, Answer Key)

**Features:** TH-29, TH-35, ILAP-07, ILAP-12

---

### PAGE-25: Teacher Assignments List

**URL:** `/teacher/assignments`  
**Role:** Teacher  
**Purpose:** Manage all assignments  
**Entry point:** Sidebar Assignments

**Layout:**
- Filter tabs: All / Active / Draft / Archived
- Assignment list with status, submission count, avg score
- "New Assignment" button

**Empty state:** "No assignments yet. Create one to get started."

**Features:** TH-29, TH-45

---

### PAGE-26: Create / Edit Assignment

**URL:** `/teacher/assignments/new` or `/teacher/assignments/:id/edit`  
**Role:** Teacher  
**Purpose:** Create a new assignment using one of three methods  
**Entry point:** "New Assignment" button

**Layout:**
- Method selector: AI Generate / Upload Paper / Write Manually
- Configuration form (subject, chapters, difficulty, types, count)
- Question preview and edit
- Assign / Print / Save Draft buttons

**Features:** TH-29, TH-31, TH-45

---

### PAGE-27: Assignment Detail (Teacher)

**URL:** `/teacher/assignments/:id`  
**Role:** Teacher  
**Purpose:** View class results for a submitted assignment  
**Entry point:** Assignment list; teacher dashboard

**Layout:**
- Assignment header: title, subject, due date, avg score
- Tabs: Overview / Students / Questions / Chapters
- "Generate AI Insights" button

**Overview tab:** Submission progress bar; participant count

**Students tab:** Per-student score, grade, submission time, status

**Questions tab:** Per-question class average; flag count per question

**Chapters tab:** Per-chapter class performance

**AI Insights:** Generated on demand; displayed below tabs

**Features:** TH-35, PT-24, PT-25, ILAP-06

---

### PAGE-28: Student Submission Detail (Teacher View)

**URL:** `/teacher/assignments/:id/submissions/:studentId`  
**Role:** Teacher  
**Purpose:** Review a specific student's marked submission  
**Entry point:** Students tab → click student row

**Layout:**
- Student name and submission time
- Per-question detail (same as student results view)
- Inline mark override on each mark point
- Pending flags highlighted

**Features:** TH-35, PT-15, PT-24

---

### PAGE-29: Mark Papers Tool

**URL:** `/teacher/tools/mark-papers`  
**Role:** Teacher  
**Purpose:** Batch OCR and AI marking of paper-based student work  
**Entry point:** Teacher dashboard; Sidebar Tools; PAGE-24 quick action

**Layout:**
- Upload area: question paper, mark scheme (optional)
- Student upload list: name + photo per student (up to 40)
- "Mark all" trigger button
- Results table (per-student, per-question)
- Export and print buttons

**Loading state:** "Processing X students…" with count progress

**Features:** TH-30 (P2)

---

### PAGE-30: Answer Key Tool

**URL:** `/teacher/tools/answer-key`  
**Role:** Teacher  
**Purpose:** Generate verified answer keys  
**Entry point:** Sidebar Tools; PAGE-24 quick action

**Layout:**
- Select assignment or upload paper
- Format selector (Answer only / Short working / Full solutions)
- "Generate" button
- Preview + download

**Features:** TH-32 (P2)

---

### PAGE-31: Copy a Paper Tool

**URL:** `/teacher/tools/copy-paper`  
**Role:** Teacher  
**Purpose:** Generate a new paper based on an existing one  
**Entry point:** Sidebar Tools

**Layout:**
- Upload area
- Similarity slider (5 steps)
- Difficulty adjustment
- "Generate" button
- Preview + assign/save

**Features:** TH-33 (P2)

---

### PAGE-32: Teacher Students List

**URL:** `/teacher/students`  
**Role:** Teacher  
**Purpose:** Manage student relationships  
**Entry point:** Sidebar Students

**Layout:**
- Student list with class, last active, avg grade
- "Invite student" button
- Search/filter by class, activity, grade

**Features:** ILAP-07, ILAP-12

---

### PAGE-33: Teacher Class Management

**URL:** `/teacher/classes`  
**Role:** Teacher  
**Purpose:** Manage classes and class boards  
**Entry point:** Sidebar Classes

**Layout:**
- Class list with student count
- Create class button
- Per-class: students tab, teachers tab, class board settings

**Features:** TH-27, ILAP-07

---

### PAGE-34: Teacher AI Assistant

**URL:** `/teacher/assistant`  
**Role:** Teacher  
**Purpose:** Conversational assistant with class data access  
**Entry point:** Sidebar AI Assistant

**Layout:** Same as AI Tutor (PAGE-12) with teacher context

**Features:** TH-34 (P2)

---

## Admin pages (P3)

### PAGE-35: School Admin Dashboard

**URL:** `/admin/dashboard`  
**Role:** Admin, Owner  
**Purpose:** School-wide performance overview  

**Features:** TH-36 (P3)

---

### PAGE-36: School User Management

**URL:** `/admin/users`  
**Role:** Admin, Owner  
**Purpose:** Manage teachers, students, and classes  

**Features:** TH-37 (P3)

---

### PAGE-37: School Profile Settings

**URL:** `/admin/school`  
**Role:** Admin, Owner  
**Purpose:** School name, logo, year, terms  

**Features:** TH-38 (P3)

---

## Modals and overlays

| ID | Name | Trigger | Purpose |
|----|------|---------|---------|
| MODAL-01 | Submit confirmation | Student presses Submit | "X/Y answered. Continue?" |
| MODAL-02 | Delete attempt | ⋯ menu → Delete | "Delete this attempt?" with undo |
| MODAL-03 | Mark override | Teacher clicks mark | Inline override field |
| MODAL-04 | Flag submission | "I think this mark is wrong" | Note field + submit |
| MODAL-05 | Streak shield used | Missed day detected | "Shield used. Keep your streak!" |
| MODAL-06 | New badge | Milestone hit | Badge image + name + XP |
| MODAL-07 | Print dialog | Print button | Include Solution toggle + PDF export |
| MODAL-08 | AI Insights | "Generate AI Insights" | AI-generated report inline |
| MODAL-09 | Challenge result | Teacher reviews flag | "Your challenge was reviewed" |
