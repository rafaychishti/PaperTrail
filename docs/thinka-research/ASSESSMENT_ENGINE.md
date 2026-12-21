# Thinka — Assessment Engine

The assessment engine covers question generation, paper creation, submission, OCR, AI marking, feedback, teacher review, and reporting.

---

## Question types

| Type | Description | Marking |
|------|-------------|---------|
| Multiple-choice (MCQ) | Select one or more options | Instant, deterministic |
| Short answer | Typed text answer | AI-marked against model answer |
| Long answer / essay | Extended written response | AI-marked against rubric |

**Evidence:** DOCUMENTED (teacher guide, student guide)

---

## Question generation

### AI-generated questions

**Input to the AI:**
- Subject
- Chapters (or uploaded custom content: notes, e-books, past papers)
- Difficulty: Easy, Standard, Hard, Expert, Master
- Question types (MCQ, short, long — any mix)
- Time constraint (affects question count)

**Output:**
- Complete question set with questions, answer fields, and embedded mark schemes.
- Generated in seconds.

**Quality mechanisms:**
- Questions unique per session (not repeated from memory per session).
- Student can "Change Question" mid-practice to get a fresh question from the same chapter.
- Faulty questions can be reported for AI review and correction.

**Evidence:** DOCUMENTED (student guide, teacher guide)

### Teacher-uploaded papers

- Accepts: PDF, Word doc, photos (JPG, PNG, HEIC).
- Maximum size: 10 MB per file.
- Format requirement: A4 only.
- OCR processes the uploaded document.
- Questions extracted into interactive form.

**Evidence:** DOCUMENTED (teacher guide)

### Manual question creation

Teacher writes questions from scratch with explicit mark scheme.

**Evidence:** DOCUMENTED (teacher guide — mentioned as one of three creation methods)

---

## Mark scheme and rubric alignment

Thinka AI marks are calibrated against official rubrics for supported curricula:
- HKDSE
- IGCSE
- A-Level
- IB

**Key marking behaviours:**
- Error highlights on specific parts of the student's answer.
- Detailed explanations, not just right/wrong.
- Grade-level assessment (mapped to curriculum scale — e.g., HKDSE 1–5, A-Level grades).
- Context-aware: AI understands meaning, not just exact phrasing.
- Written answers remain editable by teachers (teacher has final say).

**Evidence:** DOCUMENTED (web search snippets); INFERRED (rubric-specific behaviour from multiple sources)

---

## Answer submission workflow (digital)

**Student digital submission:**
1. Student completes all questions in the practice/assignment.
2. Student presses "Submit."
3. Dialogue shows answered count vs total (confirmation step).
4. AI marks everything instantly on submission.
5. Results screen shown immediately.

**Multiple-choice:**
- Marked the moment student selects an option (MC result shown after full submission).

**Written answers (typed):**
- Sent to AI for marking against the model answer/rubric.

**Written answers (photo):**
1. Student uploads photo.
2. OCR reads the handwriting.
3. Extracted text pre-fills the answer field.
4. Student reviews and optionally edits.
5. Full submission triggers AI marking of the extracted text.

**Written answers (canvas):**
1. Student writes on digital canvas.
2. Taps "✓ tick" to trigger OCR.
3. Handwriting (including equations) converted to text.
4. Student reviews and edits.
5. Submits with rest of practice.

**Evidence:** DOCUMENTED (student guide section 4)

---

## Paper-based submission workflow (student self-service)

1. Student prints questions (no answers included).
2. Completes on paper using pen/pencil.
3. Photographs each page.
4. Uploads photos page by page via the app.
5. Presses "Read my answers."
6. System OCR-reads all pages simultaneously.
7. Extracted answers populate the question answer fields.
8. Student reviews the extraction.
9. Submits → AI marks as if answered digitally.

**Evidence:** DOCUMENTED (student guide section 4)

---

## Paper-based submission workflow (teacher-managed batch)

1. Teacher prints assignment with or without answer key (toggle in print dialog).
2. Distributes to class (up to 40 students per batch).
3. Students complete on paper.
4. Teacher collects completed papers.
5. Teacher photographs each student's paper.
6. Uploads each photo against student's name in the Mark Papers tool.
7. OCR reads handwriting per student.
8. AI marks each question against the scheme.
9. Per-student, per-question results appear in the class dashboard.
10. Teacher reviews and can adjust individual marks.
11. Export class results (CSV/format unconfirmed).
12. Print marked papers with AI feedback for each student.

**Batch limit:** 40 students per marking run.

**Photo requirements:** One photo per page; straight angle; all corners visible.

**Evidence:** DOCUMENTED (teacher guide section 11)

---

## Handwriting OCR

**Capabilities:**
- Reads cursive and print handwriting.
- Recognises mathematical notation and equations.
- Used in: photo upload (student), canvas OCR (student), teacher batch upload.

**Limitations (stated in docs):**
- Photo must be taken at a straight angle with all corners visible.
- Results may vary with unclear handwriting (confidence indicator displayed).

**Evidence:** DOCUMENTED (student guide, teacher guide)

---

## AI marking process

**For digital written answers:**
1. Student's extracted/typed text submitted with the question and embedded mark scheme.
2. AI evaluates against model solution and official rubric.
3. AI returns: per-question mark, error highlights, explanation, overall grade, curriculum-mapped grade.

**For paper-based (teacher batch):**
1. OCR extracts each student's answers from photos.
2. Same AI pipeline applied per student per question.
3. Results appear in class analytics.

**Triple-verification for answer keys:**
- Primary AI solves the question.
- Second AI checks the primary AI's answer.
- Third AI resolves any disagreement between the first two.

**Evidence:** DOCUMENTED (teacher guide section 10 — triple verification described for Answer Key tool only; whether the same multi-pass process applies to regular assignment marking is UNKNOWN)

---

## Instant feedback content

Each question result includes:

| Element | Description |
|---------|-------------|
| Grade / mark | Score on the question |
| Student's answer | What the student submitted |
| Correct answer | The expected answer |
| Step-by-step solution | Full worked solution |
| AI comments | Written feedback on the student's specific working |

**Evidence:** DOCUMENTED (student guide section 5)

---

## Teacher review and mark override

**For digital submissions:**
- Teacher can open any student's submission from the assignment detail.
- Each question shows the student's answer and the AI's mark.
- Teacher can override the mark for any question.
- Override saved and reflected in class analytics.

**For paper submissions:**
- Same override capability per question after OCR + AI marking.

**Key design principle:** "Written answers stay editable, so the teacher has the final say."

**Evidence:** DOCUMENTED (web search snippet); INFERRED (consistent with teacher guide mark adjustment description)

---

## Results and analytics outputs

### Student-facing (per practice/assignment)
- Overall grade (curriculum-mapped).
- Overall score.
- XP earned.
- AI insights card (strengths, weaknesses, next step).
- Per-question detail (answer, correct answer, step-by-step, AI comment).
- Chapter performance breakdown.
- History record.

### Teacher-facing (per assignment)
- Average grade/score for the class.
- Submission progress overview.
- Per-student results.
- Per-question class averages.
- Per-chapter class performance.
- AI-generated insights summary.
- Individual student drill-down.

### Admin-facing (school-wide)
- Aggregated assignment statistics across all teachers and classes.
- By Assignment / By Teacher / By Class / By Student views.
- Filterable by subject, teacher, class, date.
- AI-generated insights per view.

**Evidence:** DOCUMENTED (student guide section 5, teacher guide section 7, admin guide)

---

## Marked paper printing

After batch marking, teacher can print each student's completed paper with:
- AI feedback per question overlaid.
- Final mark per question.
- Total score.

This produces a "returned marked paper" similar to a traditionally hand-marked script.

**Evidence:** DOCUMENTED (teacher guide section 11)

---

## Assessment-related technical constraints

| Constraint | Value |
|------------|-------|
| Max students per batch marking | 40 |
| Supported file formats (upload) | PDF, JPG, PNG, HEIC |
| Max file size | 10 MB |
| Paper format | A4 only |
| Photo orientation | Straight; all corners visible |
| Difficulty levels | 5 (Easy, Standard, Hard, Expert, Master) |
| Time limit range | 15–120 minutes, or untimed |

**Evidence:** DOCUMENTED (teacher guide)

---

## Assessment accuracy claims (from impact report)

- 65% of students improved accuracy after using Thinka.
- Approximately 1 grade median accuracy gain.
- 80% average marking time saving for teachers across formative assignments.
- Long-form essay marking reduced from 5–7 minutes to under 1 minute per student.

**Evidence:** DOCUMENTED (impact report, accessed via web search snippet) — these are marketing claims, not independently verified.
