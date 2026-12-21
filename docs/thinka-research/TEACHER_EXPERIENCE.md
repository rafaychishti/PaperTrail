# Thinka — Teacher Experience

Covers both the Personal teacher account and the School teacher account. Where features differ between the two, differences are noted.

---

## Teacher home / dashboard

**Personal teacher home:**  
After signing in at app.thinka.ai, the teacher lands on their teaching workspace. The sidebar provides access to: Home, AI Assistant, Assignments, Bookmarks, Students, Classes.

**School teacher home:**  
In a school workspace (accessed via `<school>.app.thinka.ai` or switching workspaces), the teacher sees the same sidebar but with students and classes pre-populated from the school's roster.

**Evidence:** DOCUMENTED (teacher guide, admin guide)

---

## Student and class management

### Personal teacher

**Managing students:**
- Teacher invites students individually.
- Students receive an invitation they must accept.
- Accepted students appear in the Students list.
- Teacher can view each student's assignments, results and engagement.

**Organising classes:**
- Teacher creates classes (groups of students).
- Students are added to classes.
- Assignments can be distributed to entire classes or individual students.

**Evidence:** DOCUMENTED (personal-teacher guide sections 2 and 3)

### School teacher

**Students:**
- School students imported or invited by admin.
- Teachers access students enrolled in their classes.
- Student search supports class-and-number shorthand (e.g., "2A15").

**Classes:**
- Classes created and managed by admin or teacher.
- Multiple teachers can co-teach a single class.
- Enrolled and Teaching tabs on class management.

**Evidence:** DOCUMENTED (admin guide)

---

## Assignment creation

Three creation methods are available:

### Method 1: Generate with AI (recommended)

1. Teacher opens Assignments → New Assignment.
2. Selects subject and chapters.
3. Sets difficulty (Easy to Master).
4. Specifies question types (MCQ, short, long) and count.
5. AI generates the paper in seconds.
6. Teacher reviews and can edit questions.
7. Options: Assign to students, Print, or both.

**Evidence:** DOCUMENTED (teacher guide section 2 / school teacher guide section 2)

### Method 2: Upload an existing paper

1. Teacher selects "Upload Assignment."
2. Chooses subject.
3. Uploads file: PDF, Word doc, or photos (JPG, PNG, HEIC; max 10 MB; A4 only).
4. System OCR-converts the paper into interactive questions.
5. Teacher reviews the parsed questions.
6. Options: Assign digitally or print for paper-based workflow.

**Evidence:** DOCUMENTED (teacher guide)

### Method 3: Write questions manually

1. Teacher creates questions from scratch.
2. Provides question text, answer type, and mark scheme.
3. Saves and publishes.

**Evidence:** DOCUMENTED (teacher guide section creation description — "write them from scratch")

---

## Distributing assignments

**Digital distribution:**
1. Teacher selects students or class.
2. Sets due date and optional time limit.
3. Publishes assignment.
4. Students see assignment on their home page and Assignments tab.
5. AI grades student answers automatically on submission.

**Print distribution (paper-based workflow):**
1. Teacher clicks Print on any assignment.
2. Print dialog shows "Include Solution" toggle: off for student copy, on for marking copy.
3. Teacher distributes physical paper to students.
4. After completion, teacher photographs each student's completed paper.
5. Uploads each photo against the student's name.
6. System reads handwriting via OCR.
7. AI marks each student's answers.
8. Results integrated into class analytics.

**Supported paper-based file formats:** One photo per page; straight angle; all corners visible required.

**Evidence:** DOCUMENTED (teacher guide sections 3, 5)

---

## Print paper editor

The print editor allows detailed layout customisation before printing.

**Toolbar features:**
- Undo/redo
- Text formatting: font, size, bold, italic, underline, colour
- Text alignment
- Tables
- Equation editor
- Page breaks
- Divider lines
- Picture insertion

**Templates:**
- Save page setup (margins, headers, footers)
- Save answer spaces (Lines / Box / Blank options)
- Reusable across assignments

**AI Assistant integration:**
- Teachers can type formatting changes conversationally ("make the header bold and add a question number column")

**PDF download** available directly from the editor.

**Note from docs:** "Papers printed in a school workspace never have [watermark/branding lines]." Personal workspace prints may include such lines.

**Evidence:** DOCUMENTED (teacher guide section 6)

---

## Reviewing and grading submissions

After students submit digitally or after paper upload:

**Submission overview:**
- Assignment detail view shows: average grade/score, Progress Overview (bar showing submitted vs pending), participant list, pending submissions.
- Status per student: submitted, in progress, not started, overdue.

**Per-assignment analytics tabs:**
- **Students tab:** Each student's score, grade, XP earned, submission time.
- **Questions tab:** Per-question performance across the class (e.g., "Q1: class average 82%, Q3: class average 48%").
- **Chapters tab:** Per-chapter performance aggregated across the class.

**AI insights:**
- "Generate AI insights" button on each assignment detail.
- Produces written summary: what the class did well, where students struggled, recommended next steps.

**Manual mark adjustment:**
- Teacher can override any AI mark for any student on any question.
- Written answers remain editable; teacher has the final say.

**Evidence:** DOCUMENTED (teacher guide section 7, web search snippets)

---

## Class board

A gamification feature for motivating the class.

- Shows class XP effort — never scores.
- Teacher sets a class weekly XP goal.
- Teacher can award certificates/recognition.
- Students can opt to hide themselves (class board doesn't show their name).
- Resets Monday.

**Evidence:** DOCUMENTED (teacher guide section 8)

---

## Copy a Paper tool

Generates a new paper based on an existing one.

**Workflow:**
1. Upload an old paper (PDF or photo).
2. Adjust similarity slider (5 steps: exact format → new topics).
3. Adjust difficulty.
4. Select language for generated paper.
5. Option to generate answer key simultaneously.
6. Option to convert immediately into an assignment.

**Result:** New questions in the same format, with the same mark allocation and topic coverage as the original.

**Evidence:** DOCUMENTED (teacher guide section 9)

---

## Answer key generation tool

Generates comprehensive marking guides.

**AI verification process:** "A second AI checks each answer, and a third solve settles any answer the two don't agree on" (triple-verification).

**Output options:**
- Answer only
- Short working
- Full solutions with marking steps

**Usage limits (free tier):** 3 answer keys per month.  
**Usage limits (premium):** 40 per month.

**Evidence:** DOCUMENTED (teacher guide section 10)

---

## Mark papers tool

Marks paper-based tests from photographs.

**Workflow:**
1. Upload question paper (optional — system can work without it).
2. Upload mark scheme (optional).
3. Photograph each student's completed paper.
4. Upload against student names (up to 40 students per batch).
5. System OCR-reads handwritten responses.
6. AI marks each question against the scheme.
7. Results displayed per student with per-question marks.
8. Teacher adjusts individual marks where needed.
9. Export class results.
10. Print marked papers with feedback for each student.

**Supported input:** One photo per page; straight angle; all corners visible.  
**Usage limits (free tier):** 5 student papers per month.  
**Usage limits (premium):** 200 student papers per month.

**Evidence:** DOCUMENTED (teacher guide section 11)

---

## AI Assistant (teacher-facing)

Conversational tool for class management and analysis.

**Capabilities:**
- "How is Class 3A performing this week?"
- "Which students need extra support in Algebra?"
- "Draft a practice assignment on Trigonometry for homework"
- Analysing results after an assignment
- Identifying patterns across classes

**Data access:** Answers about own classes, students and assignments only.

**Evidence:** DOCUMENTED (teacher guide section 13)

---

## Mobile teaching access

Full teacher functionality available on the mobile app (App Store / Google Play / https://thinka.ai/download).

**Evidence:** DOCUMENTED (teacher guide section 14)

---

## Tool history and usage limits

- History buttons accessible from each tool (Copy a Paper, Answer Key, Mark Papers).
- Monthly usage limits tracked and displayed.
- Usage resets monthly.

| Tool | Free tier | Premium |
|------|-----------|---------|
| Copy a Paper | 2/month | 30/month |
| Answer Keys | 3/month | 40/month |
| Mark Papers | 5 student papers/month | 200 student papers/month |

**Evidence:** DOCUMENTED (teacher guide section 12)

---

## Teacher navigation summary

**Sidebar:**
| Item | Purpose |
|------|---------|
| Home | Teaching dashboard |
| AI Assistant | Conversational class assistant |
| Assignments | Create, distribute and review assignments |
| Bookmarks | Saved questions and materials |
| Students | Student list and individual profiles |
| Classes | Class management |
