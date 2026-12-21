# Thinka — User Journeys

End-to-end workflow documentation for major product flows.

**Evidence key:**
- DOCUMENTED = from official Thinka documentation
- INFERRED = derived from documented context

---

## Journey 1: Student creates and completes a self-directed practice

**Role:** Student  
**Starting page:** Practice Home (dashboard)  
**Evidence:** DOCUMENTED (student guide sections 3–5)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Presses "+ Create practice" | Opens subject selection screen |
| 2 | Selects subject from recent or catalog | Moves to chapter selection |
| 3 | Selects one or more chapters (or uploads notes) | Confirms scope; moves to difficulty selection |
| 4 | Selects difficulty (Easy–Master) | Moves to configuration |
| 5 | Sets time limit and question mix (optional) | Confirms settings |
| 6 | Presses "Generate by AI" | AI generates unique question set; loading state shown |
| 7 | (Within seconds) Practice screen loads | First question displayed with progress rail |
| 8 | Answers questions (MC taps, typed, or photo/canvas) | Progress rail updates as questions answered |
| 9 | Navigates between questions using Prev/Next or rail | Questions saved in-session |
| 10 | Presses "Submit" | Confirmation dialogue: "X of Y questions answered" |
| 11 | Confirms submission | AI marks all questions instantly |
| 12 | Results screen shown | Grade, score, XP earned, AI Insights card |
| 13 | Reviews per-question detail | Sees answer, correct answer, step-by-step, AI comments |
| 14 | Checks Chapters tab | Sees performance grouped by topic |
| 15 | Chooses next action | "Fix mistakes" / "Try harder" / "New Practice" |

**XP awarded:** At submission. Streak progress updated.  
**Error states:** If AI fails to generate, error message shown; retry available. If submission fails, answer preserved.

---

## Journey 2: Student completes a teacher assignment

**Role:** Student  
**Starting page:** Practice Home or Assignments tab  
**Evidence:** DOCUMENTED (student guide section 2)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Sees teacher invitation card on home | Card shows teacher name and invitation prompt |
| 2 | Accepts invitation | Teacher added; teacher's assignments now visible |
| 3 | Opens Assignments tab | List of assignments with question counts, time limits, due dates; "Late" tag if overdue |
| 4 | Presses "Start now" on an assignment | Assignment summary sheet shown |
| 5 | Reviews summary (questions, time, subject) | — |
| 6 | Presses "I'm ready!" | Practice interface loads; same as self-made practice |
| 7 | Completes questions (same as Journey 1, steps 7–11) | — |
| 8 | Submits | AI marks immediately |
| 9 | Results displayed | Grade, score, AI insights; teacher sees result in class dashboard |

**Alternative state:** Timer visible if time limit set. Auto-submits on timeout. [INFERRED — time limit is documented; automatic submission on expiry is not explicitly confirmed in the student guide]  
**Late submission:** Allowed but tagged "Late" in teacher's view.

---

## Journey 3: Student submits a handwritten answer (photo)

**Role:** Student  
**Starting page:** Active practice session, on a written-answer question  
**Evidence:** DOCUMENTED (student guide section 4)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | On written-answer question, taps upload/camera button | File picker or camera opens |
| 2 | Photographs handwritten working | Photo selected/captured |
| 3 | Uploads photo | OCR processes image |
| 4 | (Within seconds) Extracted text shown in answer field | Student sees their handwriting converted to text |
| 5 | Reviews extraction; edits any OCR errors | Text field is editable |
| 6 | Confirms and continues to next question | Answer saved for submission |
| 7 | Submits full practice | AI marks extracted text against model answer |

**Alternative (canvas):**
1. Student opens handwriting canvas.
2. Writes with finger/stylus.
3. Taps "✓ tick."
4. OCR converts handwriting to text.
5. Same review-edit-confirm flow.

**Error state:** If OCR produces unreadable output, student is informed and can retype answer manually.

---

## Journey 4: Student uses AI Tutor for revision planning

**Role:** Student  
**Starting page:** Any page (AI Tutor accessible via sidebar/bottom tab/inline)  
**Evidence:** DOCUMENTED (student guide — AI Tutor section)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens AI Tutor | Chat interface with input field; previous chats in history |
| 2 | Types: "Help me plan revision for my Maths test on Friday" | Tutor accesses student's performance data |
| 3 | Tutor responds with personalised revision plan | References actual chapters, stars, weak areas from Reports |
| 4 | Student asks: "Which chapters should I focus on?" | Tutor identifies worst-performing chapters by name |
| 5 | Student asks: "Create a practice on those chapters" | Tutor generates "Suggested practice" card (subject, chapters, difficulty, count) |
| 6 | Student presses "Create practice" | Standard create-practice screen pre-filled with tutor's suggestions |
| 7 | Student reviews pre-fill and presses "Generate by AI" | Practice generated and started |

**Evidence for inline access:** During a practice, student can tap "Ask AI for a hint" for a non-spoiling hint without navigating away.

---

## Journey 5: Teacher creates and distributes an assignment

**Role:** Teacher  
**Starting page:** Teacher dashboard  
**Evidence:** DOCUMENTED (teacher guide)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Assignments | List of existing assignments |
| 2 | Presses New Assignment | Creation method selection: AI Generate / Upload / Manual |
| 3 | Chooses "Generate with AI" | Subject and chapter selection interface |
| 4 | Selects subject, chapters, difficulty, question types | Configuration confirmed |
| 5 | AI generates assignment | Preview of questions shown |
| 6 | Reviews questions; edits any as needed | Edit interface on each question |
| 7 | Presses "Assign" | Student/class selection interface |
| 8 | Selects target students or class | Recipient list confirmed |
| 9 | Sets due date and optional time limit | Deadline configured |
| 10 | Publishes assignment | Students see assignment on their home page and Assignments tab |
| 11 | (Later) Returns to assignment detail | Sees submission progress, avg score, per-student status |
| 12 | Reviews class analytics | Per-question and per-chapter breakdown; generates AI insights |
| 13 | Adjusts any marks if needed | Override saved; reflected in analytics |

---

## Journey 6: Teacher marks a paper-based test (batch OCR)

**Role:** Teacher  
**Starting page:** Mark Papers tool  
**Evidence:** DOCUMENTED (teacher guide section 11)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Mark Papers tool | Upload interface for question paper and mark scheme |
| 2 | Optionally uploads question paper | Parsed and stored for reference |
| 3 | Optionally uploads mark scheme | Stored for AI use |
| 4 | Photographs each student's completed paper | Photo(s) per student |
| 5 | Uploads each set of photos against student name | OCR reads student's handwriting |
| 6 | Repeats for up to 40 students | Batch processing |
| 7 | Reviews OCR extraction per student | Can correct misread answers |
| 8 | Confirms and triggers AI marking | AI marks each question per student |
| 9 | Per-student, per-question results displayed | Class overview shown |
| 10 | Adjusts individual marks where needed | Overrides reflected in results |
| 11 | Exports class results | Download (format UNKNOWN) |
| 12 | Prints marked papers with feedback | Physical output with AI annotations per student |

---

## Journey 7: Teacher generates an answer key

**Role:** Teacher  
**Starting page:** Answer Key tool  
**Evidence:** DOCUMENTED (teacher guide section 10)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Answer Key tool | Upload or select existing assignment |
| 2 | Selects assignment or uploads paper | Assignment loaded |
| 3 | Selects output format (answer only / short working / full solutions) | Format configured |
| 4 | Triggers generation | Primary AI solves each question |
| 5 | Second AI verifies answers | Discrepancies flagged |
| 6 | Third AI resolves any disagreements | Final answer confirmed |
| 7 | Answer key displayed for review | Full marking guide shown |
| 8 | Teacher downloads or prints | PDF/print output |

---

## Journey 8: Teacher examines class performance

**Role:** Teacher  
**Starting page:** Assignment detail (after students have submitted)  
**Evidence:** DOCUMENTED (teacher guide section 7)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens specific assignment | Assignment detail view |
| 2 | Sees summary: average score, completion count | Overview metrics displayed |
| 3 | Reviews Students tab | Each student's score, grade, submission status |
| 4 | Reviews Questions tab | Per-question class averages (e.g., "Q3: 48%") |
| 5 | Reviews Chapters tab | Per-chapter class performance |
| 6 | Presses "Generate AI insights" | AI produces written summary: strengths, struggles, next steps |
| 7 | Opens a specific student's submission | Full marked script for that student |
| 8 | Adjusts a mark if needed | Edit confirmed; analytics updated |

---

## Journey 9: Student studies using notes, summaries and flash cards

**Role:** Student  
**Starting page:** Study tab  
**Evidence:** DOCUMENTED (student guide section 6)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Study tab | Subject/chapter browser; recently accessed at top |
| 2 | Selects subject → chapter | Chapter view with Notes/Summaries/Flash Cards tabs |
| 3 | Reads Notes | Thorough content with worked examples and mnemonics |
| 4 | Presses "🌐 button" | Notes switch language |
| 5 | Asks AI a question via "Ask AI" button | AI Tutor opens with chapter context; answers citing note sections |
| 6 | Opens Summaries tab | Key revision points condensed |
| 7 | Opens Flash Cards tab | Card set for the chapter |
| 8 | Presses to start flash card session | Card front shown |
| 9 | Thinks of answer; taps "Tap to flip" | Card back revealed |
| 10 | Marks "Know" or "Don't know" | Spaced repetition scheduling updated |
| 11 | Completes session | Summary: review timing shown |
| 12 | Presses "Practice now" | Standard create-practice screen pre-filled with same chapters |

---

## Journey 10: Admin reviews school-wide performance

**Role:** Admin / Owner  
**Starting page:** Admin console → Dashboard  
**Evidence:** DOCUMENTED (admin guide)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Navigates to Manage school | Admin console opens |
| 2 | Opens Dashboard | School-wide metrics: assignments, completion rate, avg score, on-time rate |
| 3 | Applies filters: subject "Chemistry," term "Autumn Term" | Dashboard updates to filtered view |
| 4 | Switches to By Teacher view | Each teacher as a row with their assignment metrics |
| 5 | Clicks a teacher's row | Full teacher-level report opens (same as teacher sees) |
| 6 | Presses "Generate AI insights" | AI produces written summary for that teacher's classes |
| 7 | Navigates back; switches to By Student view | Each student's aggregate metrics |
| 8 | Clicks a student's row | Student-level report (grades over time, chapter stars, XP) |

---

## Journey 11: Student monitors progress and identifies weaknesses

**Role:** Student  
**Starting page:** Reports tab  
**Evidence:** DOCUMENTED (student guide section 7, 11)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Opens Reports | Average score over time (chart), KPI cards |
| 2 | Sets filter to "Last 30 days" | Chart and KPIs update |
| 3 | Taps a subject | Subject report: score trend, Exam Ready %, Next Stars, best/worst chapters |
| 4 | Reviews "Next Stars" section | Chapters closest to earning a new star shown with "Practise" buttons |
| 5 | Presses "Practise" on a weak chapter | Create-practice screen pre-filled for that chapter |
| 6 | Completes practice, earns a chapter star | Star shown on chapter in Reports |
| 7 | Checks Exam Ready % | Percentage increased |

---

## Journey 12: Student completes first-time onboarding

**Role:** Student (new user)  
**Starting page:** app.thinka.ai sign-up page  
**Evidence:** DOCUMENTED (student guide — first-time setup section, Phase 1.2)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Navigates to app.thinka.ai; presses sign up | Sign-up form shown (method UNKNOWN — email/password, OAuth, or other) |
| 2 | Completes account creation | Onboarding questions presented: "a few short questions" |
| 3 | Selects role: "I'm a student" | Curriculum selection screen shown |
| 4 | Selects curriculum (e.g., IGCSE, A-Levels, HKDSE, IB) | Subject selection screen for the chosen curriculum shown |
| 5 | Selects subjects | Exam date input screen shown |
| 6 | Inputs exam dates (official timetable auto-populated; manually editable) | Confirmation screen |
| 7 | Sees "Your plan is ready" confirmation | Home screen loads with personalised dashboard |
| 8 | Home screen shows: streak tile, exam countdown, league placement, today's missions, recommended practices | Student can begin practising immediately |

**Post-onboarding edits:**  
Subjects can be changed via Profile → My subjects (DOCUMENTED).  
Exam dates managed via Exam Calendar (TH-40) (DOCUMENTED).

**School student path (different):**  
School students sign in at the school-branded domain `<school>.app.thinka.ai` using credentials configured by admin. Role and curriculum selection steps are skipped; subjects are assigned by admin or teacher (DOCUMENTED).

**Unknowns:**  
- Whether onboarding can be skipped entirely.  
- Whether the full onboarding flow can be re-triggered after completion.  
- Whether exam board selection (e.g., AQA vs. Edexcel vs. OCR within A-Level) is a discrete step not mentioned in documentation.  
- Sign-up method (email/password, OAuth, other).  
- Error state for invalid exam date entries.

---

## Journey 13: Student fixes mistakes after a practice

**Role:** Student  
**Starting page:** Results screen (after completing any practice or assignment)  
**Evidence:** DOCUMENTED (student guide — results and gamification sections, Phase 1.2)

| Step | User action | System response |
|------|-------------|----------------|
| 1 | Completes a practice and reviews the results screen | Grade, score, XP, AI Insights card displayed |
| 2 | Sees "Fix N mistakes" button (N = number of incorrect answers) | — |
| 3 | Presses "Fix N mistakes" | System presents only the incorrectly answered questions in a re-answering session |
| 4 | Re-answers each question (using same input methods as original practice) | Each re-answered question graded [INFERRED: AI-graded; not explicitly confirmed] |
| 5 | Earns +5 XP for each corrected mistake | XP added immediately to daily total |
| 6 | Daily streak requirement satisfied | Streak counter updated if daily goal was not yet met; counts as a full study day |

**XP earned:** +5 XP per corrected mistake (confirmed).  
**Streak trigger:** Fixing at least one mistake counts as a full study day toward the streak (confirmed verbatim).  
**Chapter stars:** NOT affected — only first attempt counts toward star calculation (confirmed verbatim).  
**Second failure:** Behaviour when a "fix mistakes" question is answered incorrectly again is UNKNOWN.

**Related features:**  
- TH-11 (Question Regeneration): Different — generates new AI questions on the same chapters. Fix Mistakes re-presents the exact original questions.  
- TH-21 (XP System): +5 XP per corrected mistake confirmed in XP breakdown.  
- TH-20 (Daily Streak): Streak trigger confirmed ("fix a mistake" = study day).
