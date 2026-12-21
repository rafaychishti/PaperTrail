# Thinka — Unknowns and Gaps

This document records all inaccessible functionality, unresolved questions, and areas where the research is incomplete or based on inference rather than confirmed observation.

---

## Access limitations

### www.thinka.ai — HTTP 429 Rate Limiting

Every request to the main marketing website (www.thinka.ai) returned HTTP 429 (Too Many Requests) throughout this research session. Affected pages:

- https://www.thinka.ai/en-GB/teachers
- https://www.thinka.ai/en-GB/ (homepage)
- https://www.thinka.ai/en-US/schools
- https://www.thinka.ai/en-GB/pricing
- https://www.thinka.ai/en-SG/pricing
- https://www.thinka.ai/en-HK/reports/2025-26
- https://www.thinka.ai/en-GB/compare/private-tutoring
- https://www.thinka.ai/en-GB/compare/physics-and-maths-tutor
- https://www.thinka.ai/en-US/Upper-Secondary
- https://www.thinka.ai/en-US/study-notes

**Impact:** Marketing copy, navigation structure, pricing page wording, comparison pages, and content catalog pages not directly confirmed. This information was partially recovered via web search result snippets and third-party listings.

**Mitigation used:** Web search queries targeting thinka.ai returned official content in snippet form; App Store listings confirmed pricing. The docs.thinka.ai site was fully accessible and provided the most detailed product information.

---

### app.thinka.ai — Authentication required

The application itself requires a user account. No live product screenshots were obtained. All UX observations are based on official documentation descriptions.

**Impact:** Exact UI layout, colour palette, typography, component details, loading states, error states, empty states, and screen-to-screen transitions are UNKNOWN or only INFERRED.

**What would be needed:** A live Thinka account (free tier is available) would enable direct observation of the product.

---

### Documentation pages returning 404

The following documentation paths returned HTTP 404 and could not be accessed:

| URL attempted | Expected content |
|---------------|-----------------|
| /en-US/personal-parent/ | Parent guide |
| /en-US/school/teacher/ | School-specific teacher differences |
| /en-US/school/student/ | School-specific student differences |
| /en-US/school/admin/ | Alternative admin path tried |
| /en-US/personal-teacher/sign-in/ | Sign-in details |
| /en-US/personal-teacher/assignments/ | Assignment sub-page |

**Impact:** Parent experience details not confirmed. School-specific teacher/student differences (beyond what the main school teacher guide covers) not confirmed.

---

## Specific unknowns by area

### Product and pricing

| Unknown | Why it matters |
|---------|---------------|
| Exact free tier daily limit for AI questions | Important for designing free tier equivalent |
| School plan pricing tiers | Needed for institutional pricing design |
| Whether school plan has per-student pricing vs flat fee | Architecture decision |
| Free tier exact feature limits (beyond teacher-tool limits) | Free tier boundary design |

---

### Teacher experience

| Unknown | Why it matters |
|---------|---------------|
| Exact UI of assignment detail view | Cannot spec the teacher dashboard without screenshots |
| Teacher onboarding flow | First-time teacher setup not documented |
| How per-question mark override is implemented (inline edit vs modal) | UX interaction pattern |
| Export file format for class results | Integration planning |
| Whether teacher can annotate directly on student's handwritten work | Mark-up capability |
| PDF viewer for uploaded assignments | File handling detail |

---

### Student experience

| Unknown | Why it matters |
|---------|---------------|
| Exact empty states (no assignments, no history, no progress) | UX completeness |
| Onboarding flow exact screens and questions asked | Personalisation implementation |
| How "first week" experience differs from normal missions | New user journey |
| Exact league group formation algorithm | Fairness / technical implementation |
| Whether premium features are gated with a paywall interstitial or just silently unavailable | UX pattern |
| Video lessons mentioned in App Store (v3.19.1) — availability and scope | Whether video is still live feature |

---

### Assessment engine

| Unknown | Why it matters |
|---------|---------------|
| Exact AI model(s) used for marking | Implementation planning |
| Whether the AI sees the question paper image or only OCR-extracted text | OCR pipeline design |
| Partial credit handling for MCQ | Mark allocation detail |
| How mark scheme is provided for user-uploaded papers (extracted from document or supplied separately) | Custom paper flow |
| Latency of AI marking for written answers | Performance expectation |
| Whether there is a human-in-the-loop review for flagged/reported questions | Quality assurance design |
| How re-marking works when a question is reported | Workflow design |

---

### Design / UX

| Unknown | Why it matters |
|---------|---------------|
| Exact colour palette (hex values) | Visual design implementation |
| Typography / font stack | Design system |
| Exact sidebar width, breakpoints | Responsive layout |
| Animation / transition behaviour | Interaction quality |
| How flash cards animate (flip transition) | Implementation detail |
| AI Tutor chat loading state | UX pattern |
| Math rendering library used | Technical implementation |
| Tablet-specific layout | Responsive design |
| Accessibility implementation (WCAG level, ARIA use) | Compliance requirements |

---

### Gamification

| Unknown | Why it matters |
|---------|---------------|
| Exact badge artwork / icons | Visual implementation |
| Exact number of badges in the system | Gamification scope |
| League group size cap (stated "up to 20" — minimum unclear) | Algorithm design |
| Whether seasonal challenges are pre-scheduled or admin-triggered | Content management |
| Study buddy "nudge" message content and limits | Implementation |

---

### School administration

| Unknown | Why it matters |
|---------|---------------|
| Maximum number of students per school | Scaling boundary |
| Maximum number of classes | Scaling boundary |
| Whether admins can view individual student chat logs with AI Tutor | Privacy policy |
| Import file format for teacher/student bulk import | Data migration planning |
| Whether school can add custom curricula / question banks | Curriculum customisation scope |
| Single sign-on (SSO) / SAML support | Enterprise integration |

---

### Technical / platform

| Unknown | Why it matters |
|---------|---------------|
| Backend stack (server-side technology) | Architecture inspiration |
| Whether questions are stored and reused or generated fresh each time | Data model |
| How OCR is implemented (third-party API or in-house) | Technical planning |
| Data residency / GDPR compliance details | Regulatory |
| Whether the web app is a SPA, Next.js app, or other framework | Frontend architecture |
| API access for schools (integration with school MIS systems) | Enterprise integration |

---

## Assumptions made in this research

The following conclusions were marked INFERRED. They are reasonable assumptions based on context but should be verified before implementing equivalent features.

| Assumption | Basis | Risk if wrong |
|------------|-------|---------------|
| Thinka uses a third-party OCR API (not in-house) | Most edtech platforms use Tesseract or Google Vision | Implementation effort estimate could be wrong |
| Teacher mark override is inline (not a modal) | "Marks stay editable" language implies inline | UX design might differ |
| Thinka AI marking is calibrated against official rubrics via fine-tuning or RAG | Published rubric claims | Accuracy expectations may differ |
| Free tier AI question limit is per-day | "Limited daily auto-marking" language | Free tier boundary design |
| UK exam board coverage (AQA, Edexcel, OCR) is fully supported for A-Level | Web search snippet; not confirmed in accessed docs | Curriculum scope decisions |
| Professional exam support (CFA etc.) is US App Store specific | Only appeared in US App Store description | UK/global feature scope |

---

## What additional access would resolve key unknowns

| Resource needed | Unknowns it would resolve |
|----------------|--------------------------|
| Live Thinka free account | Actual UI, all empty states, onboarding flow, real colour/typography, gamification appearance |
| Thinka paid teacher account | Assignment creation UI, print editor, mark override interaction |
| School admin demo account | Admin console layout, class management UI, dashboard visualisations |
| www.thinka.ai (once rate limit resets) | Marketing copy, navigation structure, pricing page, comparison pages |
| Thinka support/sales contact | Exact pricing, school plan details, enterprise features, SSO |

---

## Phase 1.2 — Resolved gaps and new unknowns

### Gaps resolved (from Phase 1.1 validation)

| Gap | Resolution |
|-----|-----------|
| Student onboarding flow missing from USER_JOURNEYS.md | Journey 12 added — 5-step onboarding confirmed: role → curriculum → subjects → exam dates → "Your plan is ready" |
| Student fix mistakes post-results missing from USER_JOURNEYS.md | Journey 13 added — re-answer incorrect questions; +5 XP each; counts toward streak; stars unaffected |
| App Store version history features (video lessons, Highlight Notes, share via link) without TH IDs | TH-46, TH-47, TH-48 assigned; all three confirmed as live features in current app listing |
| Fix Mistakes not assigned a TH ID despite being a named release feature (v3.20.0) | TH-49 assigned |

### New unknowns identified in Phase 1.2

**Student onboarding:**

| Unknown | Why it matters |
|---------|---------------|
| Whether onboarding can be skipped entirely | Zero-friction entry vs full personalisation trade-off |
| Whether the full onboarding flow can be re-triggered after completion | Error recovery, curriculum change UX |
| Whether exam board (AQA, Edexcel, OCR etc.) is a discrete selection step within A-Level | Curriculum personalisation granularity for UK users |
| Sign-up method (email/password, Google OAuth, Apple Sign In, or other) | Authentication planning for PaperTrail equivalent |
| Whether "Your plan is ready" produces a visual plan artifact or is simply a transition screen | UX expectation and copy |

**Fix Mistakes workflow:**

| Unknown | Why it matters |
|---------|---------------|
| Whether re-attempts are AI-graded or auto-awarded XP on submission | XP awarding logic design |
| What happens when a "fix mistakes" question is answered incorrectly a second time | Failure state UX and XP handling |
| Whether "fix mistakes" is available on teacher-assigned work as well as self-created practices | Feature scope |
| Whether there is a cap on how many mistakes can be fixed in one session | Edge case handling |
| Whether +5 XP per mistake counts toward daily goal XP thresholds (Casual/Regular/Serious) | XP and streak interaction |

**App Store version history features:**

| Unknown | Why it matters |
|---------|---------------|
| Which subjects/chapters have video lessons (TH-46) | Content production scope |
| Whether video lessons (TH-46) are free or premium-only | Free tier boundary design |
| Whether Highlight Notes (TH-47) have a dedicated view separate from Bookmarks (TH-44) | Navigation and information architecture |
| Whether highlights can be annotated or tagged (TH-47) | Feature depth |
| Whether Share via Link (TH-48) requires the recipient to have a Thinka account | Sharing accessibility |
| Whether Share via Link (TH-48) also works for student-originated self-created practices | Student sharing use case |
| Language test modes (v3.15.1) — scope and current status | Potential unassigned TH feature |
