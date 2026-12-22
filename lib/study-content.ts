// Static Cambridge A-Level Mathematics 9709 study content.
// Notes, summaries, and flashcards for all 8 Pure Mathematics 1 chapters.

export type Flashcard = {
  id: string;
  front: string;
  back: string;
};

export type ChapterContent = {
  slug: string;
  number: number;
  name: string;
  description: string;
  readingTime: string;
  notes: string;    // Markdown
  summary: string;  // Markdown (condensed)
  flashcards: Flashcard[];
};

export type SubjectContent = {
  code: string;
  slug: string;
  name: string;
  examBoard: string;
  level: string;
  description: string;
  chapters: ChapterContent[];
};

export const STUDY_SUBJECTS: SubjectContent[] = [
  {
    code: "9709",
    slug: "mathematics-9709",
    name: "Mathematics",
    examBoard: "Cambridge International AS & A Level",
    level: "A Level",
    description: "Cambridge A-Level Mathematics 9709 — Pure Mathematics 1. Covers algebra, functions, coordinate geometry, trigonometry, differentiation and integration.",
    chapters: [
      {
        slug: "quadratics",
        number: 1,
        name: "Quadratics",
        description: "Completing the square, discriminant, and roots of quadratic equations.",
        readingTime: "8 min",
        notes: `## Quadratic Expressions

A **quadratic expression** has the form $ax^2 + bx + c$ where $a \\neq 0$.

### Completing the Square

Every quadratic $ax^2 + bx + c$ can be written as $a(x + p)^2 + q$.

**Method:**
1. Factor out $a$ from the $x^2$ and $x$ terms: $a\\left(x^2 + \\frac{b}{a}x\\right) + c$
2. Complete the square inside: $a\\left(x + \\frac{b}{2a}\\right)^2 - a\\cdot\\frac{b^2}{4a^2} + c$
3. Simplify: $a\\left(x + \\frac{b}{2a}\\right)^2 + c - \\frac{b^2}{4a}$

**Example:** $2x^2 - 12x + 7$
$$2(x^2 - 6x) + 7 = 2(x-3)^2 - 18 + 7 = 2(x-3)^2 - 11$$

The vertex (turning point) is at $(3, -11)$.

### The Discriminant

For $ax^2 + bx + c = 0$, the **discriminant** is $\\Delta = b^2 - 4ac$.

| Discriminant | Number of real roots | Nature |
|---|---|---|
| $\\Delta > 0$ | 2 distinct real roots | Graph crosses x-axis twice |
| $\\Delta = 0$ | 1 repeated root | Graph touches x-axis |
| $\\Delta < 0$ | No real roots | Graph doesn't cross x-axis |

### Solving Quadratics

**Three methods:**
1. **Factorising:** $x^2 - 5x + 6 = (x-2)(x-3) = 0 \\Rightarrow x = 2$ or $x = 3$
2. **Completing the square:** Solve after writing as $a(x+p)^2 + q = 0$
3. **Quadratic formula:** $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$

### Quadratic Inequalities

Sketch the parabola, then read off the solution:
- $ax^2 + bx + c > 0$: values of $x$ where curve is **above** x-axis
- $ax^2 + bx + c < 0$: values of $x$ where curve is **below** x-axis

**Example:** Solve $x^2 - 5x + 6 < 0$
Roots: $x = 2$ and $x = 3$. Since $a > 0$ (opens upward), curve is below x-axis **between** roots.
Solution: $2 < x < 3$.

### Disguised Quadratics

Equations like $x^4 - 5x^2 + 6 = 0$ are quadratic in $x^2$. Substitute $u = x^2$:
$$u^2 - 5u + 6 = 0 \\Rightarrow (u-2)(u-3) = 0 \\Rightarrow u = 2 \\text{ or } u = 3$$
$$\\therefore x = \\pm\\sqrt{2} \\text{ or } x = \\pm\\sqrt{3}$$
`,
        summary: `## Quadratics — Key Facts

**Completing the square:** $ax^2 + bx + c = a(x + \\tfrac{b}{2a})^2 + c - \\tfrac{b^2}{4a}$

**Vertex** of $a(x-h)^2 + k$ is at $(h,\\,k)$. Minimum if $a > 0$, maximum if $a < 0$.

**Discriminant** $\\Delta = b^2 - 4ac$:
- $\\Delta > 0$ → 2 real roots
- $\\Delta = 0$ → repeated root
- $\\Delta < 0$ → no real roots

**Quadratic formula:** $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$

**Inequalities:** Sketch the curve; solution is where curve is above/below x-axis.

**Key exam tips:**
- Always check whether the question asks for exact or decimal answers
- For $\\Delta < 0$ proofs: show $b^2 - 4ac < 0$ using algebra
- Disguised quadratics: substitute $u = x^n$ to reduce to standard form
`,
        flashcards: [
          { id: "q1-1", front: "What is the completed-square form of $ax^2 + bx + c$?", back: "$a\\left(x + \\dfrac{b}{2a}\\right)^2 + c - \\dfrac{b^2}{4a}$" },
          { id: "q1-2", front: "What does a discriminant of zero mean?", back: "The quadratic has exactly one repeated root; the parabola touches but does not cross the x-axis." },
          { id: "q1-3", front: "State the quadratic formula.", back: "$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$" },
          { id: "q1-4", front: "Complete the square for $2x^2 - 12x + 7$.", back: "$2(x-3)^2 - 11$. Vertex at $(3, -11)$." },
          { id: "q1-5", front: "How do you solve $x^2 - 5x + 6 < 0$?", back: "Roots are $x=2$ and $x=3$. Since $a>0$, curve opens upward → below x-axis between roots. Solution: $2 < x < 3$." },
          { id: "q1-6", front: "What substitution turns $x^4 - 5x^2 + 6 = 0$ into a quadratic?", back: "Let $u = x^2$. Then $u^2 - 5u + 6 = 0$, giving $u=2$ or $u=3$, so $x = \\pm\\sqrt{2}$ or $x = \\pm\\sqrt{3}$." },
          { id: "q1-7", front: "For $f(x) = a(x-h)^2 + k$ with $a > 0$, what is the minimum value and where does it occur?", back: "Minimum value is $k$, occurring at $x = h$." },
        ],
      },
      {
        slug: "functions",
        number: 2,
        name: "Functions",
        description: "Domain, range, inverse and composite functions.",
        readingTime: "10 min",
        notes: `## Functions

A **function** $f$ maps each input from the domain to exactly one output in the range.

### Domain and Range

- **Domain:** the set of valid input values (usually stated in the question or implied by context)
- **Range:** the set of output values $f$ actually takes

For $f(x) = \\dfrac{1}{x-2}$, domain is $x \\neq 2$; range is $f(x) \\neq 0$.

**Finding the range:** substitute $y = f(x)$, rearrange to express $x$ in terms of $y$, and determine what values of $y$ are achievable.

### Composite Functions

$fg(x)$ means "apply $g$ first, then $f$ to the result":
$$fg(x) = f(g(x))$$

Order matters: $fg \\neq gf$ in general.

**Example:** If $f(x) = 2x+1$ and $g(x) = x^2$, then:
$$fg(x) = f(x^2) = 2x^2 + 1$$
$$gf(x) = g(2x+1) = (2x+1)^2$$

### Inverse Functions

$f^{-1}$ is the inverse: $f^{-1}(f(x)) = x$.

**Conditions for an inverse to exist:** $f$ must be **one-to-one** (each output comes from exactly one input).

**Method to find $f^{-1}$:**
1. Write $y = f(x)$
2. Rearrange to express $x$ in terms of $y$
3. Replace $y$ with $x$ (and $x$ with $f^{-1}(x)$)

**Example:** $f(x) = 3x - 4$, $x \\in \\mathbb{R}$
$$y = 3x-4 \\Rightarrow x = \\frac{y+4}{3} \\Rightarrow f^{-1}(x) = \\frac{x+4}{3}$$

**Key facts:**
- Domain of $f^{-1}$ = Range of $f$
- Range of $f^{-1}$ = Domain of $f$
- Graph of $f^{-1}$ is the reflection of graph of $f$ in $y = x$

### Modulus Function

$|x|$ gives the non-negative value of $x$:
$$|x| = \\begin{cases} x & \\text{if } x \\geq 0 \\\\ -x & \\text{if } x < 0 \\end{cases}$$

To solve $|f(x)| = k$ (where $k > 0$): solve $f(x) = k$ and $f(x) = -k$.

To sketch $y = |f(x)|$: reflect any part of $y = f(x)$ that is below the x-axis in the x-axis.

### Piecewise Functions

A function defined differently on separate intervals:
$$f(x) = \\begin{cases} x^2 & 0 \\leq x < 2 \\\\ 4x - 4 & x \\geq 2 \\end{cases}$$
`,
        summary: `## Functions — Key Facts

**Function:** maps each input to exactly one output.

**Composite $fg(x)$:** apply $g$ first, then $f$. Order matters.

**Inverse $f^{-1}$:** exists only when $f$ is one-to-one.
- Domain of $f^{-1}$ = Range of $f$
- Graph of $f^{-1}$ is reflection of $f$ in $y = x$

**Finding $f^{-1}$:** write $y = f(x)$, rearrange for $x$, swap $x \\leftrightarrow y$.

**Modulus $|f(x)|$:** reflect any part below x-axis into positive region.

**Exam tips:**
- State domain and range explicitly when asked
- For one-to-one, check using horizontal line test
- $f f^{-1}(x) = f^{-1}f(x) = x$ always
`,
        flashcards: [
          { id: "q2-1", front: "What is the domain of $f(x) = \\sqrt{x-3}$?", back: "$x \\geq 3$ (expression under square root must be non-negative)." },
          { id: "q2-2", front: "If $f(x) = 2x+1$ and $g(x) = x^2$, find $fg(x)$.", back: "$fg(x) = f(g(x)) = f(x^2) = 2x^2 + 1$" },
          { id: "q2-3", front: "What condition must $f$ satisfy for $f^{-1}$ to exist?", back: "$f$ must be one-to-one (injective) — each output value comes from exactly one input." },
          { id: "q2-4", front: "Find $f^{-1}(x)$ where $f(x) = 3x - 4$.", back: "$y = 3x-4 \\Rightarrow x = \\frac{y+4}{3}$, so $f^{-1}(x) = \\frac{x+4}{3}$." },
          { id: "q2-5", front: "What is the relationship between the graphs of $f$ and $f^{-1}$?", back: "They are reflections of each other in the line $y = x$." },
          { id: "q2-6", front: "How do you solve $|2x - 3| = 5$?", back: "$2x - 3 = 5 \\Rightarrow x = 4$, or $2x - 3 = -5 \\Rightarrow x = -1$." },
          { id: "q2-7", front: "What is the domain of $f^{-1}$ in terms of $f$?", back: "Domain of $f^{-1}$ equals the range of $f$." },
        ],
      },
      {
        slug: "coordinate-geometry",
        number: 3,
        name: "Coordinate geometry",
        description: "Lines, distances, midpoints, perpendicular bisectors, and circle equations.",
        readingTime: "10 min",
        notes: `## Coordinate Geometry

### Straight Lines

**Gradient:** $m = \\dfrac{y_2 - y_1}{x_2 - x_1}$

**Equation of a line:**
- Slope-intercept: $y = mx + c$
- Point-slope: $y - y_1 = m(x - x_1)$
- General: $ax + by + c = 0$

**Parallel lines** have the same gradient.

**Perpendicular lines:** if gradients are $m_1$ and $m_2$, then $m_1 m_2 = -1$.

**Midpoint** of $(x_1, y_1)$ and $(x_2, y_2)$: $\\left(\\dfrac{x_1+x_2}{2}, \\dfrac{y_1+y_2}{2}\\right)$

**Distance:** $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$

**Perpendicular bisector** of a line segment: passes through the midpoint, perpendicular to the segment.

### Circles

**Standard form:** $(x-a)^2 + (y-b)^2 = r^2$ — centre $(a,b)$, radius $r$.

**General form:** $x^2 + y^2 + 2gx + 2fy + c = 0$ — centre $(-g, -f)$, radius $\\sqrt{g^2 + f^2 - c}$.

**Converting:** Complete the square in both $x$ and $y$.

### Circle Theorems (useful for exam)

- Tangent to a circle is perpendicular to the radius at the point of tangency
- Angle in a semicircle is 90°
- Perpendicular from centre to chord bisects the chord

**To find where a line meets a circle:** substitute the line equation into the circle equation, solve the resulting quadratic.

**Number of intersections:**
- $\\Delta > 0$: line intersects circle at 2 points
- $\\Delta = 0$: line is tangent (1 point)
- $\\Delta < 0$: line doesn't intersect
`,
        summary: `## Coordinate Geometry — Key Facts

**Gradient:** $m = \\frac{y_2-y_1}{x_2-x_1}$

**Perpendicular:** $m_1 m_2 = -1$

**Midpoint:** $\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$

**Distance:** $d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$

**Circle:** $(x-a)^2 + (y-b)^2 = r^2$, centre $(a,b)$, radius $r$.

**General circle:** $x^2 + y^2 + 2gx + 2fy + c = 0$, centre $(-g,-f)$, radius $\\sqrt{g^2+f^2-c}$.

**Tangent:** perpendicular to radius at the tangent point.

**Exam tips:**
- Complete the square to find centre and radius from general form
- Use discriminant to test tangency
- Perpendicular bisector always passes through centre of a circle through two points
`,
        flashcards: [
          { id: "q3-1", front: "What is the gradient of the line through $(1, 2)$ and $(4, 8)$?", back: "$m = \\frac{8-2}{4-1} = \\frac{6}{3} = 2$" },
          { id: "q3-2", front: "If a line has gradient 3, what is the gradient of a perpendicular line?", back: "$-\\frac{1}{3}$ (product of perpendicular gradients is $-1$)." },
          { id: "q3-3", front: "Find the midpoint of $(2, -1)$ and $(6, 5)$.", back: "$\\left(\\frac{2+6}{2}, \\frac{-1+5}{2}\\right) = (4, 2)$" },
          { id: "q3-4", front: "Write the equation of the circle with centre $(3, -1)$ and radius $5$.", back: "$(x-3)^2 + (y+1)^2 = 25$" },
          { id: "q3-5", front: "Find the centre and radius of $x^2 + y^2 - 6x + 4y - 3 = 0$.", back: "Complete the square: $(x-3)^2 + (y+2)^2 = 16$. Centre $(3, -2)$, radius $4$." },
          { id: "q3-6", front: "What is the relationship between a tangent and the radius at the tangent point?", back: "They are perpendicular (at right angles)." },
          { id: "q3-7", front: "A line meets a circle with discriminant $\\Delta = 0$. What does this mean?", back: "The line is a tangent to the circle — it touches at exactly one point." },
        ],
      },
      {
        slug: "circular-measure",
        number: 4,
        name: "Circular measure",
        description: "Radians, arc length, and sector area.",
        readingTime: "7 min",
        notes: `## Circular Measure

### Radians

The **radian** is defined so that an arc of length $r$ subtends an angle of 1 radian at the centre.

**Conversion:**
$$\\pi \\text{ radians} = 180°$$
$$1 \\text{ radian} = \\frac{180°}{\\pi} \\approx 57.3°$$

| Degrees | Radians |
|---|---|
| $30°$ | $\\dfrac{\\pi}{6}$ |
| $45°$ | $\\dfrac{\\pi}{4}$ |
| $60°$ | $\\dfrac{\\pi}{3}$ |
| $90°$ | $\\dfrac{\\pi}{2}$ |
| $180°$ | $\\pi$ |
| $360°$ | $2\\pi$ |

### Arc Length

For a circle of radius $r$ and central angle $\\theta$ (in radians):
$$s = r\\theta$$

### Sector Area

$$A_{\\text{sector}} = \\frac{1}{2}r^2\\theta$$

**Mnemonic:** both formulas have $r$ and $\\theta$. Arc length is linear ($r\\theta$), area is quadratic ($\\frac{1}{2}r^2\\theta$).

### Segment Area

A **segment** is the region between a chord and an arc.

$$A_{\\text{segment}} = A_{\\text{sector}} - A_{\\text{triangle}} = \\frac{1}{2}r^2\\theta - \\frac{1}{2}r^2\\sin\\theta = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$$

### Perimeter of a Sector

$$P = 2r + s = 2r + r\\theta = r(2 + \\theta)$$
`,
        summary: `## Circular Measure — Key Facts

**Radians:** $180° = \\pi$ rad. Multiply degrees by $\\frac{\\pi}{180}$ to convert.

**Arc length:** $s = r\\theta$ ($\\theta$ in radians)

**Sector area:** $A = \\frac{1}{2}r^2\\theta$

**Segment area:** $A = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$

**Sector perimeter:** $P = r(2 + \\theta)$

**Exam tips:**
- Always check the question is in radians before substituting
- Segment = Sector − Triangle
- For the triangle part: $A = \\frac{1}{2}r^2\\sin\\theta$
`,
        flashcards: [
          { id: "q4-1", front: "Convert $60°$ to radians.", back: "$60 \\times \\frac{\\pi}{180} = \\frac{\\pi}{3}$ radians." },
          { id: "q4-2", front: "Find the arc length of a sector with radius $5$ cm and angle $\\frac{\\pi}{3}$ rad.", back: "$s = r\\theta = 5 \\times \\frac{\\pi}{3} = \\frac{5\\pi}{3}$ cm." },
          { id: "q4-3", front: "What is the formula for the area of a sector?", back: "$A = \\frac{1}{2}r^2\\theta$ (with $\\theta$ in radians)." },
          { id: "q4-4", front: "Find the area of a segment with $r = 6$ and $\\theta = \\frac{\\pi}{3}$.", back: "$A = \\frac{1}{2}(36)\\left(\\frac{\\pi}{3} - \\sin\\frac{\\pi}{3}\\right) = 18\\left(\\frac{\\pi}{3} - \\frac{\\sqrt{3}}{2}\\right)$" },
          { id: "q4-5", front: "What is the perimeter of a sector with radius $r$ and angle $\\theta$?", back: "$P = 2r + r\\theta = r(2+\\theta)$" },
          { id: "q4-6", front: "Convert $\\frac{3\\pi}{4}$ radians to degrees.", back: "$\\frac{3\\pi}{4} \\times \\frac{180}{\\pi} = 135°$" },
        ],
      },
      {
        slug: "trigonometry",
        number: 5,
        name: "Trigonometry",
        description: "Solving equations, identities, and graphs of trigonometric functions.",
        readingTime: "12 min",
        notes: `## Trigonometry

### CAST Diagram

The CAST diagram shows in which quadrants each trig ratio is positive:

- **C**osine: 4th quadrant ($270°$–$360°$)
- **A**ll: 1st quadrant ($0°$–$90°$)
- **S**ine: 2nd quadrant ($90°$–$180°$)
- **T**angent: 3rd quadrant ($180°$–$270°$)

### Exact Values

| Angle | $\\sin$ | $\\cos$ | $\\tan$ |
|---|---|---|---|
| $0°$ | $0$ | $1$ | $0$ |
| $30°$ ($\\pi/6$) | $\\frac{1}{2}$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{1}{\\sqrt{3}}$ |
| $45°$ ($\\pi/4$) | $\\frac{\\sqrt{2}}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $1$ |
| $60°$ ($\\pi/3$) | $\\frac{\\sqrt{3}}{2}$ | $\\frac{1}{2}$ | $\\sqrt{3}$ |
| $90°$ ($\\pi/2$) | $1$ | $0$ | undefined |

### Pythagorean Identity

$$\\sin^2\\theta + \\cos^2\\theta = 1$$

Useful rearrangements:
- $\\sin^2\\theta = 1 - \\cos^2\\theta$
- $\\cos^2\\theta = 1 - \\sin^2\\theta$

Dividing by $\\cos^2\\theta$: $\\tan^2\\theta + 1 = \\sec^2\\theta$

### Solving Trig Equations

**Method:** solve in the principal range, then find all solutions in the given interval.

**Example:** Solve $\\sin x = 0.5$ for $0 \\leq x \\leq 360°$.

Principal value: $x = 30°$ (from calculator/exact values)

Sine is positive in Q1 and Q2:
- Q1: $x = 30°$
- Q2: $x = 180° - 30° = 150°$

**Solutions:** $x = 30°$ or $150°$.

**Example:** Solve $\\tan x = -1$ for $0 \\leq x \\leq 2\\pi$.

Tangent is negative in Q2 and Q4.
Principal reference angle: $\\frac{\\pi}{4}$
- Q2: $x = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$
- Q4: $x = 2\\pi - \\frac{\\pi}{4} = \\frac{7\\pi}{4}$

### Graphs

$y = \\sin x$: period $360°$, amplitude $1$, passes through $(0,0)$

$y = \\cos x$: period $360°$, amplitude $1$, starts at $(0,1)$

$y = \\tan x$: period $180°$, asymptotes at $x = 90° + 180°n$

**Transformations:**
- $y = a\\sin(bx + c) + d$: amplitude $|a|$, period $\\frac{360°}{b}$, phase shift $-\\frac{c}{b}$, vertical shift $d$
`,
        summary: `## Trigonometry — Key Facts

**CAST:** All positive in Q1; Sine in Q2; Tan in Q3; Cos in Q4.

**Identity:** $\\sin^2\\theta + \\cos^2\\theta = 1 \\Rightarrow \\tan^2\\theta + 1 = \\sec^2\\theta$

**Key exact values:** $\\sin 30° = \\cos 60° = \\frac{1}{2}$, $\\sin 45° = \\cos 45° = \\frac{\\sqrt{2}}{2}$, $\\sin 60° = \\cos 30° = \\frac{\\sqrt{3}}{2}$

**Solving:** find principal value → use CAST to find all solutions in interval.

**Period:** $\\sin$ and $\\cos$ period $360°$; $\\tan$ period $180°$.

**Exam tips:**
- In Q2: $\\theta = 180° - \\alpha$. In Q3: $\\theta = 180° + \\alpha$. In Q4: $\\theta = 360° - \\alpha$.
- Use the identity to convert between $\\sin$ and $\\cos$ before solving
- Always check all solutions lie within the given range
`,
        flashcards: [
          { id: "q5-1", front: "In which quadrants is $\\cos\\theta$ positive?", back: "Quadrants 1 and 4 (where $x > 0$ on the unit circle)." },
          { id: "q5-2", front: "State the Pythagorean identity.", back: "$\\sin^2\\theta + \\cos^2\\theta = 1$" },
          { id: "q5-3", front: "Find all solutions of $\\cos x = -\\frac{1}{2}$ for $0 \\leq x \\leq 360°$.", back: "Principal angle $60°$. Cos negative in Q2 and Q3: $x = 120°$ or $x = 240°$." },
          { id: "q5-4", front: "What is $\\tan 45°$?", back: "$\\tan 45° = 1$" },
          { id: "q5-5", front: "What is the period of $y = \\tan x$?", back: "$180°$ (or $\\pi$ radians)." },
          { id: "q5-6", front: "Solve $\\sin 2x = \\frac{\\sqrt{3}}{2}$ for $0 \\leq x \\leq 180°$.", back: "Let $u = 2x$, so $0 \\leq u \\leq 360°$. $\\sin u = \\frac{\\sqrt{3}}{2}$ gives $u = 60°$ or $120°$. So $x = 30°$ or $60°$." },
          { id: "q5-7", front: "In which quadrant is $\\theta$ if $\\sin\\theta < 0$ and $\\cos\\theta > 0$?", back: "Quadrant 4 ($270°$ to $360°$)." },
        ],
      },
      {
        slug: "series",
        number: 6,
        name: "Series",
        description: "Arithmetic and geometric progressions, binomial expansion.",
        readingTime: "12 min",
        notes: `## Series

### Arithmetic Progressions (AP)

A sequence where the **common difference** $d$ is constant.

**General term:** $u_n = a + (n-1)d$

**Sum of $n$ terms:**
$$S_n = \\frac{n}{2}(2a + (n-1)d) = \\frac{n}{2}(a + l)$$
where $a$ is the first term and $l = u_n$ is the last term.

**Example:** Find the sum of the first 20 terms of $3, 7, 11, \\ldots$

$a = 3$, $d = 4$, $n = 20$:
$$S_{20} = \\frac{20}{2}(2 \\times 3 + 19 \\times 4) = 10(6 + 76) = 820$$

### Geometric Progressions (GP)

A sequence where the **common ratio** $r$ is constant.

**General term:** $u_n = ar^{n-1}$

**Sum of $n$ terms (finite):**
$$S_n = \\frac{a(1-r^n)}{1-r} \\quad (r \\neq 1)$$

**Sum to infinity** (only when $|r| < 1$):
$$S_\\infty = \\frac{a}{1-r}$$

### Binomial Expansion

$$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$$

where $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ (binomial coefficient).

**Pascal's triangle** gives the coefficients for small $n$.

**$(1+x)^n$ expansion** (useful for approximations when $|x|$ is small):
$$(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\cdots$$

For integer $n \\geq 1$, this terminates after $n+1$ terms. For non-integer or negative $n$, it's an infinite series valid for $|x| < 1$.
`,
        summary: `## Series — Key Facts

**AP:** $u_n = a + (n-1)d$ and $S_n = \\frac{n}{2}(2a + (n-1)d)$

**GP:** $u_n = ar^{n-1}$ and $S_n = \\frac{a(1-r^n)}{1-r}$

**GP sum to infinity:** $S_\\infty = \\frac{a}{1-r}$ (valid only if $|r| < 1$)

**Binomial:** $(a+b)^n = \\sum_{k=0}^n \\binom{n}{k}a^{n-k}b^k$

**General term** in $(a+b)^n$: $(k+1)$th term is $\\binom{n}{k}a^{n-k}b^k$

**Exam tips:**
- In an AP question, identify $a$, $d$, $n$ before substituting
- Geometric: find $r$ by dividing consecutive terms
- Binomial: be careful expanding $(a-b)^n$ — odd powers of $b$ become negative
`,
        flashcards: [
          { id: "q6-1", front: "What is the formula for the $n$th term of an arithmetic progression?", back: "$u_n = a + (n-1)d$ where $a$ is the first term and $d$ is the common difference." },
          { id: "q6-2", front: "Find the sum of the first 10 terms of the AP $2, 5, 8, \\ldots$", back: "$a=2, d=3, n=10$. $S_{10} = \\frac{10}{2}(4 + 27) = 5 \\times 31 = 155$." },
          { id: "q6-3", front: "What condition is required for a geometric series to have a sum to infinity?", back: "$|r| < 1$ (the common ratio must have absolute value less than 1)." },
          { id: "q6-4", front: "Find $S_\\infty$ for the GP $6, 3, 1.5, \\ldots$", back: "$a = 6, r = \\frac{1}{2}$. $S_\\infty = \\frac{6}{1-\\frac{1}{2}} = 12$." },
          { id: "q6-5", front: "Write down the binomial expansion of $(1+x)^4$.", back: "$1 + 4x + 6x^2 + 4x^3 + x^4$" },
          { id: "q6-6", front: "Find the coefficient of $x^3$ in $(2+x)^5$.", back: "$\\binom{5}{3}(2)^2(x)^3 = 10 \\times 4 = 40$. Coefficient is $40$." },
          { id: "q6-7", front: "An AP has first term 8 and common difference $-3$. Find the value of $n$ when $u_n = -16$.", back: "$8 + (n-1)(-3) = -16 \\Rightarrow (n-1)(-3) = -24 \\Rightarrow n-1 = 8 \\Rightarrow n = 9$." },
        ],
      },
      {
        slug: "differentiation",
        number: 7,
        name: "Differentiation",
        description: "Derivatives, stationary points, tangents and normals, rates of change.",
        readingTime: "14 min",
        notes: `## Differentiation

### Standard Derivatives

| Function | Derivative |
|---|---|
| $x^n$ | $nx^{n-1}$ |
| $e^x$ | $e^x$ |
| $\\ln x$ | $\\frac{1}{x}$ |
| $\\sin x$ | $\\cos x$ |
| $\\cos x$ | $-\\sin x$ |
| $\\tan x$ | $\\sec^2 x$ |

### Rules

**Chain rule:** $\\dfrac{d}{dx}f(g(x)) = f'(g(x)) \\cdot g'(x)$

**Example:** $\\dfrac{d}{dx}(2x+1)^5 = 5(2x+1)^4 \\cdot 2 = 10(2x+1)^4$

**Product rule:** $\\dfrac{d}{dx}(uv) = u'v + uv'$

**Quotient rule:** $\\dfrac{d}{dx}\\left(\\dfrac{u}{v}\\right) = \\dfrac{u'v - uv'}{v^2}$

### Stationary Points

A **stationary point** occurs where $\\dfrac{dy}{dx} = 0$.

**Nature:** use the second derivative $\\dfrac{d^2y}{dx^2}$:
- $\\dfrac{d^2y}{dx^2} > 0$: local minimum
- $\\dfrac{d^2y}{dx^2} < 0$: local maximum
- $\\dfrac{d^2y}{dx^2} = 0$: could be point of inflection (test further)

### Tangent and Normal

At the point $(x_0, y_0)$ on curve $y = f(x)$:

- **Gradient of tangent:** $m = f'(x_0)$
- **Equation of tangent:** $y - y_0 = m(x - x_0)$
- **Equation of normal:** $y - y_0 = -\\dfrac{1}{m}(x - x_0)$

### Connected Rates of Change

By the chain rule:
$$\\frac{dy}{dt} = \\frac{dy}{dx} \\cdot \\frac{dx}{dt}$$

**Example:** If the radius of a circle is increasing at $2$ cm/s, find the rate of increase of area when $r = 5$ cm.

$A = \\pi r^2$, so $\\dfrac{dA}{dr} = 2\\pi r = 10\\pi$

$\\dfrac{dA}{dt} = \\dfrac{dA}{dr} \\cdot \\dfrac{dr}{dt} = 10\\pi \\times 2 = 20\\pi$ cm²/s
`,
        summary: `## Differentiation — Key Facts

**Power rule:** $\\frac{d}{dx}(x^n) = nx^{n-1}$

**Chain rule:** $\\frac{d}{dx}f(g(x)) = f'(g(x)) \\cdot g'(x)$

**Product rule:** $(uv)' = u'v + uv'$

**Quotient rule:** $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$

**Stationary point:** $\\frac{dy}{dx} = 0$. Use $\\frac{d^2y}{dx^2}$ to determine maximum/minimum.

**Tangent:** gradient $= f'(x_0)$; equation $y - y_0 = f'(x_0)(x - x_0)$

**Normal:** gradient $= -\\frac{1}{f'(x_0)}$

**Rates:** $\\frac{dy}{dt} = \\frac{dy}{dx} \\cdot \\frac{dx}{dt}$

**Exam tips:**
- Always differentiate, set $= 0$, and solve for stationary points
- State the nature with the second derivative test
- For increasing/decreasing: $f'(x) > 0$ increasing; $f'(x) < 0$ decreasing
`,
        flashcards: [
          { id: "q7-1", front: "Differentiate $y = 3x^4 - 2x^2 + 5$.", back: "$\\frac{dy}{dx} = 12x^3 - 4x$" },
          { id: "q7-2", front: "What is the chain rule?", back: "$\\frac{d}{dx}f(g(x)) = f'(g(x)) \\cdot g'(x)$. Differentiate the outer function, leave the inner unchanged, then multiply by the derivative of the inner." },
          { id: "q7-3", front: "Find $\\frac{dy}{dx}$ for $y = (3x^2 + 1)^4$.", back: "Chain rule: $4(3x^2+1)^3 \\cdot 6x = 24x(3x^2+1)^3$" },
          { id: "q7-4", front: "At a stationary point with $\\frac{d^2y}{dx^2} < 0$, what is the nature?", back: "Local maximum." },
          { id: "q7-5", front: "Find the equation of the tangent to $y = x^2$ at the point $(2, 4)$.", back: "$\\frac{dy}{dx} = 2x$, so gradient at $(2,4)$ is $4$. Tangent: $y - 4 = 4(x-2)$, i.e. $y = 4x - 4$." },
          { id: "q7-6", front: "What does it mean if $\\frac{dy}{dx} > 0$ over an interval?", back: "The function is increasing on that interval." },
          { id: "q7-7", front: "Differentiate $y = \\sin(2x + 1)$.", back: "$\\frac{dy}{dx} = \\cos(2x+1) \\cdot 2 = 2\\cos(2x+1)$" },
        ],
      },
      {
        slug: "integration",
        number: 8,
        name: "Integration",
        description: "Indefinite and definite integrals, area under a curve.",
        readingTime: "12 min",
        notes: `## Integration

Integration is the reverse of differentiation.

### Standard Integrals

| Function | Integral |
|---|---|
| $x^n$ | $\\frac{x^{n+1}}{n+1} + C$ ($n \\neq -1$) |
| $\\frac{1}{x}$ | $\\ln|x| + C$ |
| $e^x$ | $e^x + C$ |
| $\\cos x$ | $\\sin x + C$ |
| $\\sin x$ | $-\\cos x + C$ |
| $\\sec^2 x$ | $\\tan x + C$ |

### Indefinite Integrals

An **indefinite integral** includes the constant of integration $C$:
$$\\int f(x)\\,dx = F(x) + C$$

### Definite Integrals

$$\\int_a^b f(x)\\,dx = \\left[F(x)\\right]_a^b = F(b) - F(a)$$

No constant of integration is needed.

### Area Under a Curve

**Area between curve and x-axis:**
$$A = \\int_a^b |f(x)|\\,dx$$

If $f(x) \\geq 0$ throughout $[a,b]$:
$$A = \\int_a^b f(x)\\,dx$$

If the curve is below the x-axis, the integral gives a negative value. Take the absolute value or split the integral at the x-intercepts.

**Area between two curves** $y = f(x)$ and $y = g(x)$, where $f(x) \\geq g(x)$:
$$A = \\int_a^b (f(x) - g(x))\\,dx$$

### Integration by Substitution

Replace a complicated expression with a single variable $u$:

**Example:** $\\displaystyle\\int 2x(x^2+1)^3\\,dx$

Let $u = x^2+1$, so $du = 2x\\,dx$:
$$\\int u^3\\,du = \\frac{u^4}{4} + C = \\frac{(x^2+1)^4}{4} + C$$

### Fundamental Theorem of Calculus

If $F'(x) = f(x)$, then $\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$.

Differentiation and integration are inverse operations.
`,
        summary: `## Integration — Key Facts

**Power rule:** $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ ($n \\neq -1$)

**Definite integral:** $\\int_a^b f(x)\\,dx = F(b) - F(a)$ (no $C$ needed)

**Area:** $A = \\int_a^b f(x)\\,dx$ when $f(x) \\geq 0$.

**Below x-axis:** integral is negative; area = $|\\text{integral}|$.

**Between two curves:** $A = \\int_a^b (f(x) - g(x))\\,dx$ where $f \\geq g$.

**Substitution:** identify inner function as $u$, find $\\frac{du}{dx}$, substitute, integrate, replace $u$.

**Exam tips:**
- Always add $C$ for indefinite integrals
- Find x-intercepts first to determine where curve crosses x-axis
- Sketch the curve before computing area to identify positive/negative regions
`,
        flashcards: [
          { id: "q8-1", front: "Find $\\int 4x^3 - 6x + 2\\,dx$.", back: "$x^4 - 3x^2 + 2x + C$" },
          { id: "q8-2", front: "Evaluate $\\int_1^3 (2x+1)\\,dx$.", back: "$\\left[x^2+x\\right]_1^3 = (9+3) - (1+1) = 12 - 2 = 10$" },
          { id: "q8-3", front: "What does a negative definite integral represent geometrically?", back: "The area is below the x-axis. The actual area is the absolute value of the integral." },
          { id: "q8-4", front: "Find $\\int \\cos(3x)\\,dx$.", back: "$\\frac{1}{3}\\sin(3x) + C$ (chain rule in reverse)." },
          { id: "q8-5", front: "Find the area between $y = x^2$ and $y = x$ for $0 \\leq x \\leq 1$.", back: "$\\int_0^1(x - x^2)\\,dx = \\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}$" },
          { id: "q8-6", front: "What substitution would you use for $\\int x(x^2+1)^4\\,dx$?", back: "Let $u = x^2 + 1$, so $du = 2x\\,dx$, giving $\\frac{1}{2}\\int u^4\\,du = \\frac{u^5}{10} + C = \\frac{(x^2+1)^5}{10} + C$." },
          { id: "q8-7", front: "If $\\frac{dy}{dx} = 3x^2 + 2$ and the curve passes through $(1, 5)$, find $y$ in terms of $x$.", back: "$y = x^3 + 2x + C$. At $(1,5)$: $5 = 1 + 2 + C$, so $C = 2$. Therefore $y = x^3 + 2x + 2$." },
        ],
      },
    ],
  },
];

export function getSubject(slug: string): SubjectContent | undefined {
  return STUDY_SUBJECTS.find((s) => s.slug === slug);
}

export function getChapter(subjectSlug: string, chapterSlug: string): ChapterContent | undefined {
  return getSubject(subjectSlug)?.chapters.find((c) => c.slug === chapterSlug);
}
