# ILAP — Design System Specification

This document defines the visual direction, component system, and interaction patterns for ILAP.

**Important:** Thinka's live UI was not directly accessible during research (requires authentication). Visual decisions in this document are either derived from PaperTrail's existing design, inferred from Thinka's official documentation descriptions, or original ILAP design decisions. Each section notes its basis.

---

## 1. Design direction

ILAP must feel like one coherent product, not two products merged together. The visual direction is:

**Examiner meets edtech.** PaperTrail's handwriting aesthetic, ruled-paper texture, and red-ink marking are distinctive and must be preserved. These are the product's visual identity. The clean, card-based patterns from Thinka provide a framework for new features. Where they coexist, the examiner aesthetic takes precedence.

**Professional, not playful.** ILAP serves A-level students preparing for high-stakes exams. The UI should feel serious and trustworthy, not cartoonish. Gamification elements (streaks, XP, badges) must be present but not dominate the experience.

**Evidence-first.** The most important visual element in any results view is the quoted evidence from the student's answer. The design must make this impossible to miss.

---

## 2. Colour system

**Basis:** PaperTrail's existing CSS variables (observed from codebase), supplemented by ILAP design decisions.

### Core palette

| Token | Value | Usage |
|-------|-------|-------|
| `--ink` | Near-black (`#1a1a1a` approx.) | Primary text; borders; buttons |
| `--paper` | Off-white (`#fefdf8` approx.) | Page background; button text |
| `--sheet` | Light grey-white | Card backgrounds; input backgrounds |
| `--wash` | Very light warm grey | Hover states; inactive areas |
| `--rule` | Light grey border | Ruled lines; dividers; borders |
| `--muted` | Medium grey | Secondary text; metadata |
| `--red` | Cambridge red (~`#c0392b` or similar) | Marks; scores; primary CTA; errors |
| `--red-wash` | Very light red tint | Error backgrounds; "practise next" card |

### Semantic additions (new for ILAP)

| Token | Usage |
|-------|-------|
| `--success` | Correct answer indicators; earned marks |
| `--warning` | Medium confidence; "Late" badge; near deadline |
| `--brand` | Primary brand accent for non-marking elements (buttons, links) |
| `--gold` | Star icons; badge highlights |
| `--xp` | XP counter highlights |

**Design decision:** PaperTrail uses red as the primary accent (Cambridge red for mark annotations). ILAP retains this. For gamification and navigation elements where red would conflict with error semantics, a distinct brand blue is introduced. The two colours are never used interchangeably.

### Themes

| Theme | Description |
|-------|-------------|
| Light | Default; white/off-white backgrounds |
| Dark | Dark backgrounds; preserved contrast ratios |
| System | Follows OS setting |

---

## 3. Typography

**Basis:** PaperTrail uses a handwriting font for marks and scores (the "hand" class). Body text uses a system sans-serif. These are preserved.

### Type scale

| Use | Style | Size |
|-----|-------|------|
| Page title (h1) | Bold | 2.4rem–3rem |
| Section heading (h2) | Bold | 1.25rem |
| Card heading | Bold | 1rem |
| Body text | Regular | 1rem (16px) |
| Secondary text | Regular | 0.9375rem (15px) |
| Small / metadata | Regular | 0.875rem (14px) |
| Mark labels | Handwriting font | 1.05–1.15rem |
| Score (circled) | Handwriting font | 1.5rem–2.5rem |

### Math rendering

- Required for Maths notes, flashcards, questions, and answer input
- Library: **KaTeX** (preferred; faster than MathJax; smaller bundle; server-side render possible)
- Inline math: `$...$` syntax
- Display math: `$$...$$` syntax
- Math rendered in notes, summaries, flashcards, question text, mark scheme, results

### Handwriting font (preserved from PaperTrail)

- Used for: mark labels (M1 ✓, A0 ✗), circled score, rule adjustment annotations
- CSS class: `hand` (preserved)
- Must remain distinct from body text to preserve examiner visual identity

---

## 4. Spacing and layout

### Spacing scale

Base unit: 4px (0.25rem)

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight padding; badge padding |
| sm | 8px | Icon padding; compact list items |
| md | 16px | Standard padding; card gap |
| lg | 24px | Section spacing |
| xl | 32px | Page section gap |
| 2xl | 48px | Hero spacing |

### Layout grid

**Desktop:** Max content width 1280px; centred with auto margins.

**Page inner content:** Max width ~960px for reading comfort.

**Two-column layouts:**
- Dashboard: 2/3 main + 1/3 sidebar (or 2 equal columns)
- Practice Setup: single column wizard
- Results: 2 column side by side on desktop; stacked on mobile

### Content width

| Content type | Max width |
|-------------|-----------|
| Reading content (notes, summaries) | 720px |
| Form / wizard | 560px |
| Full-page data (reports, analytics) | 100% (capped at 1200px) |
| Practice session question | 680px |

---

## 5. Navigation patterns

### Desktop sidebar

- Fixed left sidebar, full height
- Width: 220–240px
- Current page highlighted with background colour
- Icon + label for each item
- Account/profile at bottom
- Collapses to icon-only at ≤1024px (optional)

### Mobile bottom tab bar

- Fixed bottom; full width
- 5 tabs for students; 4 for teachers
- Icon + short label
- Current tab highlighted with brand colour
- Safe area inset respected on iOS

### Breadcrumbs

- Used in Study (Subject → Chapter → Notes)
- Teacher analytics (Assignments → Assignment → Student)
- Max depth 3

---

## 6. Card components

### Metric card (KPI)

```
+------------------------+
| Label (small, muted)   |
| VALUE (large, bold)    |
| Sub-label (optional)   |
+------------------------+
```

Usage: Reports KPI row, dashboard stats

### Assignment card (student)

```
+----------------------------------+
| Subject · Chapter                |
| Teacher name                     |
| Q: 10  ⏱ 45 min  📅 Due Fri      |
|          [Start now]  [Late]     |
+----------------------------------+
```

Usage: Assignments tab, dashboard widget

### Practice history item

```
+----------------------------------+
| Quadratics         03/12/2026   |
| A-Level Maths P1              82% |
| ██████████████░░  Grade A       |
+----------------------------------+
```

Usage: History list, dashboard recent sessions

### Study chapter card

```
+----------------------------------+
| ⭐⭐☆  Chapter 2: Quadratics      |
| Last studied 3 days ago          |
| [Notes] [Flash cards]            |
+----------------------------------+
```

Usage: Study Hub

### Flash card

```
+----------------------------------+
|                                  |
|    What is the discriminant?     |
|                                  |
|       [Tap to flip]              |
+----------------------------------+
```

Front and back; flip animation on tap.

---

## 7. The marked script component (PT-10 preserved)

This is ILAP's signature component. It must be preserved exactly and enhanced.

```
+-----------------------------------------+---+
| M1 · Method, 1 mark: integrate correctly|   |
| 2x³ − 2x² + x (quoted from answer)     |M1✓|
| Correct integration with all terms.     |   |
|                      [I think wrong]   |   |
+-----------------------------------------+---+
| A1 · Accuracy, 1 mark: c = 4            |   |
| Nothing in your answer for this point   |A0✗|
| Constant of integration was not found.  |   |
|                      [I think wrong]   |   |
+-----------------------------------------+---+
```

- Left column: evidence (quoted working), mark description, reason, rule adjustments, challenge link
- Right column: mark label (handwriting font, red)
- Rule adjustments shown in red with "Rule check:" prefix
- Evidence in `<em>` italic when nothing was found

**Step-by-step solution (new in P1):** Collapsible section below the script showing full worked solution.

---

## 8. Assessment-specific components

### Progress rail

```
○ ● ● ○ 🚩 ● ● ○ ○ ●
1  2  3  4  5  6  7  8  9  10
```

- ● = answered; ○ = unanswered; 🚩 = flagged
- Clickable: navigates to that question
- Horizontal on desktop; can scroll horizontally on mobile

### Score display (circled examiner style — PT-11)

```
     ___
    /   \
   | 3/4 |
    \___/
```

CSS `.hand.circled` class; preserved from PaperTrail.

### Chapter star display

```
★ ★ ☆  Quadratics
```

- 0–3 filled stars
- Clicking shows how-to-earn-next-star tooltip

### Exam Ready ring

- Circular progress ring
- Percentage in centre
- Colour: green when >70%, amber 40–70%, muted <40%
- Never decreases

### Confidence indicator

```
⚠ Fairly confident — ask your teacher to check: [reading_issues text]
```

- Shown for medium and low confidence only
- Icon + text; not obtrusive but legible

### AI Insights card

```
+------------------------------------------+
| ✦ AI Insights                            |
|                                          |
| You correctly differentiated the        |
| polynomial and found both stationary    |
| points.                                  |
|                                          |
| ✓ Strengths:                            |
|   • Correct dy/dx = 3x² − 12x + 9      |
|                                          |
| ✗ To improve:                           |
|   • Remember to substitute x back       |
|                                          |
| → Next step: Revise Second Derivative   |
+------------------------------------------+
```

---

## 9. Forms

### Input fields

- Border: `--rule` at rest; `--ink` on focus; `--red` on error
- Border radius: 4px (subtle; not pill)
- Padding: 12px 16px
- Label above input (not floating)
- Error message below input in red

### Buttons

| Variant | Background | Text | Usage |
|---------|-----------|------|-------|
| Primary | `--ink` | `--paper` | Main CTA (Submit, Mark, Assign) |
| Danger | `--red` | `--paper` | Mark my answer, Fix mistakes |
| Secondary | transparent | `--ink` | Secondary actions; borders |
| Ghost | transparent | `--muted` | Tertiary; link-style |
| Disabled | opacity 40% | — | Invalid state |

Border radius: 6px. Padding: 12px 24px.

### Textareas

- Lined background (`.ruled` class — preserved from PaperTrail)
- Left padding for lined effect
- Right-aligned character counter below

---

## 10. Charts

### Score trend chart (PT-17)

- SVG polyline with dot markers (preserved from PaperTrail)
- Red line; white dots with red border
- Y-axis: 0–100%; gridlines at 0%, 50%, 100%
- Tooltip on hover showing score and date

### KPI cards

- Number (large, bold) + label (small, muted)
- Trend indicator (up/down arrow with %) for time-filtered views

### Bar / progress

- Horizontal progress bar for submission counts
- CSS fill; `--red` for completed; `--wash` for pending

---

## 11. Loading and empty states

### Loading states

| Component | Loading pattern |
|-----------|----------------|
| Dashboard widgets | Skeleton placeholders (grey animated blocks) |
| Question generation | "Generating practice questions…" full-page or modal |
| AI marking | "Marking your answers…" full-page |
| AI insights | Inline spinner + "Generating insights…" |
| Study content | Skeleton text blocks |

### Empty states

| Page | Empty state message |
|------|-------------------|
| Assignments (student) | "No assignments yet. When a teacher sets work, it will appear here." |
| History | "Complete a practice to start your history." |
| Reports | "Complete at least one practice to see your progress." |
| Bookmarks | "Bookmark any question or study material to find it here." |
| Students (teacher) | "Invite students to start tracking their progress." |

---

## 12. Responsive breakpoints

| Breakpoint | Min width | Layout |
|------------|-----------|--------|
| xs (mobile) | 0 | Full-width single column; bottom tab bar |
| sm | 480px | Wider single column |
| md | 768px | Two columns possible; sidebar starts |
| lg | 1024px | Full sidebar; two-column layouts |
| xl | 1280px | Max content width; centred |

### Key responsive transitions

| Component | Mobile | Desktop |
|-----------|--------|---------|
| Navigation | Bottom tab bar (5 tabs) | Left sidebar |
| Practice session | One question per screen | Multi-question scroll |
| Results | Stacked accordion | Side-by-side |
| Dashboard | Single column | 2-column widget grid |
| Study notes | Single column | Reading column centred |

---

## 13. Interaction states

| State | Visual treatment |
|-------|----------------|
| Hover | Subtle background change (`--wash`); cursor pointer |
| Focus | Outline: 2px `--brand`; outline-offset 2px |
| Active | Scale down slightly (transform: scale(0.98)) |
| Disabled | Opacity 40%; cursor not-allowed; no hover |
| Selected | Background `--wash`; border `--ink` |
| Error | Border red; error message below; red icon |
| Success | Brief animation (checkmark); no persistent colour change |

---

## 14. Accessibility requirements (ILAP-10)

**Target standard:** WCAG 2.1 Level AA

| Requirement | Implementation note |
|-------------|-------------------|
| Colour contrast | All text: minimum 4.5:1 against background |
| Keyboard navigation | All interactive elements reachable by keyboard |
| Focus indicators | Visible focus rings; never hidden |
| Screen reader | ARIA labels on icons and non-text content |
| Math content | KaTeX renders with MathML fallback for screen readers |
| Form labels | All inputs have associated labels (not placeholder-only) |
| Error messages | Linked to inputs via `aria-describedby` |
| Live regions | AI marking result announced via `aria-live` |
| Images | All images have meaningful alt text |
| Motion | Respects `prefers-reduced-motion` for animations |

---

## 15. Animation and motion

| Animation | Description | Timing |
|-----------|-------------|--------|
| Mark labels appear | Handwriting "ink in" effect (ink-in keyframe — preserved) | 120ms + 90ms stagger |
| Circled score | Draw animation on result | 300ms |
| Flash card flip | 3D card flip | 200ms |
| Badge awarded | Scale-in with glow | 400ms |
| XP gain | Counter increment animation | 500ms |
| Streak update | Flame icon pulse | 300ms |
| Skeleton → content | Fade in | 200ms |

**Motion reduction:** All animations conditional on `prefers-reduced-motion: no-preference`.

---

## 16. Design system evidence basis

| Decision | Evidence basis |
|----------|---------------|
| Red as primary mark colour | PaperTrail codebase (`--red` CSS variable; observed) |
| Circled examiner score | PaperTrail `MarkedScript.tsx` (observed) |
| Handwriting font for marks | PaperTrail CSS `.hand` class (observed) |
| Ruled paper background | PaperTrail CSS `.ruled` class (observed) |
| Left sidebar (desktop) | Thinka documentation description (DOCUMENTED) |
| Bottom tab bar (mobile) | Thinka documentation description (DOCUMENTED) |
| Card-based dashboard | Thinka documentation description (DOCUMENTED) |
| Flip animation for flashcards | Thinka documentation description (DOCUMENTED) |
| Colour palette hex values | ILAP original design decision (Thinka palette unknown — UNKNOWN) |
| Typography font stack | ILAP original design decision (Thinka font unknown — UNKNOWN) |
| Spacing scale | ILAP original design decision |
