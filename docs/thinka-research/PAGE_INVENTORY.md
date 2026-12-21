# Thinka — Page Inventory

All accessible or documented pages, routes and navigation destinations.

**Evidence classification key:**  
- DOCUMENTED = described in official docs  
- INFERRED = derived from navigation context  
- UNKNOWN = suspected but not confirmed

---

## Public marketing site (www.thinka.ai)

| Page | URL pattern | Status | Evidence |
|------|-------------|--------|----------|
| Homepage | /en-GB, /en-US, /en-HK, /en-SG | INFERRED (rate limited) | Web search |
| Teachers page | /en-GB/teachers | INFERRED | Web search |
| Schools page | /en-GB/schools, /en-US/schools, /en-SG/schools | INFERRED | Web search |
| Pricing | /en-GB/pricing, /en-US/pricing, /en-SG/pricing, /en-HK/pricing | INFERRED | Web search |
| Study notes (free public) | /en-US/study-notes | INFERRED | Web search |
| Upper secondary notes | /en-US/Upper-Secondary | INFERRED | Web search |
| Primary school notes | /en-US/Primary-School | INFERRED | Web search |
| Elementary school notes | /en-US/Elementary-School | INFERRED | Web search |
| Compare pages | /en-GB/compare/private-tutoring, /en-GB/compare/physics-and-maths-tutor | INFERRED | Web search |
| Impact report | /en-HK/reports/2025-26, /en-SG/reports/2025-26 | INFERRED | Web search |
| App download | thinka.ai/download | DOCUMENTED | docs more/ |

**Note:** All www.thinka.ai URLs returned HTTP 429 during this research session. Content above is recovered from web search result snippets and cannot be treated as fully OBSERVED.

---

## Documentation site (docs.thinka.ai)

### Top-level structure

| Section | URL | Evidence |
|---------|-----|----------|
| Overview / index | /en-US/ | DOCUMENTED |
| Personal — Teacher Guide | /en-US/personal-teacher/ | DOCUMENTED |
| Personal — Student Guide | /en-US/personal-student/ | DOCUMENTED |
| Personal — Parent Guide | /en-US/personal-parent/ | DOCUMENTED (linked); 404 when accessed directly |
| School — Admin/Owner Guide | /en-US/admin/ | DOCUMENTED |
| School — Teacher Guide | /en-US/teacher/ | DOCUMENTED |
| School — Student Guide | /en-US/school/student/ | 404 when accessed directly |
| Workspaces / Custom Domain / Install | /en-US/more/ | DOCUMENTED |
| Account — Delete your account | /en-US/account/ | DOCUMENTED (linked) |

### Personal teacher guide sub-sections (from sidebar navigation)

| Section | Description |
|---------|-------------|
| Sign in & teacher home | Authentication and landing page |
| Managing students | Invite/manage individual students |
| Organizing classes | Class creation and management |
| Creating assignments | Three creation methods |
| Paper-based workflow | Print → scan → OCR workflow |
| Print editor functionality | Rich text editor for paper layout |
| Reviewing and grading submissions | Submission review and manual mark overrides |
| Class board with goals/awards | Gamification for teacher's class |
| Copying existing papers | Similarity-based paper generation |
| Generating answer keys | AI-generated answer keys |
| Marking paper tests | Batch OCR marking of paper tests |
| Tool history and usage limits | Usage tracking and monthly limits |
| AI Assistant | Conversational assistant for teachers |
| Mobile teaching access | App-based teacher features |

### School teacher guide sub-sections (13 sections)

Same 13 sections as personal teacher guide but within the school workspace context. Covers assignment creation, submission tracking, paper workflow, print editor, class/student reports, class board, copy a paper, answer key, mark papers, history, AI assistant.

---

## Application (app.thinka.ai) — Student

| Page / Destination | Navigation route | Evidence |
|-------------------|-----------------|----------|
| Practice Home (dashboard) | Sidebar: Home / Practice | DOCUMENTED |
| Assignments | Sidebar: Assignments | DOCUMENTED |
| History | Sidebar: History | DOCUMENTED |
| Study | Sidebar: Study | DOCUMENTED |
| AI Tutor | Sidebar: AI Tutor | DOCUMENTED |
| Bookmarks | Sidebar: Bookmarks | DOCUMENTED |
| Reports | Sidebar: Reports | DOCUMENTED |
| Profile | Sidebar: Profile | DOCUMENTED |
| Create Practice flow | "+ Create practice" button | DOCUMENTED |
| Practice session | After creating/starting practice | DOCUMENTED |
| Practice results | After submitting practice | DOCUMENTED |
| Study Notes (chapter) | Study → chapter → Notes tab | DOCUMENTED |
| Study Summaries (chapter) | Study → chapter → Summaries tab | DOCUMENTED |
| Study Flash Cards (chapter) | Study → chapter → Flash Cards tab | DOCUMENTED |
| Flash Card session | Flash Cards → start session | DOCUMENTED |
| AI Tutor chat | Tutor sidebar item | DOCUMENTED |
| Reports overview | Reports sidebar item | DOCUMENTED |
| Reports subject drill-down | Reports → tap subject | DOCUMENTED |
| Profile — badges | Profile → badges section | DOCUMENTED |
| Profile — levels | Profile → Levels tab | DOCUMENTED |
| Profile — privacy settings | Profile → Privacy | DOCUMENTED |
| Profile — friends & sharing | Profile → Friends & sharing | DOCUMENTED |
| Weekly league view | Practice home → league tile | DOCUMENTED |
| Class board | Practice home → My class tab (if teacher enabled) | DOCUMENTED |
| Study buddy view | Profile → Friends & sharing → Study buddies | DOCUMENTED |

---

## Application (app.thinka.ai) — Teacher sidebar navigation

| Page / Destination | Navigation route | Evidence |
|-------------------|-----------------|----------|
| Teacher Home | Home | DOCUMENTED |
| AI Assistant | AI Assistant | DOCUMENTED |
| Assignments | Assignments | DOCUMENTED |
| Bookmarks | Bookmarks | DOCUMENTED |
| Students | Students | DOCUMENTED |
| Classes | Classes | DOCUMENTED |
| Assignment detail | Assignments → select assignment | DOCUMENTED |
| Mark papers tool | (tool panel) | DOCUMENTED |
| Copy a paper tool | (tool panel) | DOCUMENTED |
| Answer key tool | (tool panel) | DOCUMENTED |
| Print paper editor | (after creating/selecting assignment) | DOCUMENTED |
| History | History button | DOCUMENTED |

---

## Application — School admin console

| Page / Destination | Navigation route | Evidence |
|-------------------|-----------------|----------|
| Admin Dashboard | Manage school → Dashboard | DOCUMENTED |
| Manage Users | Manage school → Manage Users | DOCUMENTED |
| School Profile | Manage school → School Profile | DOCUMENTED |
| Dashboard — By Assignment view | Dashboard → By Assignment tab | DOCUMENTED |
| Dashboard — By Teacher view | Dashboard → By Teacher tab | DOCUMENTED |
| Dashboard — By Class view | Dashboard → By Class tab | DOCUMENTED |
| Dashboard — By Student view | Dashboard → By Student tab | DOCUMENTED |
| Teacher detail report | Dashboard → By Teacher → row | DOCUMENTED |
| Class detail report | Dashboard → By Class → row | DOCUMENTED |
| Student detail report | Dashboard → By Student → row | DOCUMENTED |

---

## Mobile navigation (bottom tab bar — student)

| Tab | Content |
|-----|---------|
| Practice | Practice home / dashboard |
| Study | Study library (notes, summaries, flash cards) |
| AI Tutor | Conversational AI tutor |
| Reports | Progress analytics |
| Profile | Badges, streak, privacy, settings |

**Evidence:** DOCUMENTED (student guide)

---

## Sign-in entry points

| URL | Purpose |
|-----|---------|
| https://app.thinka.ai | Personal account sign-in |
| https://<school>.app.thinka.ai | School-branded sign-in |

**Evidence:** DOCUMENTED (docs overview, more/ page)
