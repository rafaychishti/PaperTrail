/** Cambridge mark types.
 *  M = method, A = accuracy (needs the method mark before it), B = independent. */
export type MarkType = "M" | "A" | "B";

export type MarkPoint = {
  id: string;
  type: MarkType;
  marks: number;
  description: string;
  dependsOn?: string[];
  followThrough?: boolean;
};

export type McqQuestion = {
  kind: "mcq";
  id: string;
  marks: 1;
  prompt: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  solution: string;
};

export type WrittenQuestion = {
  kind: "written";
  id: string;
  marks: number;
  prompt: string;
  scheme: MarkPoint[];
  solution: string;
  commonErrors?: string[];
};

export type Question = McqQuestion | WrittenQuestion;

export type Topic = {
  slug: string;
  title: string;
  section: string;
  blurb: string;
  notes: string; // Markdown with $maths$; "## " headings build the contents list
  summary: string[];
  cards: [front: string, back: string][];
  questions: Question[];
};

export type Subject = {
  slug: string;
  name: string;
  code: string;
  level: string;
  paper: string;
  blurb: string;
  icon: "maths" | "economics" | "computing";
  topics: Topic[];
};

export type PointResult = {
  id: string;
  type: MarkType;
  maxMarks: number;
  description: string;
  awarded: number;
  evidence: string;
  reason: string;
  adjustedByRules?: string;
};

export type MarkResult = {
  score: number;
  maxScore: number;
  points: PointResult[];
  summary: string;
  nextStep: string;
  confidence: "high" | "medium" | "low";
  readingIssues: string;
  ruleAdjustments: number;
  mode: "ai" | "self";
};

/** One finished question, as kept in the browser and (when signed in) in Supabase. */
export type Attempt = {
  id: string;
  questionId: string;
  subject: string; // subject slug, or "custom"
  topic: string; // topic slug, or "custom"
  kind: "mcq" | "written";
  mode: "auto" | "ai" | "self";
  score: number;
  maxScore: number;
  createdAt: string; // ISO
};
