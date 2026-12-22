import type { Topic } from "../types";

const r = String.raw;

export const quadratics: Topic = {
  slug: "quadratics",
  title: "Quadratics",
  section: "Algebra and functions",
  blurb: "Completing the square, the discriminant, and quadratic inequalities.",
  notes: r`
## Completing the square

Completing the square rewrites $ax^2 + bx + c$ as $a(x + p)^2 + q$. In this form you can read the turning point straight off: it is $(-p, q)$.

**Method.** Take $a$ out of the first two terms, halve the coefficient of $x$, then subtract the square you added.

$$
\begin{aligned}
3x^2 + 12x + 5 &= 3\left[x^2 + 4x\right] + 5 \\
&= 3\left[(x + 2)^2 - 4\right] + 5 \\
&= 3(x + 2)^2 - 7
\end{aligned}
$$

The curve has a minimum at $(-2, -7)$, because the squared term can never be negative.

> **Where marks go missing:** the $-4$ sits inside the bracket, so it is multiplied by 3 as well. Writing $-4 + 5 = 1$ is the most common slip.

## The discriminant

For $ax^2 + bx + c = 0$, the discriminant is $b^2 - 4ac$. It tells you how many real roots there are without solving.

| Discriminant | Roots | A line and a curve |
|---|---|---|
| $b^2 - 4ac > 0$ | two distinct real roots | cross at two points |
| $b^2 - 4ac = 0$ | one repeated root | line is a tangent |
| $b^2 - 4ac < 0$ | no real roots | do not meet |

When a question links a line and a curve, equate them first, collect everything on one side, and only then use the discriminant.

## Quadratic inequalities

Find the critical values, then sketch. For $x^2 - 2x - 15 > 0$:

1. Factorise: $(x - 5)(x + 3) > 0$.
2. Critical values are $x = 5$ and $x = -3$.
3. The curve is U-shaped and we want it above the axis, so $x < -3$ or $x > 5$.

"Greater than" on a U-shaped curve gives two separate regions. "Less than" gives one region between the roots.

## Disguised quadratics

An equation such as $x^4 - 5x^2 + 4 = 0$ is a quadratic in $x^2$. Let $u = x^2$ to get $u^2 - 5u + 4 = 0$, so $u = 1$ or $u = 4$. Remember to go back to $x$: here $x = \pm 1$ or $x = \pm 2$.
`,
  summary: [
    r`$a(x + p)^2 + q$ has its turning point at $(-p, q)$.`,
    r`Tangent means $b^2 - 4ac = 0$; two distinct points means $b^2 - 4ac > 0$.`,
    "For an inequality, find the critical values and sketch before you write the answer.",
    "After a substitution, always return to the original variable.",
  ],
  cards: [
    [r`What is the turning point of $y = 2(x - 5)^2 + 3$?`, r`$(5, 3)$, a minimum`],
    ["What does a zero discriminant tell you?", "One repeated root. A line and curve that meet this way are tangent."],
    [r`Solve $(x - 2)(x + 6) < 0$.`, r`$-6 < x < 2$`],
  ],
  questions: [
    {
      kind: "mcq", id: "quad-m1", marks: 1,
      prompt: r`The equation $x^2 + kx + 9 = 0$ has two equal roots. What are the possible values of $k$?`,
      options: [r`$\pm 3$`, r`$\pm 6$`, r`$6$ only`, r`$\pm 36$`], answer: 1,
      solution: r`Equal roots means $b^2 - 4ac = 0$.

$$k^2 - 4(1)(9) = 0 \;\Rightarrow\; k^2 = 36 \;\Rightarrow\; k = \pm 6$$

Squaring removes the sign, so both values are needed.`,
    },
    {
      kind: "mcq", id: "quad-m2", marks: 1,
      prompt: r`Which set of values satisfies $x^2 - 5x - 14 < 0$?`,
      options: [r`$x < -2$ or $x > 7$`, r`$-7 < x < 2$`, r`$-2 < x < 7$`, r`$x < 7$`], answer: 2,
      solution: r`$x^2 - 5x - 14 = (x - 7)(x + 2)$, so the critical values are $7$ and $-2$. The curve is U-shaped and lies below the axis between its roots, giving $-2 < x < 7$.`,
    },
    {
      kind: "mcq", id: "quad-m3", marks: 1,
      prompt: r`What are the coordinates of the vertex of $y = 3x^2 - 12x + 5$?`,
      options: [r`$(2, -7)$`, r`$(-2, -7)$`, r`$(2, 1)$`, r`$(4, 5)$`], answer: 0,
      solution: r`$3x^2 - 12x + 5 = 3\left[(x - 2)^2 - 4\right] + 5 = 3(x - 2)^2 - 7$, so the vertex is $(2, -7)$. The answer $(2, 1)$ comes from forgetting to multiply $-4$ by $3$.`,
    },
    {
      kind: "written", id: "quad-w1", marks: 4,
      prompt: r`Express $2x^2 - 12x + 7$ in the form $a(x + b)^2 + c$, where $a$, $b$ and $c$ are constants.

Hence state the minimum value of $2x^2 - 12x + 7$.`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: r`$a = 2$ stated or used` },
        { id: "M1", type: "M", marks: 1, description: r`Completes the square with $b = -3$, e.g. $2[(x - 3)^2 - 9] + 7$` },
        { id: "A1", type: "A", marks: 1, description: r`$2(x - 3)^2 - 11$`, dependsOn: ["M1"] },
        { id: "B2", type: "B", marks: 1, description: r`Minimum value $-11$ (follow through their $c$)`, followThrough: true },
      ],
      solution: r`$$
\begin{aligned}
2x^2 - 12x + 7 &= 2\left[x^2 - 6x\right] + 7 \\
&= 2\left[(x - 3)^2 - 9\right] + 7 \\
&= 2(x - 3)^2 - 11
\end{aligned}
$$

The squared term is never negative, so the minimum value is $-11$ (when $x = 3$).`,
      commonErrors: ["Forgetting to multiply the −9 by 2, giving c = −2", "Giving the x-value 3 instead of the minimum value"],
    },
    {
      kind: "written", id: "quad-w2", marks: 4,
      prompt: r`The line $y = 2x + k$ meets the curve $y = x^2 - 4x + 7$ at two distinct points.

Find the set of possible values of $k$.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: "Equates line and curve and collects terms on one side" },
        { id: "A1", type: "A", marks: 1, description: r`$x^2 - 6x + 7 - k = 0$`, dependsOn: ["M1"] },
        { id: "M2", type: "M", marks: 1, description: r`Uses $b^2 - 4ac > 0$ on their quadratic` },
        { id: "A2", type: "A", marks: 1, description: r`$k > -2$`, dependsOn: ["M2"] },
      ],
      solution: r`Equate the two: $x^2 - 4x + 7 = 2x + k$, so $x^2 - 6x + (7 - k) = 0$.

Two distinct points means the discriminant is positive:

$$36 - 4(7 - k) > 0 \;\Rightarrow\; 8 + 4k > 0 \;\Rightarrow\; k > -2$$`,
      commonErrors: ["Using = 0 or ≥ 0 instead of > 0", "Sign slip when expanding −4(7 − k)"],
    },
  ],
};

export const functions: Topic = {
  slug: "functions",
  title: "Functions",
  section: "Algebra and functions",
  blurb: "Domain and range, composites, inverses, and graph transformations.",
  notes: r`
## Domain and range

The **domain** is the set of allowed inputs. The **range** is the set of outputs you get from them. To find the range of a quadratic, complete the square first.

For $f(x) = (x + 1)^2 - 6$ with $x \in \mathbb{R}$, the smallest output is $-6$, so the range is $f(x) \ge -6$.

If the domain is restricted, check the endpoints too. With $x \ge 1$, the smallest output is $f(1) = -2$, so the range becomes $f(x) \ge -2$.

## Composite functions

$fg(x)$ means "do $g$ first, then $f$". Work from the inside out.

If $f(x) = 4x - 1$ and $g(x) = x^2 + 2$, then

$$fg(x) = 4(x^2 + 2) - 1 = 4x^2 + 7, \qquad gf(x) = (4x - 1)^2 + 2$$

The order matters: these are different functions. $fg$ only exists when the range of $g$ fits inside the domain of $f$.

## Inverse functions

A function has an inverse only if it is **one-one**: each output comes from exactly one input. To find the inverse:

1. Write $y = f(x)$.
2. Rearrange to make $x$ the subject.
3. Replace $y$ with $x$.

The domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$. The two graphs are reflections of each other in the line $y = x$.

> **Where marks go missing:** when you take a square root, you must choose the sign that matches the domain of $f$, and say which you chose.

## Transformations of graphs

| New equation | Effect on $y = f(x)$ |
|---|---|
| $y = f(x) + a$ | translation by $\begin{pmatrix} 0 \\ a \end{pmatrix}$ |
| $y = f(x + a)$ | translation by $\begin{pmatrix} -a \\ 0 \end{pmatrix}$ |
| $y = af(x)$ | stretch parallel to the $y$-axis, factor $a$ |
| $y = f(ax)$ | stretch parallel to the $x$-axis, factor $\tfrac{1}{a}$ |
| $y = -f(x)$ | reflection in the $x$-axis |
| $y = f(-x)$ | reflection in the $y$-axis |

Changes inside the bracket act on $x$ and do the opposite of what you might expect.
`,
  summary: [
    r`$fg(x)$ means $g$ first, then $f$.`,
    "Only one-one functions have inverses.",
    r`Domain of $f^{-1}$ = range of $f$.`,
    r`Changes inside the bracket affect $x$, in reverse.`,
  ],
  cards: [
    [r`Which graph line links $f$ and $f^{-1}$?`, r`They are reflections in $y = x$.`],
    [r`What does $y = f(x - 3)$ do?`, "Translates the graph 3 units to the right."],
    ["When does an inverse exist?", "When the function is one-one on its domain."],
  ],
  questions: [
    {
      kind: "mcq", id: "func-m1", marks: 1,
      prompt: r`$f(x) = 2x + 1$ and $g(x) = x^2$. What is $gf(3)$?`,
      options: [r`$19$`, r`$63$`, r`$16$`, r`$49$`], answer: 3,
      solution: r`$gf(3)$ means $f$ first: $f(3) = 7$, then $g(7) = 49$. The answer $19$ is $fg(3)$, with the order reversed.`,
    },
    {
      kind: "mcq", id: "func-m2", marks: 1,
      prompt: r`What is the range of $f(x) = (x - 3)^2 + 2$ for $x \in \mathbb{R}$?`,
      options: [r`$f(x) \ge 3$`, r`$f(x) \ge 2$`, r`$f(x) > 2$`, r`$f(x) \in \mathbb{R}$`], answer: 1,
      solution: r`The squared term is at least $0$ and equals $0$ when $x = 3$, so the least output is $2$ and it is reached. The range is $f(x) \ge 2$.`,
    },
    {
      kind: "mcq", id: "func-m3", marks: 1,
      prompt: r`Which transformation maps $y = f(x)$ onto $y = f(2x)$?`,
      options: [r`Stretch parallel to the $x$-axis, factor $2$`, r`Stretch parallel to the $y$-axis, factor $2$`, r`Stretch parallel to the $x$-axis, factor $\tfrac{1}{2}$`, r`Translation by $2$ units left`], answer: 2,
      solution: r`The $2$ is inside the bracket, so it acts on $x$ in reverse: every $x$-coordinate is halved. That is a stretch parallel to the $x$-axis with factor $\tfrac{1}{2}$.`,
    },
    {
      kind: "written", id: "func-w1", marks: 4,
      prompt: r`The functions $f$ and $g$ are defined by

$$f(x) = 3x - 2 \text{ for } x \in \mathbb{R}, \qquad g(x) = \frac{1}{x + 1} \text{ for } x \ne -1.$$

Find $fg(x)$ and $f^{-1}(x)$.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: r`Substitutes $g$ into $f$: $3 \times g(x) - 2$` },
        { id: "A1", type: "A", marks: 1, description: r`$fg(x) = \frac{3}{x + 1} - 2$ or $\frac{1 - 2x}{x + 1}$`, dependsOn: ["M1"] },
        { id: "M2", type: "M", marks: 1, description: r`Attempts to make $x$ the subject of $y = 3x - 2$ (or swaps $x$ and $y$)` },
        { id: "A2", type: "A", marks: 1, description: r`$f^{-1}(x) = \frac{x + 2}{3}$`, dependsOn: ["M2"] },
      ],
      solution: r`$$fg(x) = 3\left(\frac{1}{x + 1}\right) - 2 = \frac{3}{x + 1} - 2 = \frac{1 - 2x}{x + 1}$$

For the inverse, let $y = 3x - 2$. Then $x = \dfrac{y + 2}{3}$, so $f^{-1}(x) = \dfrac{x + 2}{3}$.`,
      commonErrors: ["Finding gf instead of fg", "Writing f⁻¹(x) as 1/(3x − 2)"],
    },
    {
      kind: "written", id: "func-w2", marks: 6,
      prompt: r`The function $f$ is defined by $f(x) = x^2 - 6x + 13$ for $x \ge 3$.

(a) Express $f(x)$ in the form $(x - a)^2 + b$ and state the range of $f$. [3]

(b) Find $f^{-1}(x)$ and state its domain. [3]`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: r`$(x - 3)^2$ seen` },
        { id: "B2", type: "B", marks: 1, description: r`$(x - 3)^2 + 4$` },
        { id: "B3", type: "B", marks: 1, description: r`Range $f(x) \ge 4$ (follow through their $b$)`, followThrough: true },
        { id: "M1", type: "M", marks: 1, description: r`Rearranges $y = (x - 3)^2 + 4$ to make $x$ the subject, including a square root` },
        { id: "A1", type: "A", marks: 1, description: r`$f^{-1}(x) = 3 + \sqrt{x - 4}$, positive root only`, dependsOn: ["M1"] },
        { id: "B4", type: "B", marks: 1, description: r`Domain $x \ge 4$ (follow through their range)`, followThrough: true },
      ],
      solution: r`**(a)** $f(x) = (x - 3)^2 - 9 + 13 = (x - 3)^2 + 4$. On $x \ge 3$ the least value is $4$, so the range is $f(x) \ge 4$.

**(b)** Let $y = (x - 3)^2 + 4$. Then $x - 3 = \pm\sqrt{y - 4}$. Because $x \ge 3$, we take the positive root:

$$f^{-1}(x) = 3 + \sqrt{x - 4}, \qquad x \ge 4$$`,
      commonErrors: ["Leaving ± in the inverse", "Giving the domain of f instead of the domain of the inverse"],
    },
  ],
};

export const series: Topic = {
  slug: "series",
  title: "Series",
  section: "Algebra and functions",
  blurb: "Binomial expansion, arithmetic and geometric progressions.",
  notes: r`
## Binomial expansion

For a positive integer $n$:

$$(a + b)^n = a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \dots + b^n$$

You rarely need the whole expansion. To find one term, use $\binom{n}{r}a^{n-r}b^r$ and choose the $r$ that gives the power you want.

**Example.** The $x^2$ term in $(3 + 2x)^4$ is $\binom{4}{2}(3)^2(2x)^2 = 6 \times 9 \times 4x^2 = 216x^2$.

> **Where marks go missing:** keep the bracket around the whole second term. $(2x)^2$ is $4x^2$, not $2x^2$.

## Arithmetic progressions

Each term is the one before it plus a common difference $d$.

$$u_n = a + (n - 1)d, \qquad S_n = \frac{n}{2}\left[2a + (n - 1)d\right]$$

If you know the last term $l$, use $S_n = \frac{n}{2}(a + l)$.

## Geometric progressions

Each term is the one before it multiplied by a common ratio $r$.

$$u_n = ar^{n-1}, \qquad S_n = \frac{a(1 - r^n)}{1 - r}$$

To find $r$, divide a term by the one before it.

## Sum to infinity

If $|r| < 1$, the terms shrink towards zero and the sum settles on

$$S_\infty = \frac{a}{1 - r}$$

If $|r| \ge 1$ there is no sum to infinity. When a question gives you two values of $r$, check this condition before choosing.
`,
  summary: [
    r`One binomial term: $\binom{n}{r}a^{n-r}b^r$.`,
    r`AP: $u_n = a + (n-1)d$ and $S_n = \frac{n}{2}[2a + (n-1)d]$.`,
    r`GP: $u_n = ar^{n-1}$ and $S_n = \frac{a(1 - r^n)}{1 - r}$.`,
    r`$S_\infty = \frac{a}{1 - r}$, only when $|r| < 1$.`,
  ],
  cards: [
    ["When does a geometric series have a sum to infinity?", r`When $|r| < 1$.`],
    [r`What is $\binom{6}{2}$?`, r`$15$`],
    ["How do you find the common ratio?", "Divide any term by the term before it."],
  ],
  questions: [
    {
      kind: "mcq", id: "ser-m1", marks: 1,
      prompt: r`A geometric progression has first term $12$ and common ratio $\tfrac{2}{3}$. What is its sum to infinity?`,
      options: [r`$36$`, r`$18$`, r`$20$`, r`$7.2$`], answer: 0,
      solution: r`$S_\infty = \dfrac{12}{1 - \frac{2}{3}} = \dfrac{12}{\frac{1}{3}} = 36$.`,
    },
    {
      kind: "mcq", id: "ser-m2", marks: 1,
      prompt: r`What is the 30th term of the arithmetic progression $5, 8, 11, \dots$?`,
      options: [r`$95$`, r`$90$`, r`$92$`, r`$89$`], answer: 2,
      solution: r`$u_{30} = 5 + 29 \times 3 = 92$. Using $30 \times 3$ instead of $29 \times 3$ gives the wrong answer $95$.`,
    },
    {
      kind: "mcq", id: "ser-m3", marks: 1,
      prompt: r`What is the coefficient of $x^3$ in the expansion of $(1 + 2x)^6$?`,
      options: [r`$40$`, r`$160$`, r`$20$`, r`$120$`], answer: 1,
      solution: r`The term is $\binom{6}{3}(1)^3(2x)^3 = 20 \times 8x^3 = 160x^3$. Cubing only the $x$ gives $40$.`,
    },
    {
      kind: "written", id: "ser-w1", marks: 5,
      prompt: r`An arithmetic progression has first term $7$ and common difference $4$.

(a) Find the sum of the first $20$ terms. [2]

(b) Find the smallest value of $n$ for which the sum of the first $n$ terms exceeds $1000$. [3]`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: r`Uses $S_n = \frac{n}{2}[2a + (n - 1)d]$ with $a = 7$, $d = 4$, $n = 20$` },
        { id: "A1", type: "A", marks: 1, description: r`$S_{20} = 900$`, dependsOn: ["M1"] },
        { id: "M2", type: "M", marks: 1, description: r`Forms $\frac{n}{2}[14 + 4(n - 1)] > 1000$ (or $= 1000$), e.g. $2n^2 + 5n - 1000$` },
        { id: "M3", type: "M", marks: 1, description: r`Solves their quadratic, or tests consecutive values of $n$` },
        { id: "A2", type: "A", marks: 1, description: r`$n = 22$`, dependsOn: ["M2", "M3"] },
      ],
      solution: r`**(a)** $S_{20} = \frac{20}{2}\left[14 + 19 \times 4\right] = 10 \times 90 = 900$

**(b)** $\frac{n}{2}\left[14 + 4(n - 1)\right] > 1000$ simplifies to $2n^2 + 5n - 1000 > 0$.

Solving $2n^2 + 5n - 1000 = 0$ gives $n = 21.1\ldots$ (positive root), so the smallest whole number is $n = 22$.

Check: $S_{21} = 987$ and $S_{22} = 1078$.`,
      commonErrors: ["Rounding 21.1 down to 21", "Using the nth-term formula instead of the sum formula"],
    },
    {
      kind: "written", id: "ser-w2", marks: 3,
      prompt: r`Find the coefficient of $x^2$ in the expansion of $(2 - 3x)^5$.`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: r`$\binom{5}{2} = 10$ seen or used` },
        { id: "M1", type: "M", marks: 1, description: r`Correct term structure: $\binom{5}{2} \times 2^3 \times (-3x)^2$` },
        { id: "A1", type: "A", marks: 1, description: r`$720$`, dependsOn: ["M1"] },
      ],
      solution: r`The $x^2$ term is $\binom{5}{2}(2)^3(-3x)^2 = 10 \times 8 \times 9x^2 = 720x^2$, so the coefficient is $720$.`,
      commonErrors: ["Forgetting to square the 3", "Using 2² instead of 2³"],
    },
    {
      kind: "written", id: "ser-w3", marks: 5,
      prompt: r`The second term of a geometric progression is $24$ and its sum to infinity is $100$.

Find the two possible values of the common ratio and the first term that goes with each.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: r`Writes $ar = 24$ and $\frac{a}{1 - r} = 100$` },
        { id: "M2", type: "M", marks: 1, description: r`Eliminates $a$ (or $r$) to form an equation in one unknown` },
        { id: "A1", type: "A", marks: 1, description: r`$25r^2 - 25r + 6 = 0$ or equivalent`, dependsOn: ["M2"] },
        { id: "A2", type: "A", marks: 1, description: r`$r = \frac{2}{5}$ and $r = \frac{3}{5}$`, dependsOn: ["M2"] },
        { id: "A3", type: "A", marks: 1, description: r`$a = 60$ and $a = 40$, correctly paired`, dependsOn: ["M2"] },
      ],
      solution: r`We have $ar = 24$ and $a = 100(1 - r)$. Substituting:

$$100r(1 - r) = 24 \;\Rightarrow\; 25r^2 - 25r + 6 = 0 \;\Rightarrow\; (5r - 2)(5r - 3) = 0$$

So $r = \frac{2}{5}$ with $a = 60$, or $r = \frac{3}{5}$ with $a = 40$.`,
      commonErrors: ["Writing the second term as ar²", "Pairing the first terms with the wrong ratios"],
    },
  ],
};

export const coordinateGeometry: Topic = {
  slug: "coordinate-geometry",
  title: "Coordinate geometry",
  section: "Geometry and trigonometry",
  blurb: "Straight lines, perpendicular bisectors, circles and tangents.",
  notes: r`
## Lines, midpoints and distance

For points $(x_1, y_1)$ and $(x_2, y_2)$:

- Gradient: $m = \dfrac{y_2 - y_1}{x_2 - x_1}$
- Midpoint: $\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)$
- Distance: $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$

The most useful form for a line is $y - y_1 = m(x - x_1)$. You can write it down as soon as you know one point and the gradient.

## Parallel and perpendicular lines

Parallel lines have equal gradients. For perpendicular lines, $m_1 m_2 = -1$, so flip the fraction and change the sign.

A **perpendicular bisector** needs two things: the midpoint, and the perpendicular gradient. Using an endpoint instead of the midpoint is a common way to lose the final marks.

## The equation of a circle

A circle with centre $(a, b)$ and radius $r$ has equation

$$(x - a)^2 + (y - b)^2 = r^2$$

If you are given the expanded form, complete the square in $x$ and in $y$.

**Example.** $x^2 + y^2 + 2x - 8y + 8 = 0$ becomes $(x + 1)^2 + (y - 4)^2 = 9$, so the centre is $(-1, 4)$ and the radius is $3$.

## Tangents and chords

Three facts solve most circle problems:

1. A tangent is perpendicular to the radius at the point of contact.
2. The perpendicular from the centre to a chord bisects the chord.
3. The angle in a semicircle is a right angle.

To find a tangent, get the gradient of the radius first, then use the negative reciprocal through the point of contact.
`,
  summary: [
    r`Perpendicular gradients multiply to $-1$.`,
    "A perpendicular bisector goes through the midpoint.",
    r`$(x - a)^2 + (y - b)^2 = r^2$ has centre $(a, b)$ and radius $r$.`,
    "Tangent and radius meet at right angles.",
  ],
  cards: [
    [r`Centre of $(x + 2)^2 + (y - 7)^2 = 16$?`, r`$(-2, 7)$, with radius $4$`],
    [r`Gradient perpendicular to $-\tfrac{4}{5}$?`, r`$\tfrac{5}{4}$`],
    ["What is the angle between a tangent and a radius?", r`$90^\circ$ at the point of contact`],
  ],
  questions: [
    {
      kind: "mcq", id: "coord-m1", marks: 1,
      prompt: r`What are the centre and radius of the circle $x^2 + y^2 - 6x + 4y - 12 = 0$?`,
      options: [r`Centre $(-3, 2)$, radius $5$`, r`Centre $(3, -2)$, radius $5$`, r`Centre $(3, -2)$, radius $25$`, r`Centre $(6, -4)$, radius $\sqrt{12}$`], answer: 1,
      solution: r`Completing the square: $(x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0$, so $(x - 3)^2 + (y + 2)^2 = 25$. The centre is $(3, -2)$ and the radius is $\sqrt{25} = 5$.`,
    },
    {
      kind: "mcq", id: "coord-m2", marks: 1,
      prompt: r`What is the gradient of a line perpendicular to $2x + 3y = 7$?`,
      options: [r`$-\tfrac{2}{3}$`, r`$\tfrac{2}{3}$`, r`$-\tfrac{3}{2}$`, r`$\tfrac{3}{2}$`], answer: 3,
      solution: r`Rearranging, $y = -\tfrac{2}{3}x + \tfrac{7}{3}$, so the gradient is $-\tfrac{2}{3}$. The perpendicular gradient is $\tfrac{3}{2}$.`,
    },
    {
      kind: "mcq", id: "coord-m3", marks: 1,
      prompt: r`What is the distance between $(-1, 2)$ and $(5, 10)$?`,
      options: [r`$10$`, r`$14$`, r`$\sqrt{80}$`, r`$100$`], answer: 0,
      solution: r`The differences are $6$ and $8$, so the distance is $\sqrt{36 + 64} = 10$.`,
    },
    {
      kind: "written", id: "coord-w1", marks: 4,
      prompt: r`The points $A$ and $B$ have coordinates $(1, 3)$ and $(7, -1)$.

Find the equation of the perpendicular bisector of $AB$.`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: r`Midpoint $(4, 1)$` },
        { id: "B2", type: "B", marks: 1, description: r`Gradient of $AB = -\frac{2}{3}$` },
        { id: "M1", type: "M", marks: 1, description: r`Uses perpendicular gradient $-\frac{1}{m}$ through their midpoint` },
        { id: "A1", type: "A", marks: 1, description: r`$y = \frac{3}{2}x - 5$ or $3x - 2y - 10 = 0$ or equivalent`, dependsOn: ["M1"] },
      ],
      solution: r`The midpoint is $(4, 1)$. The gradient of $AB$ is $\dfrac{-1 - 3}{7 - 1} = -\dfrac{2}{3}$, so the perpendicular gradient is $\dfrac{3}{2}$.

$$y - 1 = \tfrac{3}{2}(x - 4) \;\Rightarrow\; y = \tfrac{3}{2}x - 5$$`,
      commonErrors: ["Using the gradient of AB rather than the perpendicular gradient", "Using point A instead of the midpoint"],
    },
    {
      kind: "written", id: "coord-w2", marks: 5,
      prompt: r`A circle has centre $C(2, 3)$ and passes through the point $A(5, 7)$.

(a) Find the equation of the circle. [2]

(b) Find the equation of the tangent to the circle at $A$, giving your answer in the form $ax + by = c$. [3]`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: r`Finds $r^2$ (or $r$) from $C$ and $A$: $3^2 + 4^2$` },
        { id: "A1", type: "A", marks: 1, description: r`$(x - 2)^2 + (y - 3)^2 = 25$`, dependsOn: ["M1"] },
        { id: "B1", type: "B", marks: 1, description: r`Gradient of $CA = \frac{4}{3}$` },
        { id: "M2", type: "M", marks: 1, description: r`Uses the negative reciprocal of their gradient through $A(5, 7)$` },
        { id: "A2", type: "A", marks: 1, description: r`$3x + 4y = 43$ or a multiple`, dependsOn: ["M2"] },
      ],
      solution: r`**(a)** $r^2 = (5 - 2)^2 + (7 - 3)^2 = 9 + 16 = 25$, so $(x - 2)^2 + (y - 3)^2 = 25$.

**(b)** The radius $CA$ has gradient $\frac{4}{3}$, so the tangent has gradient $-\frac{3}{4}$.

$$y - 7 = -\tfrac{3}{4}(x - 5) \;\Rightarrow\; 4y - 28 = -3x + 15 \;\Rightarrow\; 3x + 4y = 43$$`,
      commonErrors: ["Using the gradient of the radius for the tangent", "Leaving r² as 5 instead of 25"],
    },
  ],
};
