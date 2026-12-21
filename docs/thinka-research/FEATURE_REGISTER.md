# Thinka — Feature Register

Comprehensive feature-by-feature investigation. Each entry carries a stable ID, evidence classification, and proposed acceptance criteria.

---

## TH-01: AI-Generated Practice Questions

**Name:** AI-Generated Practice Questions  
**User role:** Student  
**Description:** Student selects subject, chapters, difficulty level, time limit and question mix (MC, short, long). The platform generates a fresh set of questions instantly.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  
**Key observations:**
- Subject from curriculum catalog (HKDSE, IGCSE, IB, A-Levels and more)
- Chapter selection or upload personal notes/e-books for custom scope
- Difficulty: Easy, Standard, Hard, Expert, Master (5 levels)
- Time limit: 15–120 minutes or untimed
- Question mix: multiple-choice, short answer, long answer (or any combination)
- Generated in seconds
- Free tier: limited daily questions; Premium: unlimited

**Acceptance criteria:**
1. Student can select a subject and one or more chapters.
2. Student can select a difficulty level from at least 3 options.
3. Student can optionally set a time limit.
4. System generates questions within 10 seconds.
5. Generated questions are unique per session (not repeated from memory).

---

## TH-02: Multiple Choice Questions

**Name:** Multiple-Choice Question Answering  
**User role:** Student  
**Description:** Student taps one option to answer; progress rail marks question as answered. Can jump between questions.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. MC options rendered as selectable buttons.
2. Progress rail shows answered/unanswered status.
3. Student can navigate back and change answer.

---

## TH-03: Written Answer Input (Typed)

**Name:** Typed Written Answer  
**User role:** Student  
**Description:** Rich-text editor with math formula tool for typing answers.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Text editor supports basic formatting.
2. Math formula tool available inline.
3. Answer submitted with question for AI grading.

---

## TH-04: Written Answer Input (Photo Upload)

**Name:** Photo Upload for Handwritten Answers  
**User role:** Student  
**Description:** Student photographs their handwritten work and uploads it. The system auto-reads the answer.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Student can upload a photograph of handwritten work.
2. System OCR-processes the photo and populates the answer field.
3. Student can review and confirm the auto-read text before submitting.

---

## TH-05: Handwriting Canvas

**Name:** In-App Handwriting Canvas  
**User role:** Student  
**Description:** Student writes directly on a digital canvas using pen/finger. Includes eraser and undo/redo. A "tick" button triggers OCR converting handwriting (including equations) to editable text.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Canvas accepts finger or stylus input.
2. Eraser and undo/redo tools available.
3. OCR converts handwriting including mathematical notation.
4. Resulting text is editable before submission.

---

## TH-06: Paper-Based Practice (Print → Photo → OCR)

**Name:** Paper-Based Practice Workflow  
**User role:** Student  
**Description:** Student prints questions without answers, completes them on paper, photographs each page, uploads, and the system reads all answers automatically.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Print button exports questions without answers.
2. Student can upload photos page by page.
3. "Read my answers" action OCR-reads all pages.
4. Extracted answers populate the answer fields ready for submission.

---

## TH-07: Instant AI Marking

**Name:** Instant AI Marking  
**User role:** Student  
**Description:** On submission, the AI grades every question immediately — both multiple-choice and written answers — against official marking rubrics.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/, teacher guide  
**Key observations:**
- Multiple-choice marked instantly on selection/submission
- Written answers graded against model solutions and official rubrics
- Result includes grade, score, XP earned, AI insights

**Acceptance criteria:**
1. Submission triggers immediate marking.
2. Each question receives a mark or grade.
3. Results displayed on a results screen within 5 seconds of submission (or with appropriate loading state).

---

## TH-08: Question-by-Question Feedback

**Name:** Per-Question AI Feedback  
**User role:** Student  
**Description:** Each question in the results view shows: the student's answer, the correct answer, a step-by-step solution, and AI comments on the student's working.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Each question result shows student's submitted answer.
2. Each question result shows the correct answer/solution.
3. Each question result includes AI-written comments explaining what was right or wrong.
4. Step-by-step solution is shown for written-answer questions.

---

## TH-09: AI Insights Card

**Name:** AI Insights Summary Card  
**User role:** Student  
**Description:** Each finished practice/assignment generates a results card with an "AI Insights" section analysing strengths, weaknesses, and next steps.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Results screen includes an AI-generated narrative summary.
2. Summary identifies at least one strength and one weakness.
3. Summary suggests a concrete next action.

---

## TH-10: Performance by Chapter

**Name:** Chapter Performance Breakdown  
**User role:** Student  
**Description:** Results include a "Chapters" tab grouping scores by topic/chapter, allowing students to see which chapters they struggled in.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Results screen has a chapter/topic grouping view.
2. Each chapter shows a score or percentage.

---

## TH-11: Question Regeneration

**Name:** Question Swap / Repeat  
**User role:** Student  
**Description:** During practice, "Change Question" regenerates the current question from the same chapter. After results, "Repeat Question" generates a new practice with similar questions.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. During active practice, a question can be regenerated from the same chapter.
2. Post-results, student can generate a fresh practice on the same chapter.

---

## TH-12: Question Reporting

**Name:** Report Faulty Question  
**User role:** Student  
**Description:** A flag/report icon on each question lets students report faulty questions. Triggers AI review for corrections or re-marking.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Each question has a flag/report action.
2. Flagged questions are reviewed and either corrected or re-marked.

---

## TH-13: Study Notes

**Name:** Chapter Study Notes  
**User role:** Student  
**Description:** Each chapter has teacher-quality notes with concepts, worked examples and mnemonics. Full math rendering. Language-switchable.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Each chapter has a Notes tab.
2. Notes include explanations, worked examples, and mnemonics.
3. Math notation is rendered correctly.
4. Notes can be viewed in at least two languages.

---

## TH-14: Chapter Summaries

**Name:** Chapter Summaries for Revision  
**User role:** Student  
**Description:** A Summaries tab condenses each chapter into key revision points. Ideal for pre-exam review.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Each chapter has a Summaries tab.
2. Summary is condensed (shorter than full notes).
3. Key points are clearly separated.

---

## TH-15: Flash Cards with Spaced Repetition

**Name:** Flash Cards (Spaced Repetition)  
**User role:** Student  
**Description:** Flash cards per chapter. Student reviews card front, thinks, flips to back, marks "Know / Don't know." Session summary shows when to review again (spaced repetition). Mastery tracked per card.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Flash cards available per chapter.
2. Each card has a front and a back.
3. Student can self-assess with "Know / Don't know."
4. Review timing suggested based on spaced repetition.
5. Card mastery tracked across sessions.

---

## TH-16: AI Tutor (Conversational)

**Name:** AI Tutor  
**User role:** Student  
**Description:** Conversational AI that answers questions about performance, provides hints during active practice (non-spoiling), explains questions, helps plan revision, and generates practice on demand. Responds in user's written language.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  
**Key observations:**
- Accessible from sidebar, bottom tab, result pages, notes, flash cards
- Uses real student performance data in responses
- Links mentioned practices, questions and chapters
- Declines non-academic topics
- Redirects self-harm statements to resources
- Daily message limit
- AI can generate a practice ("Suggested practice" card)
- Chat history stored under "Chats"

**Acceptance criteria:**
1. Student can type any academic question and receive a contextual response.
2. During active practice, can ask for a hint without receiving the answer.
3. Tutor can generate a practice based on student's verbal request.
4. Tutor references actual performance data (grades, chapters, practices).
5. Non-academic topics are declined.

---

## TH-17: Progress Reports

**Name:** Student Progress Reports  
**User role:** Student  
**Description:** Dedicated Reports section with: average score over time (chart), KPI cards (practices attempted, time-per-question, questions attempted, ranking), subject-level drill-down, chapter star ratings.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Reports show average score trend over time as a chart.
2. KPI cards show key metrics at a glance.
3. Can filter by time range (7 days, 30 days, all time, custom).
4. Can drill down to a specific subject.
5. Each subject shows score trend, Exam Ready %, best/worst chapters.

---

## TH-18: Exam Ready Percentage

**Name:** Exam Ready Percentage  
**User role:** Student  
**Description:** Calculated as stars earned ÷ total syllabus stars. Never decreases. Shows readiness across the full syllabus.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Exam Ready % displayed as a ring/percentage in Reports.
2. Percentage increases as more chapters are mastered.
3. Percentage never decreases.

---

## TH-19: Chapter Stars (Mastery Tracking)

**Name:** Chapter Star System  
**User role:** Student  
**Description:** Each chapter has 3 stars: (1) Practised — sufficient answers at good grade; (2) Strong — more answers including hard questions; (3) Mastered — good grade again after several days. Only the first attempt at each chapter counts.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Each chapter displays 0–3 stars.
2. Stars are earned progressively through practice.
3. "Mastered" requires a time gap (spaced practice).
4. Stars feed into the Exam Ready % calculation.

---

## TH-20: Daily Streak

**Name:** Daily Streak System  
**User role:** Student  
**Description:** Students earn XP daily to maintain a streak. Day counts when ≥50% of a practice is completed OR a mistake is fixed. Three goal tiers: Casual (30 XP), Regular (60 XP), Serious (100 XP). Shields protect against losing a streak (1 per 7-day streak, max 2 free / 3 premium). Recovery possible once per 30 days.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Daily streak counter shown on home screen.
2. Student can set a daily XP goal.
3. Streak is maintained when daily goal is met.
4. Shields can protect a missed day.
5. Recovery mechanic available.

---

## TH-21: XP System

**Name:** XP (Experience Points) System  
**User role:** Student  
**Description:** XP earned for answers, practices, correct answers at difficulty, beat average, top grade, completing assignments on time. Daily cap of 300 XP.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  
**XP breakdown:**
- Each answer: 2 XP (+3 for written)
- Right first time: +1 to +5 based on difficulty
- Practice completion: +10 (+20 for on-time assignment)
- Top grade: +20; next grade down: +10
- Beat recent average: +15
- First great grade at harder level: +20
- Daily cap: 300 XP

**Acceptance criteria:**
1. XP awarded immediately on each answered question.
2. XP visible on result screen and home dashboard.
3. Daily cap enforced at 300 XP.

---

## TH-22: Badges

**Name:** Badge Collection  
**User role:** Student  
**Description:** Badges awarded for milestones (streaks, practices completed, XP milestones, assignments, fixed mistakes). Most badges have multiple levels (3-day, 7-day, 30-day etc). Visible in profile.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Badges awarded for documented milestones.
2. Badge collection visible in profile.
3. Badge levels (tiers) supported.
4. New badges announced on result screen.

---

## TH-23: Weekly League

**Name:** Weekly Competitive League  
**User role:** Student  
**Description:** Groups of up to 20 students compete by XP earned in a week. Five tiers: Rookie, Contender, Pro, Elite, Champion. Top 5 promoted, bottom 4 relegated (unless daily goal met 3+ days). Resets Monday.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Student placed in a group of up to 20.
2. Weekly XP ranking displayed.
3. Five league tiers exist.
4. Promotion/demotion occurs Monday.
5. Privacy option to hide from league.

---

## TH-24: Daily Missions

**Name:** Daily Missions  
**User role:** Student  
**Description:** Three daily tasks (e.g. "Finish a practice", "Fix 3 mistakes") worth 10–15 XP each. Completing all three awards +20 XP bonus.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Three missions refreshed daily.
2. Each mission has a clear task description.
3. Completing all three gives a bonus.

---

## TH-25: Monthly and Seasonal Challenges

**Name:** Monthly Challenges and Seasonal Challenges  
**User role:** Student  
**Description:** Monthly challenge: complete missions on 10/20/30 days (3 levels, earns month-specific badge). Seasonal challenge: 3/6/10 study days during holiday period (earns seasonal-exclusive badge). Resets on the 1st.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Monthly challenge tracks mission completions across the month.
2. Seasonal challenge active during designated holiday periods.
3. Exclusive badges awarded per level.

---

## TH-26: Study Buddy System

**Name:** Study Buddies  
**User role:** Student  
**Description:** Invite a friend via link or 6-letter code. "Buddy week" = both study 2+ days in the same week. See effort (never scores). Send nudge messages.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Student can invite a friend via shareable link or code.
2. Weekly effort visibility (not scores).
3. Nudge message can be sent.

---

## TH-27: Class Board (Gamification)

**Name:** Class Board  
**User role:** Student, Teacher  
**Description:** Optional teacher-enabled feature showing class XP effort (never scores) and class goal. Resets Monday. Students can hide themselves from classmates.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/, teacher guide  

**Acceptance criteria:**
1. Teacher can enable/disable class board.
2. Board shows XP effort (not scores).
3. Class goal displayed.
4. Privacy toggle available to students.

---

## TH-28: Parent Weekly Report

**Name:** Parent Weekly Email Report  
**User role:** Student, Parent  
**Description:** Student sets up a parent email in profile. Parent receives weekly Sunday email with study summary. Can send "cheers" message. Available in English or Traditional Chinese.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Student can register a parent email.
2. Parent receives opt-in confirmation.
3. Weekly email sent every Sunday.
4. Parent can send a reaction message.

---

## TH-29: Assignment System (Teacher Creates, Student Completes)

**Name:** Assignment System  
**User role:** Teacher, Student  
**Description:** Teacher creates assignment → distributes to students or class → students complete → AI grades → teacher reviews analytics.  
**Evidence:** DOCUMENTED  
**Source:** teacher guide, student guide  
**Key observations:**
- Three creation methods: AI generate, upload paper, write manually
- Assign digitally or print for paper-based workflow
- Students receive assignments on their home page and Assignments tab
- Due dates and time limits supported
- Late tag displayed for overdue work
- AI grades automatically on submission

**Acceptance criteria:**
1. Teacher can create an assignment by at least one method.
2. Assignment appears in student's assignments tab.
3. Due date shown; overdue items tagged.
4. AI marks automatically on submission.
5. Teacher can view class results.

---

## TH-30: Paper-Based Assignment Workflow (Teacher)

**Name:** Paper-Based Assignment Workflow (Teacher)  
**User role:** Teacher  
**Description:** Teacher prints assignment → students complete on paper → teacher photographs each student's paper → uploads per student name → system OCR-reads and marks.  
**Evidence:** DOCUMENTED  
**Source:** teacher guide  
**Key observations:**
- Supports up to 40 students per batch
- OCR reads handwritten responses
- Per-question mark adjustment available
- Class results export available
- Marked paper can be printed with feedback

**Acceptance criteria:**
1. Teacher can print any assignment as an exam paper.
2. Teacher can upload photographed student papers by name.
3. OCR processes handwritten answers.
4. Results shown per student with per-question marks.
5. Teacher can adjust individual marks.
6. Class results exportable.

---

## TH-31: Print Paper Editor

**Name:** Print Paper Editor  
**User role:** Teacher  
**Description:** Rich-text editor for customising the printed layout of assignments. Includes text formatting, margins, headers, footers, tables, equations, templates.  
**Evidence:** DOCUMENTED  
**Source:** teacher guide  
**Key observations:**
- Toolbar: undo/redo, text formatting (font, size, bold, italic, underline, colour), alignment, tables, equations, page breaks, divider lines, picture insertion
- Templates save page setup, header/footer, answer spaces (Lines/Box/Blank options)
- Print dialog has "Include Solution" toggle: off for student copy, on for marking copy
- PDF download available
- AI Assistant can apply formatting changes conversationally

**Acceptance criteria:**
1. Editor with rich-text formatting tools.
2. Template save/load functionality.
3. Answer space type selection (Lines/Box/Blank).
4. PDF export.
5. Toggle to include/exclude solutions.

---

## TH-32: Answer Key Generation

**Name:** Answer Key Generator  
**User role:** Teacher  
**Description:** Generate comprehensive marking guides with triple-verification: "a second AI checks each answer, and a third solve settles any answer the two don't agree on." Output options: answer-only, short working, or full solutions with marking steps.  
**Evidence:** DOCUMENTED  
**Source:** teacher guide  

**Acceptance criteria:**
1. Teacher can generate an answer key for any assignment.
2. At least two AI verification passes applied.
3. Output format selectable (answer only, short working, full solution).

---

## TH-33: Copy a Paper

**Name:** Copy a Paper Tool  
**User role:** Teacher  
**Description:** Upload an existing paper; generate a new one with same format, marks and topics but new questions. Similarity slider (5 steps from exact replica to new topics). Difficulty adjustment. Language selection.  
**Evidence:** DOCUMENTED  
**Source:** teacher guide  

**Acceptance criteria:**
1. Teacher can upload an existing paper (PDF or photo).
2. Similarity slider with at least 3 positions.
3. Difficulty adjustment option.
4. Generated paper has same mark allocation and topic structure.

---

## TH-34: Teacher AI Assistant

**Name:** AI Assistant (Teacher-facing)  
**User role:** Teacher  
**Description:** Conversational assistant answering questions about classes, students and assignments. Can draft assignments, summarise class performance, identify student needs, analyse results.  
**Evidence:** DOCUMENTED  
**Source:** teacher guide  
**Key observations:**
- Answers in plain words about own classes
- Assignment drafting suggestions
- Question bank integration
- Results analysis

**Acceptance criteria:**
1. Teacher can query class performance in natural language.
2. Assistant provides answers referencing actual class data.
3. Assistant can draft or suggest assignments.

---

## TH-35: Class and Student Reports (Teacher)

**Name:** Teacher Analytics — Class and Student Reports  
**User role:** Teacher  
**Description:** Assignment detail view shows: average score, submission progress, participant list, pending submissions, per-question stats. Tabs: Students / Questions / Chapters. AI-generated insights per report.  
**Evidence:** DOCUMENTED  
**Source:** teacher guide  
**Key observations:**
- Average grade/score, Progress Overview
- Per-student results and status
- Per-question performance: "Q1 82%, Q2 48%..."
- Per-chapter breakdown
- AI insights button on each report

**Acceptance criteria:**
1. Assignment detail shows average score and submission count.
2. Per-student, per-question and per-chapter tabs available.
3. AI insights generated on demand.

---

## TH-36: School Admin Dashboard

**Name:** School-Wide Analytics Dashboard  
**User role:** Admin, Owner  
**Description:** Aggregates all published assignments. Four views: By Assignment, By Teacher, By Class, By Student. Multi-select filter pills for subject/teacher/class/date. Metrics: assignments count, completion rate, average score, on-time rate.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/admin/  

**Acceptance criteria:**
1. Dashboard shows aggregate metrics for the school.
2. Four view lenses available (assignment/teacher/class/student).
3. Filters by subject, teacher, class, date.
4. Clicking a row opens the detailed report.

---

## TH-37: School User Management

**Name:** School User Management  
**User role:** Admin, Owner  
**Description:** Invite teachers/students individually or import from file. Bulk-manage assignments. Create teacher accounts without email confirmation. Admin access toggle. Class enrollment. Student numbering shorthand (e.g. "2A15").  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/admin/  

**Acceptance criteria:**
1. Admin can invite or import teachers and students.
2. Bulk actions available.
3. Admin access can be toggled per teacher.
4. Students can be enrolled in classes.
5. Class numbering shorthand supported in search.

---

## TH-38: School Profile Settings

**Name:** School Profile Settings  
**User role:** Admin, Owner  
**Description:** Configure school logo, name, school year (from/to), terms. Terms create date presets for filtering reports throughout the year.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/admin/  

**Acceptance criteria:**
1. Admin can upload school logo.
2. Admin can set school year dates.
3. Admin can create named terms.
4. Terms appear as filter options in reports.

---

## TH-39: Custom School Domain and PWA

**Name:** Custom School Domain and PWA Installation  
**User role:** Admin, Owner  
**Description:** School gets branded domain `<school>.app.thinka.ai`. Can be added to phone home screen as PWA. iOS: Share → Add to Home Screen. Android: menu → Add to home screen.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/more/  

**Acceptance criteria:**
1. School workspace accessible at a branded subdomain.
2. Domain shows school branding (name, logo).
3. PWA installable on iOS and Android.

---

## TH-40: Exam Calendar

**Name:** Exam Calendar with Official Timetable  
**User role:** Student  
**Description:** Student adds exam dates. Integrated official exam timetable available. Exam countdown displayed on home page.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Student can add upcoming exam dates.
2. Countdown to next exam on home screen.
3. Official timetable integration available for supported curricula.

---

## TH-41: Personal vs School Workspace Switching

**Name:** Workspace Switching  
**User role:** Any logged-in user  
**Description:** One login, multiple workspaces. Users switch via sidebar icon. Personal workspace data kept separate from school workspace data.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/more/  

**Acceptance criteria:**
1. Switcher shows personal account and all school memberships.
2. Switching preserves context (doesn't lose in-progress session).
3. Data is visibly separate between workspaces.

---

## TH-42: Privacy Controls

**Name:** Student Privacy Controls  
**User role:** Student  
**Description:** Profile → Privacy: toggle visibility in weekly leagues, show/hide name and photo (shows nickname if off), show/hide on class boards, control study buddy requests. Teachers always see study days, XP and streak.  
**Evidence:** DOCUMENTED  
**Source:** docs.thinka.ai/en-US/personal-student/  

**Acceptance criteria:**
1. Student can opt out of league visibility.
2. Student can hide name/photo (nickname fallback).
3. Class board visibility is controllable.
4. Teacher visibility of core stats (days, XP, streak) cannot be disabled.

---

## TH-43: Mobile App (iOS and Android)

**Name:** Native Mobile App  
**User role:** Any  
**Description:** Full-featured iOS and Android app. Five bottom tabs (Practice, Study, AI Tutor, Reports, Profile). One question per screen in practice. Handwriting by finger. Full teacher functionality on mobile.  
**Evidence:** DOCUMENTED  
**Source:** App Store listing, student guide, teacher guide  

**Acceptance criteria:**
1. App available on both iOS and Android.
2. All core student features available on mobile.
3. Teacher assignment and analytics features available on mobile.
4. Bottom tab navigation for students.

---

## TH-44: Bookmarks

**Name:** Bookmarks  
**User role:** Student, Teacher  
**Description:** Questions, notes, flash cards can be bookmarked for later reference. Accessible via dedicated sidebar item and top icon on mobile.  
**Evidence:** DOCUMENTED  
**Source:** student guide (sidebar navigation), App Store listing  

**Acceptance criteria:**
1. Any question or study item can be bookmarked.
2. Bookmarks accessible from navigation.

---

## TH-45: Question Paper Upload (Teacher)

**Name:** Upload Existing Paper  
**User role:** Teacher  
**Description:** Teacher uploads an existing paper (PDF, Word, or photos) to convert it into an interactive, auto-marked digital assignment.  
**Evidence:** DOCUMENTED  
**Source:** teacher guide  
**Supported formats:** PDF, JPG, PNG, HEIC (up to 10 MB, A4 only)  

**Acceptance criteria:**
1. Teacher can upload PDF, Word doc, or photo of a paper.
2. System parses questions from the uploaded document.
3. Result is an interactive assignment students can complete digitally.

---

---

## TH-46: Chapter Video Lessons

**Name:** Chapter Video Lessons  
**User role:** Student  
**Description:** Short video content available per chapter in the Study tab, alongside notes, summaries, and flash cards. Introduced in v3.19.1 together with AI Tutor.  
**Evidence:** DOCUMENTED  
**Source:** App Store UK listing — v3.19.1 release notes; current app feature list (EL-07, Phase 1.2)  
**Key observations:**
- Described verbatim as "chapter video lessons" — organised at chapter level within subjects
- Listed in current app feature list as a live capability alongside notes, summaries, flash cards
- Location within Study tab inferred from "chapter" naming and existing Study tab structure (INFERRED)
- Curriculum/subject coverage extent UNKNOWN
- Whether free or premium-only UNKNOWN

**Acceptance criteria:**
1. Video content available per chapter in the Study tab.
2. Video player accessible from within chapter view.
3. At least some curriculum chapters have associated video content.

---

## TH-47: Highlight Notes

**Name:** Highlight Notes  
**User role:** Student  
**Description:** Students can highlight any section of chapter notes and save it for quick revision later. Introduced in v3.17.1.  
**Evidence:** DOCUMENTED  
**Source:** App Store UK listing — v3.17.1 release notes; current app feature list (EL-07, Phase 1.2)  
**Key observations:**
- Verbatim release note: "Highlight Notes: highlight any part of a note and save it for quick revision later"
- Listed in current app feature list as a live capability
- Operates within Study tab → Notes section
- Highlights persist across sessions (INFERRED from "save it for quick revision later")
- Whether highlights have their own view separate from general Bookmarks (TH-44): UNKNOWN

**Acceptance criteria:**
1. Student can select any text in chapter notes and apply a highlight.
2. Highlighted content is saved and retrievable in a future session.
3. Highlights are persistent (not session-only).

---

## TH-48: Share via Link

**Name:** Share via Link  
**User role:** Teacher (confirmed); Student (INFERRED — unconfirmed)  
**Description:** Teachers can share a practice or assignment with students using a shareable link. Introduced in v3.18.0.  
**Evidence:** DOCUMENTED  
**Source:** App Store UK listing — v3.18.0 release notes; current app feature list; teacher guide (EL-02, EL-07, Phase 1.2)  
**Key observations:**
- Verbatim release note: "New: share a practice or an assignment with a link"
- Current app feature list: "Share via Link: Share a practice or an assignment with a link"
- Teacher guide: "assignments are shared via simple links or codes"; "share with your class in one click"
- Whether student-originated practice sharing is supported: UNKNOWN
- Whether recipient needs a Thinka account to access shared content: UNKNOWN
- Link expiry policy: UNKNOWN

**Acceptance criteria:**
1. Teacher can generate a shareable link for any assignment or practice.
2. Link recipient can access the content via the link.
3. Teacher can distribute to a class in a single action.

---

## TH-49: Fix Mistakes Workflow

**Name:** Fix Mistakes  
**User role:** Student  
**Description:** Post-results action that presents only the student's incorrectly answered questions for re-answering. Each corrected mistake earns +5 XP. Fixing at least one mistake satisfies the daily streak requirement for that day. Chapter stars are not affected — only the first attempt counts. Introduced in v3.20.0.  
**Evidence:** DOCUMENTED  
**Source:** Student guide (EL-03, Phase 1.2); App Store UK v3.20.0 release notes (EL-07, Phase 1.2)  
**Key observations:**
- Verbatim documentation: "Fix N mistakes (answer only the questions you got wrong again, for +5 XP each)"
- Verbatim streak rule: "A day counts when you answer at least half of a practice, or fix a mistake"
- Chapter stars NOT updated by mistake correction — first attempt only counts toward stars
- Distinct from TH-11 (Question Regeneration): Fix Mistakes re-presents the same questions; TH-11 generates new AI questions
- Whether AI re-grades re-attempts is INFERRED (not explicitly confirmed in documentation)
- Behaviour when student gets a "fix mistakes" question wrong again: UNKNOWN

**Acceptance criteria:**
1. "Fix N mistakes" button appears on results screen showing count of incorrect answers.
2. Pressing the button presents only the incorrectly answered questions for re-answering.
3. +5 XP awarded per corrected mistake.
4. Completing a fix-mistakes session satisfies the daily streak requirement.
5. Chapter star ratings are not affected by fix-mistakes re-attempts.

---

## Summary statistics

| Total Thinka features documented | 49 |
|---|---|
| DOCUMENTED | 49 |
| INFERRED | 0 |
| OBSERVED | 0 (live product requires login) |
| UNKNOWN | Varies by detail — see UNKNOWN_AND_GAPS.md |

*Phase 1.2 additions: TH-46 (Chapter Video Lessons), TH-47 (Highlight Notes), TH-48 (Share via Link), TH-49 (Fix Mistakes Workflow).*
