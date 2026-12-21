# ILAP — User Journeys

This document defines 20 complete end-to-end user journeys for ILAP. Journeys 1–13 are adapted from Thinka research with ILAP-specific adjustments. Journeys 14–20 cover PaperTrail's existing workflows and new ILAP capabilities.

---

## JOURNEY-01: Student creates and completes a self-directed practice

**Role:** Student  
**Preconditions:** Authenticated; subjects set in profile  
**Entry point:** Dashboard → "+ Create practice"  
**Features:** TH-01, TH-02, TH-03, TH-04, TH-07, TH-08, TH-09, TH-49, ILAP-05

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Presses "+ Create practice" | Opens subject selection (PAGE-02 step 1) |
| 2 | Selects subject from recent or catalog | Moves to chapter selection |
| 3 | Selects one or more chapters | Confirms scope; moves to difficulty |
| 4 | Selects difficulty (Standard) | Moves to configuration |
| 5 | Sets time limit (30 min) and question mix | Confirms settings |
| 6 | Presses "Generate by AI" | AI generates questions; loading shown |
| 7 | (Within 10 seconds) Practice loads | First question displayed; progress rail; timer starts |
| 8 | Answers questions (MCQ / typed / photo) | Progress rail updates; answers auto-saved |
| 9 | Navigates between questions via Prev/Next or rail | Questions saved in-session |
| 10 | Presses "Submit answers" | Confirmation dialogue: "8/10 questions answered" |
| 11 | Confirms submission | AI marks all questions; loading shown |
| 12 | Results screen shown (PAGE-04) | Grade, score, XP, AI Insights card |
| 13 | Reviews per-question detail | Evidence, reason, rule adjustments, step-by-step solution |
| 14 | Checks Chapter performance tab | Scores grouped by topic |
| 15 | Chooses next action | "Fix mistakes" / "Try harder" / "New practice" |

**Data created:** Practice, Submission, SubmissionAnswer × 10, MarkResult × 10, XPEvents  
**Success state:** Results displayed; XP and streak updated; chapter stars recalculated  
**Error — generation fails:** Message shown; retry available  
**Error — marking fails:** Specific message; answer text preserved; retry available

---

## JOURNEY-02: Student completes a teacher assignment

**Role:** Student  
**Preconditions:** Authenticated; teacher invitation accepted  
**Entry point:** Dashboard assignments widget or Assignments tab  
**Features:** TH-29, ILAP-07, ILAP-12

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Sees pending assignment on dashboard | Card shows teacher name, subject, due date |
| 2 | Opens Assignments tab | List of assignments with status |
| 3 | Presses "Start now" on an assignment | Assignment summary sheet shown |
| 4 | Reviews summary (questions, time, subject, teacher, due date) | — |
| 5 | Presses "I'm ready!" | Practice interface loads (PAGE-07) |
| 6 | Completes questions (same as JOURNEY-01, steps 7–11) | — |
| 7 | Submits | AI marks immediately |
| 8 | Results displayed | Grade, score, AI insights; teacher sees result in dashboard |

**Alternative — timer expires:** Auto-submit with 2-minute warning  
**Late submission:** Allowed; tagged "Late" in teacher's view  
**Data created:** Submission, MarkResult per question, XPEvent (assignment bonus +20 XP if on time)

---

## JOURNEY-03: Student submits a handwritten answer (photo)

**Role:** Student  
**Preconditions:** In an active practice or assignment session  
**Entry point:** Written-answer question → "Add a photo"  
**Features:** PT-04, TH-04

| Step | User action | System response |
|------|-------------|----------------|
| 1 | On written-answer question, taps "Add a photo" | File picker or camera opens |
| 2 | Photographs handwritten working | Photo selected/captured |
| 3 | Uploads photo | Browser resizes to 1600px; preview shown |
| 4 | Sees photo preview with remove button | — |
| 5 | Optionally adds typed text as well | Both text and photo submitted together |
| 6 | Submits full practice | AI marks photo + text against mark scheme |
| 7 | Results show | Evidence quoted from OCR-extracted text; reading_issues shown if unclear |

**Error — photo too large:** "Try a smaller photo" message  
**Error — OCR unreadable:** "Couldn't read part of your working: [area]. Ask your teacher to check it."

---

## JOURNEY-04: Student uses AI Tutor for revision planning

**Role:** Student  
**Preconditions:** Authenticated; some practice history  
**Entry point:** Sidebar AI Tutor (P2)  
**Features:** TH-16

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens AI Tutor | Chat interface; suggested prompts |
| 2 | Types: "Help me plan revision for my Maths test on Friday" | Tutor accesses student's performance data |
| 3 | Tutor responds with personalised revision plan | References actual chapters, stars, weak areas |
| 4 | Student asks: "Which chapters should I focus on?" | Tutor identifies bottom 3 chapters by name |
| 5 | Student asks: "Create a practice on those chapters" | Tutor generates "Suggested practice" card |
| 6 | Student presses "Create practice" | Practice Setup pre-filled with tutor's suggestions |
| 7 | Student reviews and presses "Generate by AI" | Practice generated and started |

**Hint mode (during active practice):**
- Student taps "Ask AI for a hint" on a question
- Tutor provides a non-spoiling hint
- Tutor declines to give the full answer before submission

---

## JOURNEY-05: Teacher creates and distributes an assignment

**Role:** Teacher  
**Preconditions:** Authenticated; at least one student invited  
**Entry point:** Teacher dashboard → "New Assignment"  
**Features:** TH-29, ILAP-07

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Assignments → New Assignment | Method selection: AI Generate / Upload / Manual |
| 2 | Chooses "Generate with AI" | Subject and chapter selection interface |
| 3 | Selects subject, chapters, difficulty, question types, count | Configuration confirmed |
| 4 | AI generates assignment | Questions displayed for review |
| 5 | Reviews questions; edits one | Edit interface on selected question |
| 6 | Presses "Assign" | Student/class selection interface |
| 7 | Selects Class 11A | Recipient list confirmed |
| 8 | Sets due date (next Friday), time limit (45 min) | Deadline configured |
| 9 | Publishes assignment | Students in Class 11A see assignment on dashboard and Assignments tab |
| 10 | (Later) Returns to assignment detail | Sees submission progress, avg score, per-student status |
| 11 | Reviews class analytics | Per-question and per-chapter breakdown; generates AI insights |
| 12 | Adjusts a mark for one student | Override saved; analytics updated |

**Data created:** Assignment, AssignmentDistribution × (class size), Question × (question count)

---

## JOURNEY-06: Teacher marks a paper-based test (batch OCR)

**Role:** Teacher  
**Preconditions:** Authenticated; paper assignment distributed; students have completed  
**Entry point:** Teacher dashboard → Mark Papers tool (P2)  
**Features:** TH-30

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Mark Papers tool | Upload interface |
| 2 | Optionally uploads question paper | Parsed and stored |
| 3 | Optionally uploads mark scheme | Stored for AI use |
| 4 | Photographs each student's paper | Photo(s) per student |
| 5 | Uploads each set against student name (up to 40 students) | OCR processing starts |
| 6 | Reviews OCR extraction per student | Corrects any misread answers |
| 7 | Confirms and triggers AI marking | AI marks each question per student |
| 8 | Results displayed per student | Class overview shown |
| 9 | Adjusts individual marks where needed | Overrides reflected |
| 10 | Exports class results | CSV download |
| 11 | Prints marked papers with feedback | Physical output per student |

---

## JOURNEY-07: Teacher generates an answer key

**Role:** Teacher  
**Preconditions:** Authenticated; has an assignment or uploaded paper  
**Entry point:** Teacher dashboard → Answer Key tool (P2)  
**Features:** TH-32

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Answer Key tool | Assignment selector or upload |
| 2 | Selects existing assignment | Assignment loaded |
| 3 | Selects output format: "Full solutions" | Format configured |
| 4 | Presses "Generate" | Primary AI solves each question |
| 5 | Second AI verifies answers | Discrepancies flagged |
| 6 | Third AI resolves disagreements | Final answers confirmed |
| 7 | Answer key displayed | Full marking guide with working |
| 8 | Teacher downloads PDF | Download complete |

---

## JOURNEY-08: Teacher reviews class assignment performance

**Role:** Teacher  
**Preconditions:** Assignment published; students have submitted  
**Entry point:** Assignments → assignment detail  
**Features:** TH-35

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens specific assignment | Detail view: avg score, submission count |
| 2 | Reviews Overview tab | Submission progress bar; participant list |
| 3 | Opens Students tab | Each student's score, grade, status |
| 4 | Opens Questions tab | Per-question class averages |
| 5 | Opens Chapters tab | Per-chapter class performance |
| 6 | Presses "Generate AI Insights" | AI produces written summary |
| 7 | Clicks a student's row | Full marked submission for that student (PAGE-28) |
| 8 | Adjusts a mark | Override confirmed; analytics updated |

---

## JOURNEY-09: Student studies using notes, summaries, and flashcards

**Role:** Student  
**Preconditions:** Authenticated; subjects set  
**Entry point:** Sidebar Study (P1 for content availability)  
**Features:** TH-13, TH-14, TH-15

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Study tab | Subject/chapter browser |
| 2 | Selects subject → chapter | Chapter view with Notes/Summaries/Flash Cards |
| 3 | Reads Notes | Thorough content with worked examples |
| 4 | Asks AI via "Ask AI" button | AI Tutor opens with chapter context |
| 5 | Opens Summaries tab | Key revision points condensed |
| 6 | Opens Flash Cards tab | Card set for the chapter |
| 7 | Presses "Start session" | Card front shown |
| 8 | Flips card; marks "Know" | Spaced repetition updated |
| 9 | Completes session | Summary: X known, next review timing shown |
| 10 | Presses "Practice now" | Practice Setup pre-filled with this chapter |

---

## JOURNEY-10: Admin reviews school-wide performance (P3)

**Role:** Admin / Owner  
**Preconditions:** School workspace created; assignments published  
**Entry point:** Sidebar → Manage school → Dashboard  
**Features:** TH-36 (P3)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Navigates to Manage school | Admin console opens |
| 2 | Opens Analytics Dashboard | School-wide metrics shown |
| 3 | Applies subject filter "Mathematics" | Dashboard updates to filtered view |
| 4 | Switches to By Teacher view | Each teacher as a row |
| 5 | Clicks a teacher's row | Full teacher-level report opens |
| 6 | Presses "Generate AI Insights" | AI produces summary for teacher's classes |
| 7 | Navigates back; switches to By Student view | Each student's aggregate metrics |
| 8 | Clicks a student's row | Student-level report (grades, stars, XP) |

---

## JOURNEY-11: Student monitors progress and identifies weaknesses

**Role:** Student  
**Preconditions:** Authenticated; has completed at least 3 practices  
**Entry point:** Sidebar Reports  
**Features:** TH-17, TH-18, TH-19, PT-16, PT-17

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Reports | Score trend chart; KPI cards |
| 2 | Sets filter "Last 30 days" | Chart and KPIs update |
| 3 | Taps a subject | Subject report: score trend, Exam Ready %, chapters |
| 4 | Reviews "Next Stars" | Chapters closest to a new star with "Practise" buttons |
| 5 | Presses "Practise" on weakest chapter | Practice Setup pre-filled for that chapter |
| 6 | Completes practice; earns a chapter star | Star shown on chapter in reports |
| 7 | Checks Exam Ready % | Percentage increased |

---

## JOURNEY-12: Student completes first-time onboarding

**Role:** Student (new user)  
**Preconditions:** None; new account  
**Entry point:** Sign-up page  
**Features:** ILAP-02, PT-21

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Presses sign up / Google sign-in | Account created; onboarding wizard starts |
| 2 | Selects role: "I'm a student" | Curriculum selection shown |
| 3 | Selects "A-Level" curriculum | Exam board selection shown |
| 4 | Selects exam board (e.g. AQA) | Subject selection for the board |
| 5 | Selects subjects (e.g. Mathematics) | Exam date input |
| 6 | Inputs exam dates | Confirmation shown: "Your plan is ready" |
| 7 | Sees personalised home screen | Streak tile, exam countdown, recommendations |

**Skip path:** Student presses "Skip for now" → minimal defaults applied; onboarding prompts shown on dashboard  
**School student path:** Admin-configured subjects; role and curriculum steps skipped

---

## JOURNEY-13: Student fixes mistakes after a practice

**Role:** Student  
**Preconditions:** Authenticated; has just completed a practice with ≥1 incorrect answer  
**Entry point:** Results screen (PAGE-04)  
**Features:** TH-49

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Sees results screen | Grade, score, XP, AI Insights card displayed |
| 2 | Sees "Fix 3 mistakes" button | — |
| 3 | Presses "Fix 3 mistakes" | Session opens with only incorrect questions (PAGE-05) |
| 4 | Re-answers each question | Each re-answer AI-graded immediately |
| 5 | First question corrected | "+5 XP" shown; running total updated |
| 6 | Second question still wrong | "Still not quite right — here's the solution" shown |
| 7 | Third question corrected | "+5 XP" shown |
| 8 | Session ends | Summary: 2 corrected, 1 still wrong; total XP from session |

**Streak update:** Fixing at least 1 mistake satisfies daily streak requirement  
**Chapter stars:** NOT updated by fix-mistakes re-attempts  
**XP:** +5 per corrected mistake; daily cap still applies

---

## JOURNEY-14: Anonymous student marks a built-in question (PaperTrail demo mode)

**Role:** Anonymous visitor (no account)  
**Preconditions:** None; demo mode active (no API keys set)  
**Entry point:** Home page → "Try a question"  
**Features:** PT-01, PT-05, PT-08, PT-09, PT-10, PT-11, PT-14, PT-18, PT-19

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens ILAP without signing in | Home page shown with demo banner |
| 2 | Clicks "Try a question" | Navigates to first built-in question |
| 3 | Types answer (working step by step) | Textarea; 6,000 char limit shown |
| 4 | Presses "Mark my answer" | Demo marking starts (keyword engine) |
| 5 | Results shown | Score in circled style; evidence per mark point; "Demo mode" label |
| 6 | Sees progress saved message | "Saved in this browser only" |
| 7 | Navigates to progress page | Line chart + topic breakdown |

**Key distinction:** Photo upload disabled in demo mode; custom question disabled in demo mode  
**Data created:** localStorage attempt record (no Supabase)

---

## JOURNEY-15: Authenticated student marks a custom question (paste-your-own)

**Role:** Authenticated student  
**Preconditions:** Signed in; API key set (AI mode)  
**Entry point:** Home page → "Mark your own question"  
**Features:** PT-02, PT-03, PT-06, PT-08, PT-09, PT-10

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Presses "Mark your own question" | Custom question form shown (PAGE-03) |
| 2 | Pastes question text | Character count shown |
| 3 | Pastes mark scheme (M/A/B points) | — |
| 4 | Types or photographs working | Answer textarea + photo upload available |
| 5 | Presses "Mark my answer" | AI marks against pasted scheme |
| 6 | AI parses mark scheme into M/A/B points | schemeFromAi() called |
| 7 | Rules engine applied | A-mark dependencies enforced |
| 8 | Results shown | Evidence per point; confidence indicator; challenge available |

---

## JOURNEY-16: Student challenges a mark point

**Role:** Student  
**Preconditions:** Authenticated; has a completed submission with an attemptId  
**Entry point:** Results screen → "I think this mark is wrong"  
**Features:** PT-15, PT-24

| Step | User action | System response |
|------|-------------|----------------|
| 1 | On results screen, sees M1 not awarded | Evidence shown: "Nothing found" |
| 2 | Presses "I think this mark is wrong" under M1 | Challenge form shown (MODAL-04) |
| 3 | Types reason: "I did show the method in line 3" | — |
| 4 | Submits challenge | Flag stored in database; "Challenge saved for review" |
| 5 | (Later) Teacher reviews flag | Teacher sees flag in assignment detail |
| 6 | Teacher overrides mark | M1 awarded; analytics updated |
| 7 | Student sees resolution | "Your challenge was reviewed. Mark updated." |

**Without teacher:** Challenge stored; flagged for future review; student sees "pending" status

---

## JOURNEY-17: Teacher invites a student

**Role:** Teacher  
**Preconditions:** Authenticated teacher account  
**Entry point:** Students → "Invite student"  
**Features:** ILAP-07, ILAP-12

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Students list | List of existing students |
| 2 | Presses "Invite student" | Invite form: email input |
| 3 | Enters student email | Invitation email sent |
| 4 | (Optionally) selects class | Student pre-assigned to class on acceptance |
| 5 | Student receives email, presses "Accept invitation" | Student authenticated; teacher added to their profile |
| 6 | Student completes onboarding (if new) | Subjects and exam dates set |
| 7 | Teacher sees student in Students list | Active status |

**Link invitation:** Teacher copies invitation link and shares directly (e.g. via school email)

---

## JOURNEY-18: Student earns a chapter star and advances Exam Ready %

**Role:** Student  
**Preconditions:** Authenticated; has studied Chapter X  
**Entry point:** Practice Setup → Chapter X → complete practice  
**Features:** TH-19, TH-18, PT-16

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Student creates practice on Chapter X (Standard) | Questions generated |
| 2 | Completes practice with good grade | MarkResult created; score above star 1 threshold |
| 3 | Results shown | Star 1 (Practised) animation shown |
| 4 | Student returns to Reports | Chapter X shows 1 star; Exam Ready % increased |
| 5 | Several days later: creates another practice on Chapter X (Hard) | Questions generated |
| 6 | Gets good grade again | MarkResult created |
| 7 | Star 2 (Strong) earned | Animation shown |
| 8 | (After 3+ day gap) Creates practice on Chapter X again | Good grade |
| 9 | Star 3 (Mastered) earned — time gap satisfied | Animation; Exam Ready % increased again |

---

## JOURNEY-19: Student uses Fix Mistakes to maintain daily streak

**Role:** Student  
**Preconditions:** Authenticated; daily goal set; end of day with streak at risk  
**Entry point:** Any practice → results → Fix Mistakes  
**Features:** TH-20, TH-49

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Student hasn't reached daily XP goal (too busy) | Streak at risk |
| 2 | Opens a previous practice result | "Fix X mistakes" button visible |
| 3 | Presses "Fix 1 mistake" | Re-answer session opens (1 question) |
| 4 | Corrects the question | +5 XP earned |
| 5 | Session ends | Streak updated: "Streak maintained! Fixing a mistake counts as a study day." |

**Result:** Streak preserved even with minimal time invested (single mistake fix)

---

## JOURNEY-20: Teacher marks a practice as reviewed and closes flags

**Role:** Teacher  
**Preconditions:** One or more student flags pending review  
**Entry point:** Assignment detail → Students tab → flagged student  
**Features:** PT-15, PT-24, TH-12

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens assignment detail | Flags icon shows pending count |
| 2 | Opens Students tab | Student with flag highlighted |
| 3 | Opens student submission | Flagged mark point highlighted |
| 4 | Reviews flag note | Student's reason displayed |
| 5 | Agrees: M1 should be awarded | Presses override button; enters new mark |
| 6 | Override saved | Mark updated; analytics refreshed; flag resolved |
| 7 | Student notified | "Your challenge was reviewed. Mark updated." |
