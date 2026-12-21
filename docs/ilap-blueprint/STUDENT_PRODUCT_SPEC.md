# ILAP — Student Product Specification

This document specifies the complete student-facing product experience.

---

## 1. Onboarding (ILAP-02)

### First-time setup

**Entry point:** Home page or sign-up prompt.

**Trigger:** Any new authenticated user who has not completed onboarding.

**Step flow:**

| Step | Screen | User action | System response |
|------|--------|-------------|----------------|
| 1 | Role selection | Select "I'm a student" | Curriculum selection shown |
| 2 | Curriculum selection | Select curriculum (A-Level, IGCSE, IB, etc.) | Exam board selection shown for A-Level |
| 2a | Exam board selection | Select AQA / Edexcel / OCR / CAIE | Subject selection shown |
| 3 | Subject selection | Select one or more subjects | Exam date input shown |
| 4 | Exam date input | Input upcoming exam date(s) | "Your plan is ready" confirmation |
| 5 | Confirmation | View plan summary | Home screen with personalised dashboard |

**Post-onboarding:**
- Subjects editable at any time via Profile → My subjects
- Exam dates managed via Exam Calendar (TH-40)
- Onboarding wizard can be revisited via Profile → Edit learning profile

**Acceptance criteria:**
- AC-S-01: Onboarding completes in 5 steps
- AC-S-02: Skippable with minimal defaults (English, A-Level, Maths)
- AC-S-03: Subjects and exam dates editable after onboarding
- AC-S-04: Dashboard is personalised to selected subjects immediately after onboarding

---

## 2. Student dashboard (ILAP-03, TH student home)

The student's central hub. All widgets are visible on a single scrollable page.

**URL:** `/dashboard` or `/` (authenticated home)

**Widget inventory:**

| Widget | Description | Data source |
|--------|-------------|-------------|
| Streak tile | Today's streak count + XP progress toward goal | Gamification data |
| Exam countdown | Days until next exam | Exam calendar |
| Pending assignments | Teacher assignments due; "Late" tag if overdue | Assignments data |
| Today's missions | 3 daily missions with progress | Missions data |
| Recommended practices | AI-suggested based on weakest chapters | Chapter stars + attempts |
| Recent sessions | Last 3 practice sessions with quick-resume | Attempts history |
| Active challenges | Monthly/seasonal challenge progress | Challenges data |
| Class board | Class XP effort board (if teacher-enabled) | Class data |

**Navigation:**
- Desktop: left sidebar (Home, Practice, Assignments, Study, AI Tutor, Reports, Bookmarks, Profile)
- Mobile: bottom tab bar (Practice, Study, AI Tutor, Reports, Profile)

**Acceptance criteria:**
- AC-S-05: Dashboard loads within 3 seconds
- AC-S-06: Streak tile shows current streak and XP progress
- AC-S-07: Pending assignments are shown with due dates and "Late" tag where applicable
- AC-S-08: At least one recommended practice shown for students who have attempted questions
- AC-S-09: Dashboard is not empty on first login (shows onboarding prompts)

---

## 3. Practice setup and question generation (TH-01, ILAP-01)

### 3.1 Create practice flow

**Entry:** "+ Create practice" button (dashboard, sidebar, top nav).

**Four-step flow:**

**Step 1 — Select subject**
- Recent subjects shown at top
- Full A-level subject catalog available
- Curriculum filtered by exam board selected during onboarding

**Step 2 — Select scope**
- Choose chapters from subject's syllabus (multi-select)
- OR: Upload personal notes for custom question generation (P2)

**Step 3 — Select difficulty**
- Options: Easy / Standard / Hard / Expert / Master
- Description of each level shown
- Default: Standard

**Step 4 — Configure**
- Optional time limit: 15 / 30 / 45 / 60 / 90 / 120 minutes, or Untimed
- Question types: MCQ / Short answer / Long answer (or any mix)
- Question count: 1–20 (default: 10)
- Press "Generate by AI"

**Loading state:** "Generating your practice questions…" with progress indicator.

**Error state:** If generation fails, specific error shown. No partial set displayed.

**Acceptance criteria:**
- AC-S-10: Practice creation completes in 4 steps
- AC-S-11: Student can select any combination of chapters from their subject
- AC-S-12: AI generates practice within 10 seconds
- AC-S-13: Practice contains the requested number of questions
- AC-S-14: "Try a question" shortcut on home skips to built-in questions

---

## 4. Practice session (ILAP-05, TH-02, TH-03, TH-04)

### 4.1 Session interface

**Layout:**
- Progress rail at top: one indicator per question (unanswered / answered / flagged)
- Question text in main area
- Answer input below question
- Timer (if set) at top right
- Prev / Next navigation
- Action buttons: Change Question, Flag Question, Ask for a Hint (pre-submit only)

**Progress rail behaviour:**
- Clicking any position navigates to that question
- Answered questions are filled; unanswered are empty; flagged are marked distinctly
- Auto-saves answer on navigation away from a question

### 4.2 Answer input modes

**Multiple choice (TH-02):**
- Selectable option buttons (A/B/C/D)
- Selection auto-advances to next question (or Prev/Next navigation)
- Change answer by selecting a different option

**Typed written answer (PT-03, TH-03):**
- Rich-text textarea with inline math tool (P1)
- Plain textarea in P0 (preserved from current implementation)
- 6,000 character limit

**Photo upload (PT-04, TH-04):**
- "Add a photo of your working" button
- Up to 4 photos
- Browser-side resize to 1600px
- Preview shown with remove button
- Photos tagged "used for marking only, never saved"

**Handwriting canvas (TH-05) — P2:**
- Full-screen canvas overlay
- Write with finger or stylus
- Eraser and undo/redo
- Tick button triggers OCR → review → confirm

### 4.3 During-session tools

| Tool | Trigger | Behaviour |
|------|---------|-----------|
| Change Question | "🔄 Change Question" button | Regenerates current question from same chapter; answer cleared |
| Flag Question | 🚩 icon | Marks question as faulty; continues session |
| Ask for a Hint | "Ask AI for a hint" | Opens AI Tutor in hint mode; tutor declines to give the answer |

### 4.4 Submission

1. Student presses "Submit answers"
2. Confirmation dialogue: "X of Y questions answered. Continue?"
3. On confirm: all answers submitted
4. Loading: "Marking your answers…" with progress indicator
5. Results screen shown

**Acceptance criteria:**
- AC-S-15: Progress rail updates on each answered question
- AC-S-16: Answers auto-saved on navigation between questions
- AC-S-17: Submission requires confirmation
- AC-S-18: Timer counts down when time limit is set
- AC-S-19: Session auto-submits on timer expiry (with warning 2 minutes before)
- AC-S-20: "Change Question" replaces current question without ending session
- AC-S-21: AI hint does not reveal the answer to the question

---

## 5. Practice results (TH-07, TH-08, TH-09, PT-10 to PT-14)

### 5.1 Results summary

**Elements:**
- Cambridge grade (A*, A, B, C, D, E) based on percentage and subject grade boundaries (ILAP-06)
- Raw score (e.g. "12/20") in circled examiner style (PT-11)
- XP earned with breakdown
- AI Insights card (TH-09, PT-12/PT-13)
- Fix Mistakes button (TH-49)
- Suggested next actions

### 5.2 AI Insights card

- Summary: 2–3 sentence narrative
- Strengths: What the student did well (at least one point)
- Weaknesses: Where marks were lost (at least one point)
- Next step: One actionable link (e.g. "Revise Chapter 2 → Quadratics")

### 5.3 Per-question detail

For each question:
- Student's submitted answer
- Mark point results (evidence, reason, rule adjustments, awarded/withheld)
- Step-by-step worked solution (P1)
- AI comments on the student's working
- "I think this mark is wrong" link (PT-15)

### 5.4 Chapter performance tab (TH-10)

A tab on the results screen grouping scores by chapter/topic:
- Each chapter shows total marks earned vs available
- Used to feed chapter stars and Reports

### 5.5 Post-results actions

| Action | Behaviour |
|--------|-----------|
| Fix N mistakes | Re-answer only incorrect questions (TH-49) |
| Try a harder one | Opens practice setup with difficulty one step higher |
| New Practice | Opens practice setup with same subject/chapter |
| Share | (P2, TH-48) Generate shareable link |
| Print | Download PDF with or without solutions |
| Delete | Remove this attempt from history |

**Acceptance criteria:**
- AC-S-22: Cambridge grade displayed based on score percentage
- AC-S-23: Per-question detail shows evidence for every mark point
- AC-S-24: Step-by-step worked solution shown for every question (P1)
- AC-S-25: AI Insights card shows at least one strength and one weakness
- AC-S-26: Chapter performance tab groups results by topic
- AC-S-27: "Fix N mistakes" button appears when N > 0 incorrect answers

---

## 6. Fix Mistakes workflow (TH-49)

**Entry:** "Fix N mistakes" button on results screen.

**Behaviour:**
1. Session opens with only the incorrectly answered questions
2. Same answer input interface as original session
3. Each re-answered question is AI-marked immediately on submission
4. +5 XP per corrected mistake
5. Satisfies daily streak requirement for the day
6. Chapter stars are NOT updated (first attempt only counts)
7. Session ends when all questions are re-answered

**Error cases:**
- Incorrect again: Shows "Still not quite right" with the step-by-step solution; no XP awarded for this question
- Skip: Can skip a question without XP

**Acceptance criteria:**
- AC-S-28: Fix Mistakes session presents only incorrect questions
- AC-S-29: +5 XP awarded per corrected mistake
- AC-S-30: Fixing at least one mistake satisfies the daily streak
- AC-S-31: Chapter stars are unaffected by Fix Mistakes
- AC-S-32: If re-answered incorrectly, solution is shown without XP

---

## 7. Assignments (TH-29, TH-02, ILAP-07)

### 7.1 Receiving an assignment

1. Teacher invitation card appears on dashboard
2. Student accepts invitation; teacher's assignments now visible
3. Assignments tab shows all pending, in-progress, and completed assignments

**Assignment item shows:**
- Subject and chapter
- Question count
- Time limit (if set)
- Due date
- "Late" badge if overdue
- Submission status

### 7.2 Starting an assignment

1. Press "Start now"
2. Summary sheet: questions, time, subject, teacher name
3. "I'm ready!" starts the session

**Assignment session:** Same interface as self-created practice.

**Post-submission:** Results shown; teacher sees results in class dashboard.

**Acceptance criteria:**
- AC-S-33: Assignments appear in Assignments tab with due date
- AC-S-34: "Late" tag shown for overdue assignments
- AC-S-35: Assignment session uses same interface as self-created practice
- AC-S-36: Teacher sees result in class dashboard after student submits

---

## 8. Study tab (TH-13, TH-14, TH-15, TH-47, ILAP-11)

### 8.1 Study hub

Navigation: subject → chapter → Notes / Summaries / Flash Cards / (Highlights P2)

**Recently accessed items appear at top.**

### 8.2 Study notes (TH-13)

- Full chapter notes: concepts, definitions, worked examples, mnemonics
- Math rendered correctly (KaTeX or MathJax)
- "Ask AI" button (floating bottom-right) opens AI Tutor with chapter context
- Language switch: P3

### 8.3 Chapter summaries (TH-14)

- Condensed key revision points per chapter
- Shorter than full notes; suitable for pre-exam revision
- "Ask AI" available

### 8.4 Flash cards with spaced repetition (TH-15)

**Session builder:**
- Select chapters (multi-select or "All")
- Press "Start session"

**Card session:**
- Card front shown: question
- "Tap to flip" reveals answer
- Student marks "Know" or "Don't know"
- Spaced repetition scheduling updated per card
- Session ends with summary: X known, Y to review, next review time

**After session:**
- "Practice now" button pre-fills practice setup with same chapters
- Card mastery tracked per card per student

### 8.5 Highlight notes (TH-47) — P2

- Student highlights any text in chapter notes
- Highlight persists across sessions (not session-only)
- Highlights accessible via dedicated view in Study tab

**Acceptance criteria:**
- AC-S-37: Every chapter has Notes, Summaries, and Flash Cards tabs
- AC-S-38: Math notation renders correctly in notes
- AC-S-39: Flash card session tracks Know/Don't-know per card
- AC-S-40: Spaced repetition suggests next review timing
- AC-S-41 (P2): Highlights persist across sessions

---

## 9. AI Tutor (TH-16) — P2

### 9.1 Access points

| Location | Method |
|----------|--------|
| Dashboard | Sidebar: AI Tutor |
| Mobile | Bottom tab: AI Tutor |
| Practice results | "Ask AI Tutor" under each question |
| Active practice | "Ask AI for a hint" (before submit only) |
| Study notes | "Ask AI" floating button |
| Flash cards | "Ask AI" button |

### 9.2 Capabilities

- Answers academic questions in context of student's performance
- References actual student data (chapters, grades, weak areas)
- Suggests practices ("Create practice on these chapters")
- Provides non-spoiling hints during active practice
- Explains mark scheme decisions post-results

### 9.3 Constraints

- Declines non-academic topics (games, celebrities, shopping)
- Redirects self-harm statements to resources
- Daily message limit (shown near limit)
- Chat invisible to teachers and classmates
- Displays disclaimer: "Like any AI, can make mistakes"

### 9.4 Practice generation from tutor

- Tutor generates a "Suggested practice" card (subject, chapters, difficulty, count)
- Student can modify verbally: "Make it harder" / "Only Pure Maths Chapter 3"
- "Create practice" navigates to pre-filled practice setup

**Acceptance criteria:**
- AC-S-42 (P2): Tutor responds with student-specific performance data
- AC-S-43 (P2): Tutor provides hints without revealing the answer during practice
- AC-S-44 (P2): Non-academic queries are declined gracefully
- AC-S-45 (P2): Tutor can generate a suggested practice card

---

## 10. Reports and analytics (TH-17, TH-18, TH-19, PT-16, PT-17)

### 10.1 Reports overview

- Average score over time (line chart with filter)
- KPI cards: practices attempted, questions attempted, avg time per question
- Filter options: Last 7 days / Last 30 days / All time / Custom

### 10.2 Subject drill-down

Tap a subject to see:
- Score trend chart
- Exam Ready % ring (TH-18)
- "Next Stars" section: chapters closest to a new star with "Practise" buttons
- Best chapters (top 3) and worst chapters (bottom 3)
- "All chapters" — full list with star ratings

### 10.3 Chapter stars (TH-19)

| Star | Name | Requirement |
|------|------|-------------|
| 1 | Practised | Sufficient answers at good grade |
| 2 | Strong | More answers including hard questions |
| 3 | Mastered | Good grade again after several days (spaced repetition) |

**Rules:**
- Only first attempt counts toward stars (Fix Mistakes does not count)
- "Mastered" requires a time gap between attempts
- Stars feed into Exam Ready % calculation
- Never decreases (once earned, permanent)

**Acceptance criteria:**
- AC-S-46: Reports show score trend over time as a chart
- AC-S-47: Filter by time range works
- AC-S-48: Subject drill-down shows chapter breakdown with stars
- AC-S-49: Exam Ready % increases as more chapters are mastered
- AC-S-50: "Next Stars" section shows actionable chapters

---

## 11. Gamification

### 11.1 Daily streak (TH-20)

- Streak shown on dashboard and in profile
- Day counts when: ≥50% of practice is completed OR a mistake is fixed
- Three goal tiers: Casual (30 XP), Regular (60 XP), Serious (100 XP)
- Shields: 1 earned per 7-day streak; max 2 (free) / 3 (premium); consumed on missed day
- Recovery: once per 30 days, meeting goal today + tomorrow restores a lost streak ≥3 days

### 11.2 XP system (TH-21)

| Activity | XP |
|----------|---|
| Each answer submitted | +2 XP |
| Each written answer | +3 XP (instead of +2) |
| Correct at Easy difficulty | +1 XP bonus |
| Correct at Master difficulty | +5 XP bonus |
| Practice completion | +10 XP |
| On-time assignment | +20 XP (instead of +10) |
| Top grade | +20 XP |
| Next grade down | +10 XP |
| Beat recent average | +15 XP |
| First great grade at harder level | +20 XP |
| Fix a mistake | +5 XP per corrected mistake |
| **Daily cap** | **300 XP** |

### 11.3 Badges (TH-22)

Awarded for:
- Streak milestones (3-day, 7-day, 30-day, etc.)
- Practice count milestones
- XP milestones
- Assignment completion milestones
- Fixed mistakes milestones
- Podium badges (top 3 in weekly league)

Badge collection visible in profile. New badges announced on result screen.

### 11.4 Daily missions (TH-24)

- Three missions refreshed daily
- Examples: "Finish a practice", "Fix 3 mistakes", "Complete a flashcard session"
- Each mission: 10–15 XP
- Completing all three: +20 XP bonus

### 11.5 Class board (TH-27) — Teacher-enabled

- Shows class XP effort (never scores)
- Teacher sets weekly class XP goal
- Resets Monday
- Student toggle: "Hide me from classmates"

**Acceptance criteria:**
- AC-S-51: Streak counter on dashboard
- AC-S-52: XP awarded immediately after each marking result
- AC-S-53: Daily cap of 300 XP enforced
- AC-S-54: Badges announced on result screen
- AC-S-55: Daily missions refreshed at midnight UTC
- AC-S-56: Class board shows XP effort only, never scores

---

## 12. Progress history

**URL:** `/history` or `/practice/history`

- Complete record of all practices and assignments
- Grouped by date (most recent first)
- Each entry: subject, chapter, score, grade, date
- Click to view full results

**Acceptance criteria:**
- AC-S-57: History shows all past practices and assignments
- AC-S-58: Clicking a history entry shows the full marked result

---

## 13. Bookmarks (TH-44)

- Any question, note, or flashcard can be bookmarked
- Bookmark icon on every bookmarkable item
- Bookmarks accessible from sidebar / navigation
- Grouped by type (Questions / Notes / Flash Cards)

**Acceptance criteria:**
- AC-S-59: Any question, note, or flashcard can be bookmarked
- AC-S-60: Bookmarks accessible from navigation

---

## 14. Profile and settings

### 14.1 Profile page

- Display name and avatar
- Subjects and exam dates
- Badge collection
- Streak statistics
- Privacy settings (TH-42)

### 14.2 Privacy controls (TH-42)

| Setting | Description |
|---------|-------------|
| Show in weekly leagues | Opt out of competitive ranking |
| Show name and photo | Shows nickname if off |
| Show on class boards | Hides from class XP board |
| Study buddy requests | (P3) Control who can send requests |

**Always visible to teacher:** Study days, XP, streak. Privacy settings do not affect teacher visibility.

### 14.3 Settings

- Theme: Light / Dark / System
- Daily goal: Casual / Regular / Serious
- Exam dates
- Notifications (P2)

**Acceptance criteria:**
- AC-S-61: Profile shows badge collection and streak statistics
- AC-S-62: Privacy controls apply to league and class board visibility
- AC-S-63: Teacher always sees core stats (days studied, XP, streak)

---

## 15. Exam calendar (TH-40) — P2

- Student adds upcoming exam dates by subject
- Cambridge official timetable available as a reference
- Countdown to next exam shown on dashboard

**Acceptance criteria:**
- AC-S-64 (P2): Student can add exam date for any subject
- AC-S-65 (P2): Exam countdown shown on dashboard
