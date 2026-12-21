# ILAP — Product Vision

---

## 1. Product name and mission

**Product name:** ILAP (Intelligent Learning and Assessment Platform)  
**Working name used in codebase:** PaperTrail AI  
**Mission:** Give every Cambridge A-level student access to examiner-quality, point-by-point marking of their practice answers — instantly, repeatedly, and without a teacher present.

---

## 2. The problem

Cambridge A-level students in the UK face a specific, recurring problem: they can practice past-paper questions endlessly, but they cannot know whether their working would earn marks unless a teacher marks it. Teachers do not have time to mark every practice attempt. Many students therefore practice without meaningful feedback, repeat the same mistakes, and only discover their errors during exams.

Existing AI tools either:
- Apply coarse grading ("correct/incorrect") without reference to Cambridge mark-scheme conventions
- Fail to implement the M/A/B dependency structure that Cambridge examiners use
- Cannot read handwritten working from photographs
- Do not explain *why* a mark was or was not earned

PaperTrail demonstrated that these problems are solvable. ILAP extends that proof-of-concept into a complete learning platform.

---

## 3. The solution

ILAP provides:

**For students:** Instant, examiner-faithful marking of handwritten or typed practice answers against the actual mark scheme, with per-mark-point evidence and reasoning. Combined with a full revision library (notes, summaries, flashcards), AI tutoring, and a motivation system (streaks, XP, chapter mastery).

**For teachers:** An AI-powered assignment workflow — generate, distribute, auto-mark, and analyse class performance — with the ability to override AI marks and produce marked papers for paper-based tests.

**For schools (Phase 3):** A managed institutional workspace with school-wide analytics, user management, and custom branding.

---

## 4. Target users

### Primary: Cambridge A-level students (UK)

| Attribute | Description |
|-----------|-------------|
| Age | 16–18 |
| Education stage | Lower and upper sixth form (Year 12–13) |
| Subjects | Initially Mathematics 9709; expanding to other A-level subjects |
| Exam boards | AQA, Edexcel, OCR, Cambridge International (CAIE) |
| Access | Mobile-first (phone), supplemented by desktop |
| Motivation | Exam preparation; reducing marking wait times; independent revision |
| Pain point | No feedback loop on independent practice |

### Secondary: A-level teachers (UK secondary schools)

| Attribute | Description |
|-----------|-------------|
| Role | Head of department, classroom teacher, private tutor |
| Use case | Setting marked homework; reviewing class weaknesses; reducing marking time |
| Technical literacy | Comfortable with standard web tools |
| Pain point | Marking formative work is time-consuming and reduces time for teaching |

### Tertiary: School administrators (Phase 3)

Head teachers, department heads, and school administrators who want institutional-level performance data.

---

## 5. Differentiation

### What ILAP offers that no general AI tool does

| Differentiator | Description |
|---------------|-------------|
| M/A/B rules engine | Deterministic safety layer that enforces Cambridge marking conventions — an A mark cannot be awarded without its M mark, regardless of what the AI says |
| Quoted evidence per mark point | Each awarded or withheld mark cites the specific working from the student's answer, as an examiner does on a physical script |
| Handwriting recognition | Student can photograph handwritten working; OCR extracts it for marking |
| Confidence indicator | Transparency about marking certainty — unique in the market |
| Mark challenge workflow | Student can flag a disagreement with a specific mark point for teacher review |
| Demo mode | The app works without an API key (keyword-based marking) — judges and new users can experience the product immediately |
| OpenRouter fallback | Keeps the platform free to run via open models |

### What ILAP adds from Thinka research

| Addition | Description |
|----------|-------------|
| AI question generation | Unlimited Cambridge-calibrated practice questions, not limited to 8 built-in questions |
| Full revision library | Chapter notes, summaries, and flashcards with spaced repetition |
| Gamification | Streaks, XP, chapter stars, and Exam Ready % to sustain motivation |
| Fix Mistakes workflow | Re-answer incorrect questions for +5 XP each; counts toward streak |
| AI Tutor | Conversational support referencing actual student performance |
| Teacher assignment system | Full create-assign-mark-analyse workflow |

---

## 6. Product principles

**1. Examiner-faithful above all else.**  
The marking engine must behave like a Cambridge examiner. Accuracy is non-negotiable. We will never relax the M/A/B rules engine to make marking feel more generous.

**2. Evidence, not verdicts.**  
Every mark decision must cite specific working from the student's answer. "Because the answer is correct" is insufficient. This is what distinguishes ILAP from generic AI tools.

**3. No silent degradation.**  
The app must always be honest about its limitations. Demo mode is labelled. Low-confidence marks are explained. Handwriting reading issues are surfaced. Users must never be misled about the reliability of a result.

**4. Zero-friction entry.**  
A student must be able to try ILAP without creating an account, without an API key, and without installing an app. Demo mode and anonymous progress tracking exist specifically for this.

**5. Progress must persist.**  
Practice without a record is worthless. Every marking result must be saved, either in Supabase (authenticated) or localStorage (anonymous), and always visible in the student's history.

**6. Preserve PaperTrail's identity.**  
The circled examiner-style score, the handwriting aesthetic, the ruled-paper background, and the examiner voice in feedback are distinctive. These must be preserved and enhanced, not replaced by a generic edtech UI.

---

## 7. Competitive positioning

| Competitor | Limitation vs ILAP |
|------------|------------------|
| ChatGPT / generic LLMs | No Cambridge M/A/B structure; no mark-scheme adherence; no evidence quoting; hallucination risk |
| Thinka | Primarily HKDSE-focused; no quoted-evidence display; no open-model fallback; not Cambridge-examiner-faithful in published description |
| Seneca Learning | No handwritten answer input; no AI marking of open-ended maths |
| Save My Exams | Static content only; no interactive marking |
| Photomath | Maths solving, not Cambridge marking |
| Private tutors | Expensive; not available on demand |

---

## 8. ILAP 2027 competition context

ILAP is an ILAP 2027 competition entry addressing SDG 4: Quality Education. The product must therefore demonstrate:

- **Equitable access:** Works without payment (demo mode, OpenRouter free tier)
- **Quality learning:** Examiner-faithful feedback improves student understanding
- **Impact measurement:** `improvement_by_attempt` view in Supabase schema tracks score progression

Judge requirements:
- Must work without an API key (demo mode)
- Must work in a browser with no installation
- Must demonstrate AI marking within seconds
- Must be deployable on Vercel (current deployment target)

---

## 9. Phase roadmap overview

| Phase | Description | Prerequisite |
|-------|-------------|-------------|
| Phase 2 | Product specification (this document set) | Phase 1.2 approved |
| Phase 3 | Architecture and migration strategy | Phase 2 approved |
| Phase 4 | P0 foundation — auth, DB, question bank, assessment session | Phase 3 approved |
| Phase 5 | P1 core — student full experience, AI marking improvements | Phase 4 complete |
| Phase 6 | P1 teacher tools — assignments, class marking | Phase 5 complete |
| Phase 7 | P2 enhancements — gamification, revision library, AI tutor | Phase 6 complete |
| Phase 8 | P3 school admin, advanced features | Phase 7 complete |
