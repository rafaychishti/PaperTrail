export type TutorContext = { label: string; text: string; starter: string };
const KEY = "papertrail.tutor-context";

/** Hands a question from a practice page to the tutor page, within this tab only. */
export function setTutorContext(c: TutorContext) {
  try { sessionStorage.setItem(KEY, JSON.stringify(c)); } catch { /* storage blocked: the tutor opens without it */ }
}
export function takeTutorContext(): TutorContext | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return raw ? (JSON.parse(raw) as TutorContext) : null;
  } catch {
    return null;
  }
}
