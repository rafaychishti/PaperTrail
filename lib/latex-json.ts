/** Models sometimes under-escape LaTeX in JSON, so "\frac" arrives as a form feed
 *  followed by "rac". Those control characters never belong in a question, so put
 *  the backslash back. Newlines are left alone because they are legitimate. */
export function repairLatex(text: string): string {
  return text
    .replace(/\f/g, "\\f")
    .replace(/\x08/g, "\\b")
    .replace(/\t(?=[a-z])/g, "\\t")
    .replace(/\r(?=[a-z])/g, "\\r");
}

export function parseLooseJson(text: string): unknown {
  const cleaned = text.replace(/```(?:json)?/gi, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("No JSON object found.");
  const body = cleaned.slice(start, end + 1);
  try {
    return JSON.parse(body);
  } catch {
    // Double any backslash that doesn't start a valid JSON escape, e.g. "\sin" or "\(".
    return JSON.parse(body.replace(/\\(?!["\\/bfnrtu])/g, "\\\\"));
  }
}
