# ILAP — Data and Domain Specification

This document defines the conceptual data model for ILAP. It does not prescribe exact column names or database implementation — that belongs in Phase 3. It defines the entities, their responsibilities, and their relationships.

---

## 1. Principles

**Single source of truth.** Each fact lives in exactly one entity. Scores are never duplicated; they are computed from MarkResult.

**PaperTrail schema preserved.** The existing `attempts` and `flags` tables remain. New entities are additions, not replacements.

**Photos never stored.** Photographs of student working are passed to the AI call and immediately discarded. This is a hard constraint (PT-04 preserved).

**Server-only DB access.** The Supabase service role key is never exposed to the browser. All database operations go through Next.js API routes.

---

## 2. Entity inventory

| Entity | Type | Description |
|--------|------|-------------|
| User | Core | Any authenticated user (student, teacher, admin) |
| School | Institutional | A school workspace |
| Class | Institutional | A class within a school or personal teacher account |
| ClassMembership | Relationship | Student ↔ Class enrollment |
| TeacherStudentRelationship | Relationship | Teacher invited student; student accepted |
| Subject | Curriculum | A Cambridge A-level subject (e.g. Mathematics 9709) |
| ExamBoard | Curriculum | The exam board (AQA, Edexcel, OCR, CAIE) |
| Chapter | Curriculum | A chapter within a subject's syllabus |
| Question | Assessment | A question with mark scheme; source: builtin/ai_generated/uploaded/manual |
| MarkPoint | Assessment | One mark point within a question |
| Practice | Session | A student-initiated practice session (self-created) |
| Assignment | Session | A teacher-created assignment distributed to students |
| AssignmentDistribution | Relationship | Assignment ↔ Student or Class enrollment |
| Submission | Session | A student's completed response to a Practice or Assignment |
| SubmissionAnswer | Session | A student's answer to one question in a Submission |
| MarkResult | Assessment | AI + rules marking output for one SubmissionAnswer |
| MarkPointResult | Assessment | Per-mark-point result within a MarkResult |
| Flag | Assessment | Student challenge on a mark point; teacher review |
| StudyNote | Content | Chapter-level notes content (concepts, examples, mnemonics) |
| Flashcard | Content | A single flashcard within a chapter |
| FlashcardAttempt | Gamification | Student's Know/Don't-know response to a flashcard |
| ChapterStar | Gamification | Star level (0–3) for a student on a chapter |
| XPEvent | Gamification | A single XP-earning event for a student |
| DailyStreak | Gamification | Student's current and longest streak |
| DailyMission | Gamification | A daily mission for a student (3 per day) |
| Badge | Gamification | A badge awarded to a student |
| Bookmark | UX | A bookmarked question, note, or flashcard |
| Highlight | UX | A text highlight within a StudyNote |
| AITutorSession | AI | A conversation session with the AI Tutor |
| AITutorMessage | AI | A single message in an AITutorSession |

---

## 3. Entity definitions

### 3.1 User

```
User {
  id:              uuid
  email:           text (unique)
  display_name:    text
  avatar_url:      text | null
  role:            "student" | "teacher" | "admin"
  created_at:      timestamp
  
  // Onboarding
  onboarding_complete: boolean
  
  // Student profile
  subjects_enrolled:  Subject[] (many-to-many)
  exam_dates:         ExamDate[]  // {subject_id, exam_date}
  
  // Settings
  theme:              "light" | "dark" | "system"
  daily_goal:         "casual" | "regular" | "serious"
  
  // Privacy
  show_in_leagues:    boolean
  show_on_class_board: boolean
  show_name_photo:    boolean
}
```

**Relationship to PaperTrail:** Extends the existing `auth.users` reference in `attempts.user_id` and `flags.anon_id` / `flags.attempt_id`.

**Anonymous users:** Identified by `anon_id` (UUID in localStorage, PT-18). Anonymous users do not have a User record. Their attempts are stored with `anon_id` and `user_id = null`.

### 3.2 Subject

```
Subject {
  id:              uuid
  name:            text          // e.g. "Mathematics"
  code:            text          // e.g. "9709"
  exam_board:      ExamBoard
  level:           text          // e.g. "A-Level", "AS-Level", "GCSE"
  syllabus_year:   integer       // e.g. 2023
  chapters:        Chapter[]
  
  // Grade boundaries per percentage
  grade_boundaries: { grade: string, min_percent: integer }[]
}
```

### 3.3 Chapter

```
Chapter {
  id:              uuid
  subject_id:      uuid → Subject
  number:          integer       // Position in syllabus
  name:            text          // e.g. "Quadratics"
  description:     text
  topics:          text[]        // Sub-topics within the chapter
}
```

### 3.4 Question

```
Question {
  id:              uuid
  source:          "builtin" | "ai_generated" | "uploaded" | "manual"
  subject_id:      uuid → Subject
  chapter_id:      uuid → Chapter
  paper:           text          // e.g. "Pure Mathematics 1"
  topic:           text          // e.g. "Completing the square"
  difficulty:      "easy" | "standard" | "hard" | "expert" | "master"
  prompt:          text
  total_marks:     integer
  mark_scheme:     MarkPoint[]   // JSON array
  common_errors:   text[]
  created_by:      uuid | null   // null for builtin/ai_generated
  created_at:      timestamp
  flagged:         boolean       // Faulty question flag
  approved:        boolean       // Admin-reviewed question
}
```

**Relationship to PaperTrail:** The 8 built-in questions from `lib/questions.ts` become seed data in this table with `source = "builtin"`.

### 3.5 Practice

```
Practice {
  id:              uuid
  student_id:      uuid → User
  subject_id:      uuid → Subject
  chapters:        uuid[]        // Chapter IDs selected
  difficulty:      Difficulty
  question_types:  QuestionType[]
  time_limit_mins: integer | null
  created_at:      timestamp
  submitted_at:    timestamp | null
  status:          "in_progress" | "submitted" | "abandoned"
}
```

### 3.6 Assignment

```
Assignment {
  id:              uuid
  created_by:      uuid → User   // Teacher
  title:           text
  subject_id:      uuid → Subject
  chapters:        uuid[]
  difficulty:      Difficulty
  time_limit_mins: integer | null
  due_date:        timestamp | null
  created_at:      timestamp
  published_at:    timestamp | null
  status:          "draft" | "published" | "archived"
  
  // Questions
  questions:       uuid[]        // Ordered list of Question IDs
}
```

### 3.7 AssignmentDistribution

```
AssignmentDistribution {
  id:              uuid
  assignment_id:   uuid → Assignment
  target_type:     "student" | "class"
  target_id:       uuid          // Student.id or Class.id
  created_at:      timestamp
}
```

### 3.8 Submission

```
Submission {
  id:              uuid
  student_id:      uuid | null   // null for anonymous
  anon_id:         text | null   // For anonymous students
  source:          "practice" | "assignment"
  source_id:       uuid          // Practice.id or Assignment.id
  submitted_at:    timestamp
  
  // Scoring
  total_score:     integer
  total_max_score: integer
  cambridge_grade: text | null   // e.g. "A", "B"
  
  // Metadata
  time_taken_mins: integer | null
  
  // Extends PaperTrail's attempts table
}
```

**Relationship to PaperTrail:** Replaces and extends the `attempts` table. The `attempts` table is migrated into `Submission` in Phase 3.

### 3.9 SubmissionAnswer

```
SubmissionAnswer {
  id:              uuid
  submission_id:   uuid → Submission
  question_id:     uuid → Question
  question_index:  integer       // Position in the assignment/practice
  answer_text:     text
  had_photo:       boolean       // Photos not stored; flag only
  submitted_at:    timestamp
}
```

### 3.10 MarkResult

```
MarkResult {
  id:              uuid
  submission_answer_id: uuid → SubmissionAnswer
  score:           integer
  max_score:       integer
  summary:         text
  next_step:       text
  step_by_step:    text | null   // P1
  strengths:       text[]        // P1
  weaknesses:      text[]        // P1
  confidence:      "high" | "medium" | "low"
  reading_issues:  text
  rule_adjustments: integer
  mode:            "ai" | "demo"
  ai_model:        text | null
  created_at:      timestamp
}
```

### 3.11 MarkPointResult

```
MarkPointResult {
  id:              uuid
  mark_result_id:  uuid → MarkResult
  point_id:        text          // e.g. "M1", "A1"
  type:            "M" | "A" | "B"
  max_marks:       integer
  description:     text
  awarded:         integer
  evidence:        text
  reason:          text
  adjusted_by_rules: text | null
}
```

### 3.12 Flag (extends PaperTrail flags table)

```
Flag {
  id:              uuid
  submission_id:   uuid → Submission    // Extends attempt_id
  anon_id:         text | null
  point_id:        text
  note:            text | null           // Student's reason
  reviewed:        boolean
  teacher_agrees:  boolean | null
  reviewed_by:     uuid | null           // Teacher who reviewed
  reviewed_at:     timestamp | null
  resolution:      "upheld" | "overridden" | "pending"
  created_at:      timestamp
}
```

**Relationship to PaperTrail:** Extends the existing `flags` table with resolution workflow fields.

### 3.13 ChapterStar

```
ChapterStar {
  id:              uuid
  student_id:      uuid → User
  chapter_id:      uuid → Chapter
  star_level:      0 | 1 | 2 | 3
  practised_at:    timestamp | null    // First attempt reaching star 1
  strong_at:       timestamp | null    // First attempt reaching star 2
  mastered_at:     timestamp | null    // First attempt reaching star 3 (requires time gap)
  last_reviewed:   timestamp | null    // For "needs review" detection
}
```

### 3.14 XPEvent

```
XPEvent {
  id:              uuid
  student_id:      uuid → User
  amount:          integer
  source:          "answer" | "practice_complete" | "assignment_complete" | "top_grade" | "beat_average" | "fix_mistake" | "harder_level" | "mission"
  reference_id:    uuid | null   // Submission, Assignment, etc.
  created_at:      timestamp
}
```

### 3.15 DailyStreak

```
DailyStreak {
  student_id:      uuid → User  (primary key)
  current_streak:  integer
  longest_streak:  integer
  last_study_date: date
  shields:         integer       // 0–3
  goal_tier:       "casual" | "regular" | "serious"
  recovery_used:   date | null   // Date recovery was last used
}
```

### 3.16 StudyNote

```
StudyNote {
  id:              uuid
  chapter_id:      uuid → Chapter
  type:            "notes" | "summary"
  content:         text          // Markdown with math notation
  language:        text          // "en" (English first; P3: multi-language)
  version:         integer       // For content updates
  updated_at:      timestamp
}
```

### 3.17 Flashcard

```
Flashcard {
  id:              uuid
  chapter_id:      uuid → Chapter
  front:           text          // Question side
  back:            text          // Answer side
  order:           integer
  created_at:      timestamp
}
```

### 3.18 FlashcardAttempt

```
FlashcardAttempt {
  id:              uuid
  student_id:      uuid → User
  flashcard_id:    uuid → Flashcard
  result:          "know" | "dont_know"
  next_review_at:  timestamp     // Spaced repetition scheduling
  created_at:      timestamp
}
```

---

## 4. Entity relationships summary

```
User ──< Submission ──< SubmissionAnswer ──< MarkResult ──< MarkPointResult
User ──< XPEvent
User ──< ChapterStar ──> Chapter ──> Subject
User ──< FlashcardAttempt ──> Flashcard ──> Chapter
User ──< AITutorSession ──< AITutorMessage
User >──< Class (via ClassMembership)

Teacher User ──< Assignment ──< AssignmentDistribution ──> User/Class
Assignment ──< Question ──< MarkPoint

Chapter ──< StudyNote
Chapter ──< Flashcard
Chapter ──< Question

Submission ──> Practice OR Assignment (polymorphic via source/source_id)
Submission ──< Flag
```

---

## 5. Existing PaperTrail schema migration

The existing schema (`supabase/schema.sql`) defines:

| Existing table | Maps to |
|---------------|---------|
| `public.attempts` | `Submission` + `MarkResult` (extended) |
| `public.flags` | `Flag` (extended with resolution fields) |
| `public.improvement_by_attempt` | Analytics view — preserved and extended |

**Migration strategy (Phase 3 decision):**
- Option A: Keep `attempts` and `flags` as-is; add new tables around them
- Option B: Migrate `attempts` and `flags` to new schema; keep compatibility view
- Decision documented in `RISKS_AND_OPEN_DECISIONS.md` as DECISION-01

*Phase 2.1 correction: Reference changed from RISK-05 to DECISION-01. RISK-05 covers anonymous user data linkage (a different concern). See PHASE_2_1_DISCREPANCY_REPORT.md D-10.*

**Bug #2 fix (Phase 3):** Remove redundant `ALTER TABLE ... ADD COLUMN user_id` on line 19 of `schema.sql`.

---

## 6. Anonymous user data model

PaperTrail's anonymous tracking (PT-18, PT-19) must be preserved:

- Anonymous users identified by `anon_id` (UUID4 in localStorage)
- `Submission.anon_id` populated; `Submission.student_id = null`
- On first sign-in, `anon_id` is linked to `User.id`
- Previous anonymous attempts associated with the now-authenticated user
- Local storage fallback (PT-19) preserved for Supabase-unavailable states

---

## 7. Data retention and privacy

| Data type | Retention | Notes |
|-----------|-----------|-------|
| Photos of student working | Never stored | PT-04 preserved — hard constraint |
| Answer text | Stored in SubmissionAnswer | Student can delete their own history |
| Mark results | Stored permanently | Required for teacher review and analytics |
| AI Tutor messages | Stored per session | Invisible to teachers; student can delete |
| Anonymous attempts | Stored until linked or manually cleared | No PII in anonymous records |
| Archived user data | Retained indefinitely | Never automatically deleted |

---

## 8. Scale considerations

The data model must support:

| Metric | Expected scale (Phase 1–2) |
|--------|--------------------------|
| Students | Hundreds (ILAP competition demo) |
| Submissions per student | Up to 500 |
| Questions in bank | Up to 10,000 (AI-generated) |
| Flashcards per chapter | 10–50 |
| Study notes per chapter | 1–3 (notes + summary) |

Index requirements:
- `Submission` indexed by `student_id + created_at`
- `SubmissionAnswer` indexed by `submission_id`
- `ChapterStar` indexed by `student_id + chapter_id`
- `XPEvent` indexed by `student_id + created_at`
- `Flag` indexed by `reviewed + created_at` (for teacher review queue)
