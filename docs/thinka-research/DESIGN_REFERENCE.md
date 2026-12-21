# Thinka — Design Reference

Visual system and interaction patterns. Where specific values are unknown (not stated in documentation), they are marked INFERRED or UNKNOWN.

**Note:** No live screenshots could be captured because app.thinka.ai requires authentication. All design observations are derived from official documentation descriptions, App Store listing assets, and documentation screenshots referenced in the text.

---

## Overall layout

### Desktop (web)

**Layout pattern:** Persistent sidebar + main content area.

**Sidebar:**
- Left-aligned, fixed width (width UNKNOWN).
- Contains: account name/switcher, navigation items, and a bottom section for profile/settings.
- Teacher sidebar items: Home, AI Assistant, Assignments, Bookmarks, Students, Classes.
- Student sidebar items: Home/Practice, Assignments, History, Study, AI Tutor, Bookmarks, Reports.
- Admin access via: click name/profile at bottom → "Manage school."

**Main content:**
- Scrollable content area.
- Varies by page: cards (home), list (assignments/history), chart (reports), editor (print editor).

**Evidence:** DOCUMENTED (teacher guide, student guide)

### Mobile (app)

**Layout pattern:** Full-screen content + persistent bottom tab bar.

**Bottom tabs (student):**
1. Practice
2. Study
3. AI Tutor
4. Reports
5. Profile

**Practice session (mobile):**
- One question per screen.
- Timer shown at top when time limit set.
- Handwriting by finger on canvas.
- Progress accessible via tap.

**Evidence:** DOCUMENTED (student guide)

---

## Themes

| Theme | Description |
|-------|-------------|
| Light | Official screenshots use light theme (white/light grey background) |
| Dark | Available but not documented in detail |
| System | Follows OS setting |

Official documentation screenshots are exclusively light theme, English interface.

**Evidence:** DOCUMENTED (more/ page — "screenshots use English interface and light theme")

---

## Typography (INFERRED)

No specific font names stated in official documentation. From visual context:

- Clean sans-serif throughout (consistent with modern edtech).
- Math notation rendered using a math rendering library (equations displayed correctly in notes and practice).
- Notes use larger, readable body text suitable for self-study.

**Evidence:** INFERRED

---

## Colour palette (INFERRED)

No specific hex values provided in official documentation. From screenshots and design context:

- **Primary accent:** Blue or brand colour (UNKNOWN exact value).
- **Success/correct:** Green (standard for correct answer marking).
- **Error/incorrect:** Red (standard for wrong answer marking).
- **Background (light theme):** White / very light grey.
- **Text:** Dark grey / near black.

**Evidence:** INFERRED from edtech conventions; no specific values confirmed.

---

## Key UI components

### Progress rail (practice)

A visual row of circles or rectangles along the top of the practice screen. Each represents one question. Status indicators:
- Unanswered: empty / light
- Answered: filled
- Skipped/flagged: distinct marker

Tapping a position navigates directly to that question.

**Evidence:** DOCUMENTED (student guide)

---

### Score/grade display (practice results)

- Curriculum-mapped grade (e.g., HKDSE 1–5, A-Level grades) shown prominently.
- Raw score visible.
- XP earned displayed.

**Evidence:** DOCUMENTED (student guide)

---

### AI Insights card (practice results)

- Card component on results screen.
- Contains: AI-written summary, strengths, weaknesses, next steps.
- Distinct from per-question detail.

**Evidence:** DOCUMENTED (student guide)

---

### Chapter star display

- 0, 1, 2 or 3 star icons per chapter.
- Used in: Study tab, Reports, "Next Stars" section.
- Three levels: Practised, Strong, Mastered (each earning 1 star).

**Evidence:** DOCUMENTED (student guide section 11)

---

### Exam Ready ring

- Circular progress ring showing percentage.
- Visible in: Reports → subject drill-down.
- Never decreases.

**Evidence:** DOCUMENTED (student guide section 11)

---

### Streak tile (home)

- Displays: streak count (day number) + XP toward daily goal.
- Tapping opens goal settings (Casual/Regular/Serious).
- Prominent position on home/practice screen.

**Evidence:** DOCUMENTED (student guide section 8)

---

### League position indicator

- Shows current league tier (Rookie to Champion) and week's XP position.
- Visible on home screen.
- Shows promotion/demotion zones.

**Evidence:** DOCUMENTED (student guide section 10)

---

### Flash card component

- Front/back card with flip animation ("Tap to flip").
- Self-assessment buttons: "Know" and "Don't know."
- Mastery indicator per card.

**Evidence:** DOCUMENTED (student guide section 6)

---

### Assignment item (list)

Each assignment in the list shows:
- Assignment name / subject / chapter
- Question count
- Time limit (if set)
- Due date
- "Late" tag if overdue

**Evidence:** DOCUMENTED (student guide section 2)

---

### Print editor toolbar

Rich-text editor toolbar includes:
- Undo/redo
- Text formatting: font, size, bold, italic, underline, colour
- Alignment
- Tables
- Equation editor
- Page breaks
- Divider lines
- Picture insertion

Standard web rich-text editor pattern.

**Evidence:** DOCUMENTED (teacher guide section 6)

---

### Answer space types (print editor)

Three options for student answer spaces in printed assignments:
1. **Lines** — ruled lines for written answers
2. **Box** — bordered box for diagrams or structured answers
3. **Blank** — open space

**Evidence:** DOCUMENTED (teacher guide section 6)

---

### AI Tutor chat interface

- Standard chat UI: message thread, text input at bottom.
- Student messages on one side, AI responses on other.
- AI responses may include linked cards (practice, question, chapter).
- "Suggested practice" card: shows subject, chapters, difficulty, count, time limit; "Create practice" button.
- "+" button starts a new chat.
- History button opens "Chats" list.

**Evidence:** DOCUMENTED (student guide — AI Tutor section)

---

## Interaction patterns

### Question navigation during practice

- Prev / Next buttons (sequential navigation).
- Progress rail (jump to any question).
- Questions auto-saved on navigation.

**Evidence:** DOCUMENTED

### Mark challenge / report (PaperTrail equivalent)

In Thinka, students can flag a faulty question ("🚩" report) during practice or post-results, which triggers AI review. This is the equivalent of PaperTrail's "I think this mark is wrong" mechanism.

**Evidence:** DOCUMENTED

### Teacher mark override

Teacher clicks a mark in a student's submission and can type a new value. No elaborate modal — inline edit pattern assumed.

**Evidence:** INFERRED from "marks are editable" documentation

### Copy a Paper — similarity slider

5-step slider ranging from "Exact replica" to "New topics." Visual slider component, not a dropdown.

**Evidence:** DOCUMENTED (teacher guide section 9)

---

## Loading and empty states

**Loading (practice generation):** Described as taking "seconds" — likely a spinner or progress indicator while AI generates questions.

**Empty state (Assignments tab):** UNKNOWN — not documented explicitly.

**Empty state (Reports):** UNKNOWN — likely a prompt to complete a first practice.

**Empty state (History):** UNKNOWN.

**Evidence:** UNKNOWN for most empty states

---

## Responsive behaviour

**Desktop:** Full sidebar navigation.  
**Mobile:** Sidebar replaced by bottom tab bar. One question per screen in practice mode. Full functionality preserved.  
**Tablet:** UNKNOWN — documentation does not detail tablet-specific layouts.

**Evidence:** DOCUMENTED (student guide mobile section)

---

## Accessibility notes (from documentation)

No explicit accessibility documentation found. The following are INFERRED from general patterns:
- Forms have labels.
- Images likely have alt text (documentation screenshots show alt text conventions).
- Math notation uses a renderer (accessible rendering UNKNOWN).

**Evidence:** UNKNOWN
