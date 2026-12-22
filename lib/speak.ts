const WORDS: [RegExp, string][] = [
  [/\\pm/g, " plus or minus "], [/\\times/g, " times "], [/\\div/g, " divided by "], [/\\cdot/g, " times "],
  [/\\(?:leq?|leqslant)(?![a-z])/g, " less than or equal to "], [/\\(?:geq?|geqslant)(?![a-z])/g, " greater than or equal to "], [/\\neq?(?![a-z])/g, " not equal to "],
  [/</g, " less than "], [/>/g, " greater than "], [/=/g, " equals "], [/\+/g, " plus "], [/-/g, " minus "],
  [/\\int/g, " the integral of "], [/\\infty/g, " infinity "], [/\\in(?![a-z])/g, " in "], [/\\mathbb\{R\}/g, " the real numbers "], [/\\Rightarrow/g, " so "],
  [/\^\{?\\circ\}?/g, " degrees "], [/\^\{?2\}?(?!\d)/g, " squared "], [/\^\{?3\}?(?!\d)/g, " cubed "], [/\^/g, " to the power "], [/_/g, " sub "],
];

function latexToWords(tex: string): string {
  let s = tex.replace(/\\[dt]frac/g, "\\frac").replace(/\\(?:left|right|displaystyle|text)(?![a-z])/g, "").replace(/\\[,;! ]/g, " ");
  for (let i = 0; i < 6; i++) {
    s = s
      .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, " ($1) over ($2) ")
      .replace(/\\sqrt\{([^{}]*)\}/g, " the square root of ($1) ")
      .replace(/\\binom\{([^{}]*)\}\{([^{}]*)\}/g, " $1 choose $2 ")
      .replace(/\^\{([^{}]+)\}/g, (whole, inner: string) => (/^(2|3|\\circ)$/.test(inner) ? whole : ` to the power (${inner}) `));
  }
  for (const [pattern, word] of WORDS) s = s.replace(pattern, word);
  return s.replace(/\\([a-zA-Z]+)/g, " $1 ").replace(/[{}\\]/g, " ");
}

/** Plain words for a label with $maths$ in it. Browsers leave typeset maths out of
 *  a button's name, so without this a screen reader would only hear "A.". */
export const speak = (text: string) =>
  text.replace(/\\\$/g, "§").replace(/\$([^$]+)\$/g, (_, tex: string) => latexToWords(tex)).replace(/§/g, "$").replace(/[*`]/g, "").replace(/(^|\s)\(\s*([\w.]+)\s*\)/g, "$1$2").replace(/\s+/g, " ").trim();
