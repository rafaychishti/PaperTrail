import type { Topic } from "../types";

const r = String.raw;

export const circularMeasure: Topic = {
  slug: "circular-measure",
  title: "Circular measure",
  section: "Geometry and trigonometry",
  blurb: "Radians, arc length, sectors and segments.",
  notes: r`
## What a radian is

One radian is the angle at the centre of a circle when the arc is as long as the radius. A full turn is $2\pi$ radians, so

$$\pi \text{ radians} = 180^\circ$$

To convert degrees to radians, multiply by $\frac{\pi}{180}$. To go back, multiply by $\frac{180}{\pi}$.

| Degrees | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ |
|---|---|---|---|---|---|
| Radians | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ |

## Arc length and sector area

With $\theta$ in radians:

$$s = r\theta, \qquad A = \tfrac{1}{2}r^2\theta$$

These formulas are wrong if $\theta$ is in degrees. Check your calculator mode before you start.

**Perimeter of a sector** means the arc plus two radii: $r\theta + 2r$.

## Segments

A segment is the region between a chord and its arc. Take the triangle away from the sector:

$$\text{segment area} = \tfrac{1}{2}r^2\theta - \tfrac{1}{2}r^2\sin\theta$$

The chord has length $2r\sin\frac{\theta}{2}$. You can also get it from the cosine rule.

> **Where marks go missing:** the perimeter of a segment is arc plus chord. The two radii are not part of it.

## Solving composite shapes

Split the shape into sectors and triangles, and write each area separately before combining. Keep at least four significant figures in your working, then round to three at the end.
`,
  summary: [
    r`$\pi$ radians $= 180^\circ$.`,
    r`Arc $s = r\theta$, sector $A = \frac{1}{2}r^2\theta$, both in radians.`,
    "Segment = sector minus triangle.",
    "Segment perimeter = arc + chord.",
  ],
  cards: [
    [r`Convert $270^\circ$ to radians.`, r`$\frac{3\pi}{2}$`],
    ["Perimeter of a sector?", r`$r\theta + 2r$`],
    [r`Chord length for angle $\theta$?`, r`$2r\sin\frac{\theta}{2}$`],
  ],
  questions: [
    {
      kind: "mcq", id: "circ-m1", marks: 1,
      prompt: r`What is $150^\circ$ in radians?`,
      options: [r`$\tfrac{2\pi}{3}$`, r`$\tfrac{5\pi}{6}$`, r`$\tfrac{6\pi}{5}$`, r`$\tfrac{3\pi}{4}$`], answer: 1,
      solution: r`$150 \times \dfrac{\pi}{180} = \dfrac{5\pi}{6}$.`,
    },
    {
      kind: "mcq", id: "circ-m2", marks: 1,
      prompt: r`A sector has radius $8$ cm and angle $1.5$ radians. What is its area?`,
      options: [r`$12$ cm²`, r`$96$ cm²`, r`$24$ cm²`, r`$48$ cm²`], answer: 3,
      solution: r`$A = \frac{1}{2}r^2\theta = \frac{1}{2} \times 64 \times 1.5 = 48$ cm². The value $12$ is the arc length, and $96$ misses the $\frac{1}{2}$.`,
    },
    {
      kind: "mcq", id: "circ-m3", marks: 1,
      prompt: r`An arc of length $12$ cm lies on a circle of radius $5$ cm. What angle does it subtend at the centre?`,
      options: [r`$2.4$ radians`, r`$60$ radians`, r`$0.417$ radians`, r`$0.96$ radians`], answer: 0,
      solution: r`$\theta = \dfrac{s}{r} = \dfrac{12}{5} = 2.4$ radians.`,
    },
    {
      kind: "written", id: "circ-w1", marks: 6,
      prompt: r`$OAB$ is a sector of a circle with centre $O$ and radius $10$ cm. Angle $AOB$ is $1.2$ radians.

The segment is the region between the chord $AB$ and the arc $AB$.

(a) Find the perimeter of the segment. [3]

(b) Find the area of the segment. [3]`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: r`Arc length $= 12$ cm` },
        { id: "M1", type: "M", marks: 1, description: r`Valid method for the chord, e.g. $2 \times 10\sin 0.6$ or the cosine rule` },
        { id: "A1", type: "A", marks: 1, description: r`Perimeter $= 23.3$ cm`, dependsOn: ["M1"] },
        { id: "B2", type: "B", marks: 1, description: r`Sector area $= 60$ cm²` },
        { id: "M2", type: "M", marks: 1, description: r`Subtracts the triangle $\frac{1}{2} \times 10^2 \times \sin 1.2$` },
        { id: "A2", type: "A", marks: 1, description: r`Area $= 13.4$ cm²`, dependsOn: ["M2"] },
      ],
      solution: r`**(a)** Arc $= 10 \times 1.2 = 12$. Chord $= 2 \times 10 \sin 0.6 = 11.29$. Perimeter $= 12 + 11.29 = 23.3$ cm.

**(b)** Sector $= \frac{1}{2}(100)(1.2) = 60$. Triangle $= \frac{1}{2}(100)\sin 1.2 = 46.60$. Segment $= 60 - 46.60 = 13.4$ cm².`,
      commonErrors: ["Working with the calculator in degrees", "Adding the two radii to the perimeter of the segment"],
    },
    {
      kind: "written", id: "circ-w2", marks: 6,
      prompt: r`A sector of a circle has radius $r$ cm and angle $\theta$ radians. Its perimeter is $20$ cm.

(a) Show that the area of the sector is $A = 10r - r^2$. [3]

(b) Find the value of $r$ and the value of $\theta$ when the area is as large as possible. [3]`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: r`Uses the perimeter: $2r + r\theta = 20$` },
        { id: "M2", type: "M", marks: 1, description: r`Substitutes for $\theta$ (or $r\theta$) in $A = \frac{1}{2}r^2\theta$` },
        { id: "A1", type: "A", marks: 1, description: r`Reaches $A = 10r - r^2$ with no errors`, dependsOn: ["M1", "M2"] },
        { id: "M3", type: "M", marks: 1, description: r`Completes the square or sets $\frac{dA}{dr} = 0$` },
        { id: "A2", type: "A", marks: 1, description: r`$r = 5$`, dependsOn: ["M3"] },
        { id: "A3", type: "A", marks: 1, description: r`$\theta = 2$`, dependsOn: ["M3"] },
      ],
      solution: r`**(a)** From $2r + r\theta = 20$ we get $r\theta = 20 - 2r$. Then

$$A = \tfrac{1}{2}r(r\theta) = \tfrac{1}{2}r(20 - 2r) = 10r - r^2$$

**(b)** $A = 25 - (r - 5)^2$, which is greatest when $r = 5$. Then $5\theta = 20 - 10$, so $\theta = 2$ radians.`,
      commonErrors: ["Leaving the two radii out of the perimeter", "Stopping at r = 5 without finding θ"],
    },
  ],
};

export const trigonometry: Topic = {
  slug: "trigonometry",
  title: "Trigonometry",
  section: "Geometry and trigonometry",
  blurb: "Graphs, exact values, identities and equations.",
  notes: r`
## Exact values

| $\theta$ | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ |
|---|---|---|---|---|---|
| $\sin\theta$ | $0$ | $\frac{1}{2}$ | $\frac{1}{\sqrt{2}}$ | $\frac{\sqrt{3}}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{\sqrt{2}}$ | $\frac{1}{2}$ | $0$ |
| $\tan\theta$ | $0$ | $\frac{1}{\sqrt{3}}$ | $1$ | $\sqrt{3}$ | undefined |

## Graphs

For $y = a\sin bx + c$ (and the same with cosine), $a$ is the amplitude, $c$ shifts the graph up, and the period is $\frac{2\pi}{b}$. For $y = \tan bx$ the period is $\frac{\pi}{b}$.

So $y = 4\cos 3x - 1$ has amplitude $4$, period $\frac{2\pi}{3}$, and lies between $-5$ and $3$.

## Identities

Two identities do nearly all the work at this level:

$$\tan\theta \equiv \frac{\sin\theta}{\cos\theta}, \qquad \sin^2\theta + \cos^2\theta \equiv 1$$

To prove an identity, start from the more complicated side and work towards the other. Do not move terms across the $\equiv$ sign.

## Solving equations

1. Use an identity so that only one trig function is left.
2. Solve, by factorising if it is a quadratic.
3. Reject impossible values, such as $\cos\theta = -2$, and say why.
4. Find every solution in the interval.

For the second angle: $\sin$ uses $180^\circ - \theta$, $\cos$ uses $360^\circ - \theta$, and $\tan$ uses $180^\circ + \theta$.

> **Where marks go missing:** never divide both sides by $\sin\theta$ or $\cos\theta$ unless you know it is not zero. Factorise instead, or you lose solutions.
`,
  summary: [
    r`$\sin^2\theta + \cos^2\theta \equiv 1$ and $\tan\theta \equiv \frac{\sin\theta}{\cos\theta}$.`,
    r`Period of $\sin bx$ and $\cos bx$ is $\frac{2\pi}{b}$; of $\tan bx$, $\frac{\pi}{b}$.`,
    "Reduce to one trig function before solving.",
    "Check the interval for every solution, and for degrees or radians.",
  ],
  cards: [
    [r`Second solution of $\cos\theta = k$ in $0^\circ$ to $360^\circ$?`, r`$360^\circ - \theta$`],
    [r`$\sin\frac{\pi}{3}$?`, r`$\frac{\sqrt{3}}{2}$`],
    [r`Period of $\tan 2x$?`, r`$\frac{\pi}{2}$`],
  ],
  questions: [
    {
      kind: "mcq", id: "trig-m1", marks: 1,
      prompt: r`$\sin\theta = \tfrac{3}{5}$ and $\theta$ is obtuse. What is $\cos\theta$?`,
      options: [r`$\tfrac{4}{5}$`, r`$\tfrac{2}{5}$`, r`$-\tfrac{4}{5}$`, r`$-\tfrac{3}{4}$`], answer: 2,
      solution: r`$\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}$, so $\cos\theta = \pm\frac{4}{5}$. Cosine is negative for obtuse angles, so $\cos\theta = -\frac{4}{5}$.`,
    },
    {
      kind: "mcq", id: "trig-m2", marks: 1,
      prompt: r`How many solutions does $\tan x = 1$ have for $0 \le x \le 2\pi$?`,
      options: ["1", "2", "3", "4"], answer: 1,
      solution: r`The first solution is $x = \frac{\pi}{4}$. Tangent repeats every $\pi$, so the next is $\frac{5\pi}{4}$. Adding $\pi$ again leaves the interval, so there are $2$.`,
    },
    {
      kind: "mcq", id: "trig-m3", marks: 1,
      prompt: r`What is the period of $y = 3\sin 2x + 1$?`,
      options: [r`$\pi$`, r`$2\pi$`, r`$4\pi$`, r`$3$`], answer: 0,
      solution: r`The period of $\sin bx$ is $\frac{2\pi}{b}$, and here $b = 2$, so the period is $\pi$. The $3$ is the amplitude and the $1$ is a vertical shift.`,
    },
    {
      kind: "written", id: "trig-w1", marks: 5,
      prompt: r`Solve the equation $2\sin^2\theta = 3\cos\theta$ for $0^\circ \le \theta \le 360^\circ$.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: r`Uses $\sin^2\theta = 1 - \cos^2\theta$` },
        { id: "A1", type: "A", marks: 1, description: r`$2\cos^2\theta + 3\cos\theta - 2 = 0$`, dependsOn: ["M1"] },
        { id: "M2", type: "M", marks: 1, description: r`Solves their three-term quadratic in $\cos\theta$` },
        { id: "A2", type: "A", marks: 1, description: r`$\theta = 60^\circ$`, dependsOn: ["M2"] },
        { id: "A3", type: "A", marks: 1, description: r`$\theta = 300^\circ$ (follow through $360^\circ -$ their first angle), no extra solutions in range`, dependsOn: ["M2"], followThrough: true },
      ],
      solution: r`Replace $\sin^2\theta$ with $1 - \cos^2\theta$:

$$2 - 2\cos^2\theta = 3\cos\theta \;\Rightarrow\; 2\cos^2\theta + 3\cos\theta - 2 = 0 \;\Rightarrow\; (2\cos\theta - 1)(\cos\theta + 2) = 0$$

$\cos\theta = -2$ is impossible, so $\cos\theta = \frac{1}{2}$, giving $\theta = 60^\circ$ or $300^\circ$.`,
      commonErrors: ["Trying to solve cos θ = −2", "Missing the second solution in the fourth quadrant"],
    },
    {
      kind: "written", id: "trig-w2", marks: 6,
      prompt: r`(a) Show that $\dfrac{\sin^2\theta}{1 - \cos\theta} \equiv 1 + \cos\theta$. [3]

(b) Hence solve $\dfrac{\sin^2\theta}{1 - \cos\theta} = \dfrac{3}{2}$ for $0 < \theta < 2\pi$, giving exact answers. [3]`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: r`Replaces $\sin^2\theta$ with $1 - \cos^2\theta$` },
        { id: "M2", type: "M", marks: 1, description: r`Factorises as $(1 - \cos\theta)(1 + \cos\theta)$` },
        { id: "A1", type: "A", marks: 1, description: "Cancels and reaches the right-hand side with no errors", dependsOn: ["M1", "M2"] },
        { id: "M3", type: "M", marks: 1, description: r`Uses part (a) to get $\cos\theta = \frac{1}{2}$` },
        { id: "A2", type: "A", marks: 1, description: r`$\theta = \frac{\pi}{3}$`, dependsOn: ["M3"] },
        { id: "A3", type: "A", marks: 1, description: r`$\theta = \frac{5\pi}{3}$, no extra solutions in range`, dependsOn: ["M3"] },
      ],
      solution: r`**(a)** $\dfrac{\sin^2\theta}{1 - \cos\theta} \equiv \dfrac{1 - \cos^2\theta}{1 - \cos\theta} \equiv \dfrac{(1 - \cos\theta)(1 + \cos\theta)}{1 - \cos\theta} \equiv 1 + \cos\theta$

**(b)** $1 + \cos\theta = \frac{3}{2}$, so $\cos\theta = \frac{1}{2}$. In the interval, $\theta = \dfrac{\pi}{3}$ or $\theta = 2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$.`,
      commonErrors: ["Giving answers in degrees", "Moving terms across the ≡ sign in a proof"],
    },
  ],
};

export const differentiation: Topic = {
  slug: "differentiation",
  title: "Differentiation",
  section: "Calculus",
  blurb: "Gradients, tangents and normals, stationary points, rates of change.",
  notes: r`
## The power rule and chain rule

Multiply by the power, then reduce the power by one:

$$y = ax^n \;\Rightarrow\; \frac{dy}{dx} = anx^{n-1}$$

Rewrite roots and fractions as powers first. For example, $\frac{6}{x^2} = 6x^{-2}$, which differentiates to $-12x^{-3}$.

For a bracket raised to a power, use the chain rule: differentiate the outside, then multiply by the derivative of the inside.

$$y = (5x - 2)^4 \;\Rightarrow\; \frac{dy}{dx} = 4(5x - 2)^3 \times 5 = 20(5x - 2)^3$$

## Tangents and normals

The value of $\frac{dy}{dx}$ at a point is the gradient of the tangent there. The normal is perpendicular to the tangent, so its gradient is $-1 \div \frac{dy}{dx}$. Then use $y - y_1 = m(x - x_1)$.

## Stationary points

At a stationary point, $\frac{dy}{dx} = 0$.

1. Solve $\frac{dy}{dx} = 0$ for $x$.
2. Substitute back into the **original** equation to get $y$.
3. Use $\frac{d^2y}{dx^2}$: positive means minimum, negative means maximum.

A function is **increasing** where $\frac{dy}{dx} > 0$ and **decreasing** where $\frac{dy}{dx} < 0$.

> **Where marks go missing:** the nature of a stationary point needs a reason. Show the value of the second derivative, not just the word "maximum".

## Connected rates of change

If $y$ depends on $x$ and $x$ changes with time:

$$\frac{dy}{dt} = \frac{dy}{dx} \times \frac{dx}{dt}$$

Write down which rate you are given and which you want before you substitute anything.
`,
  summary: [
    r`$\frac{d}{dx}(ax^n) = anx^{n-1}$; multiply by the inside derivative for a bracket.`,
    r`Normal gradient $= -1 \div$ tangent gradient.`,
    r`$\frac{d^2y}{dx^2} > 0$ minimum, $< 0$ maximum.`,
    r`$\frac{dy}{dt} = \frac{dy}{dx} \times \frac{dx}{dt}$`,
  ],
  cards: [
    [r`Differentiate $\frac{1}{x}$.`, r`$-\frac{1}{x^2}$`],
    [r`Differentiate $(3x + 1)^5$.`, r`$15(3x + 1)^4$`],
    ["What is true at a stationary point?", r`$\frac{dy}{dx} = 0$`],
  ],
  questions: [
    {
      kind: "mcq", id: "diff-m1", marks: 1,
      prompt: r`$y = 4\sqrt{x}$. What is $\dfrac{dy}{dx}$?`,
      options: [r`$\dfrac{4}{\sqrt{x}}$`, r`$2\sqrt{x}$`, r`$\dfrac{8}{\sqrt{x}}$`, r`$\dfrac{2}{\sqrt{x}}$`], answer: 3,
      solution: r`$y = 4x^{1/2}$, so $\dfrac{dy}{dx} = 2x^{-1/2} = \dfrac{2}{\sqrt{x}}$.`,
    },
    {
      kind: "mcq", id: "diff-m2", marks: 1,
      prompt: r`What is the gradient of $y = (2x - 1)^3$ at $x = 1$?`,
      options: ["3", "6", "1", "12"], answer: 1,
      solution: r`By the chain rule, $\dfrac{dy}{dx} = 3(2x - 1)^2 \times 2 = 6(2x - 1)^2$. At $x = 1$ this is $6$. Forgetting to multiply by $2$ gives $3$.`,
    },
    {
      kind: "mcq", id: "diff-m3", marks: 1,
      prompt: r`For which values of $x$ is $f(x) = x^3 - 12x$ a decreasing function?`,
      options: [r`$-2 < x < 2$`, r`$x < -2$ or $x > 2$`, r`$x < 2$`, r`$-4 < x < 4$`], answer: 0,
      solution: r`$f'(x) = 3x^2 - 12 < 0$ gives $x^2 < 4$, so $-2 < x < 2$.`,
    },
    {
      kind: "written", id: "diff-w1", marks: 6,
      prompt: r`A curve has equation $y = x^3 - 6x^2 + 9x + 2$.

Find the coordinates of the stationary points of the curve and determine the nature of each one.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: "Differentiates, with at least two terms correct" },
        { id: "A1", type: "A", marks: 1, description: r`$\frac{dy}{dx} = 3x^2 - 12x + 9$`, dependsOn: ["M1"] },
        { id: "M2", type: "M", marks: 1, description: r`Sets their $\frac{dy}{dx} = 0$ and solves a three-term quadratic` },
        { id: "A2", type: "A", marks: 1, description: r`$x = 1$ and $x = 3$`, dependsOn: ["M2"] },
        { id: "A3", type: "A", marks: 1, description: r`Points $(1, 6)$ and $(3, 2)$`, dependsOn: ["M2"] },
        { id: "B1", type: "B", marks: 1, description: r`$(1, 6)$ maximum and $(3, 2)$ minimum, with a valid reason` },
      ],
      solution: r`$\dfrac{dy}{dx} = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$, which is zero at $x = 1$ and $x = 3$.

When $x = 1$, $y = 6$. When $x = 3$, $y = 2$.

$\dfrac{d^2y}{dx^2} = 6x - 12$. At $x = 1$ this is $-6$, so $(1, 6)$ is a maximum. At $x = 3$ it is $6$, so $(3, 2)$ is a minimum.`,
      commonErrors: ["Not substituting x back into the original equation for y", "Stating nature without any justification"],
    },
    {
      kind: "written", id: "diff-w2", marks: 6,
      prompt: r`A curve has equation $y = \sqrt{3x + 4}$.

(a) Find the equation of the normal to the curve at the point where $x = 4$, in the form $ax + by = c$. [4]

(b) A point moves along the curve so that its $x$-coordinate increases at $0.4$ units per second. Find the rate of change of the $y$-coordinate when $x = 4$. [2]`,
      scheme: [
        { id: "B1", type: "B", marks: 1, description: r`$\frac{1}{2}(3x + 4)^{-1/2}$ seen` },
        { id: "B2", type: "B", marks: 1, description: r`Multiplies by $3$` },
        { id: "M1", type: "M", marks: 1, description: r`Uses $-1 \div$ their gradient at $x = 4$, through $(4, 4)$` },
        { id: "A1", type: "A", marks: 1, description: r`$8x + 3y = 44$ or a multiple`, dependsOn: ["M1"] },
        { id: "M2", type: "M", marks: 1, description: r`Uses $\frac{dy}{dt} = \frac{dy}{dx} \times \frac{dx}{dt}$ with their $\frac{dy}{dx}$ at $x = 4$` },
        { id: "A2", type: "A", marks: 1, description: r`$0.15$`, dependsOn: ["M2"] },
      ],
      solution: r`**(a)** $\dfrac{dy}{dx} = \frac{1}{2}(3x + 4)^{-1/2} \times 3 = \dfrac{3}{2\sqrt{3x + 4}}$. At $x = 4$, $y = 4$ and the gradient is $\frac{3}{8}$.

The normal has gradient $-\frac{8}{3}$:

$$y - 4 = -\tfrac{8}{3}(x - 4) \;\Rightarrow\; 8x + 3y = 44$$

**(b)** $\dfrac{dy}{dt} = \dfrac{3}{8} \times 0.4 = 0.15$ units per second.`,
      commonErrors: ["Forgetting to multiply by the derivative of the bracket", "Finding the tangent instead of the normal"],
    },
  ],
};

export const integration: Topic = {
  slug: "integration",
  title: "Integration",
  section: "Calculus",
  blurb: "Reversing differentiation, areas under curves, volumes of revolution.",
  notes: r`
## Reversing the power rule

Raise the power by one, then divide by the new power:

$$\int ax^n \, dx = \frac{ax^{n+1}}{n + 1} + c, \qquad n \ne -1$$

For a linear bracket, divide by the coefficient of $x$ as well:

$$\int (ax + b)^n \, dx = \frac{(ax + b)^{n+1}}{a(n + 1)} + c$$

You can always check an integral by differentiating it.

## Finding the constant

An indefinite integral needs $+\,c$. If you know a point on the curve, substitute it to find $c$.

**Example.** $\frac{dy}{dx} = 4x - 3$ and the curve passes through $(2, 1)$. Then $y = 2x^2 - 3x + c$, so $1 = 8 - 6 + c$ and $c = -1$.

## Area under a curve

$$\text{area} = \int_a^b y \, dx$$

For the area between two curves, integrate (upper $-$ lower) between the points where they meet. Find those points first.

Areas below the $x$-axis come out negative. If a region is partly above and partly below, split it and add the sizes.

## Volumes of revolution

Rotating a region about the $x$-axis through $360^\circ$ gives

$$V = \pi\int_a^b y^2 \, dx$$

About the $y$-axis, use $V = \pi\int_c^d x^2 \, dy$ with the limits taken on $y$.

> **Where marks go missing:** square $y$ before you integrate, and do not lose the $\pi$.
`,
  summary: [
    r`$\int ax^n\,dx = \frac{ax^{n+1}}{n+1} + c$`,
    r`Use a known point to find $c$.`,
    "Area between curves: integrate upper minus lower.",
    r`Volume about the $x$-axis: $\pi\int y^2\,dx$.`,
  ],
  cards: [
    [r`$\int 8x^3\,dx$?`, r`$2x^4 + c$`],
    [r`$\int (3x + 2)^4\,dx$?`, r`$\frac{(3x + 2)^5}{15} + c$`],
    [r`Volume formula about the $y$-axis?`, r`$V = \pi\int x^2\,dy$`],
  ],
  questions: [
    {
      kind: "mcq", id: "int-m1", marks: 1,
      prompt: r`What is $\displaystyle\int (6x^2 - 4)\,dx$?`,
      options: [r`$12x + c$`, r`$2x^3 - 4 + c$`, r`$2x^3 - 4x + c$`, r`$6x^3 - 4x + c$`], answer: 2,
      solution: r`$\displaystyle\int 6x^2\,dx = 2x^3$ and $\displaystyle\int 4\,dx = 4x$, so the answer is $2x^3 - 4x + c$. Differentiate it to check.`,
    },
    {
      kind: "mcq", id: "int-m2", marks: 1,
      prompt: r`What is the value of $\displaystyle\int_1^4 3\sqrt{x}\,dx$?`,
      options: ["14", "16", "3", "21"], answer: 0,
      solution: r`$\displaystyle\int 3x^{1/2}\,dx = 2x^{3/2}$. Between the limits: $2(8) - 2(1) = 14$.`,
    },
    {
      kind: "mcq", id: "int-m3", marks: 1,
      prompt: r`What is $\displaystyle\int (2x + 1)^3\,dx$?`,
      options: [r`$\dfrac{(2x + 1)^4}{4} + c$`, r`$6(2x + 1)^2 + c$`, r`$\dfrac{(2x + 1)^4}{2} + c$`, r`$\dfrac{(2x + 1)^4}{8} + c$`], answer: 3,
      solution: r`Raise the power to $4$, divide by $4$, then divide by the coefficient of $x$, which is $2$: $\dfrac{(2x + 1)^4}{8} + c$.`,
    },
    {
      kind: "written", id: "int-w1", marks: 4,
      prompt: r`A curve has gradient $\dfrac{dy}{dx} = 6x^2 - 4x + 1$ and passes through the point $(1, 5)$.

Find the equation of the curve.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: "Integrates: power increased by one in at least one term" },
        { id: "A1", type: "A", marks: 1, description: r`$2x^3 - 2x^2 + x$ (all three terms correct)`, dependsOn: ["M1"] },
        { id: "M2", type: "M", marks: 1, description: r`Substitutes $(1, 5)$ into their integrated expression including $+\,c$` },
        { id: "A2", type: "A", marks: 1, description: r`$y = 2x^3 - 2x^2 + x + 4$`, dependsOn: ["M2"] },
      ],
      solution: r`Integrating, $y = 2x^3 - 2x^2 + x + c$. At $(1, 5)$: $5 = 2 - 2 + 1 + c$, so $c = 4$.

$$y = 2x^3 - 2x^2 + x + 4$$`,
      commonErrors: ["Omitting the constant of integration", "Differentiating instead of integrating"],
    },
    {
      kind: "written", id: "int-w2", marks: 5,
      prompt: r`Find the exact area of the region enclosed by the curve $y = 6x - x^2$ and the line $y = 2x$.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: "Equates the curve and line to find where they meet" },
        { id: "A1", type: "A", marks: 1, description: r`$x = 0$ and $x = 4$`, dependsOn: ["M1"] },
        { id: "M2", type: "M", marks: 1, description: "Integrates curve minus line (or finds two areas and subtracts)" },
        { id: "A2", type: "A", marks: 1, description: r`$2x^2 - \frac{1}{3}x^3$, or both separate integrals correct`, dependsOn: ["M2"] },
        { id: "A3", type: "A", marks: 1, description: r`$\frac{32}{3}$`, dependsOn: ["M2"] },
      ],
      solution: r`$6x - x^2 = 2x$ gives $x(4 - x) = 0$, so $x = 0$ or $x = 4$.

$$\int_0^4 (4x - x^2)\,dx = \left[2x^2 - \tfrac{1}{3}x^3\right]_0^4 = 32 - \tfrac{64}{3} = \tfrac{32}{3}$$`,
      commonErrors: ["Integrating only the curve", "Subtracting in the wrong order and ignoring the negative sign"],
    },
    {
      kind: "written", id: "int-w3", marks: 3,
      prompt: r`The region bounded by the curve $y = \sqrt{2x + 1}$, the axes and the line $x = 4$ is rotated through $360^\circ$ about the $x$-axis.

Find the exact volume of the solid formed.`,
      scheme: [
        { id: "M1", type: "M", marks: 1, description: r`Uses $V = \pi\int y^2\,dx$ with $y^2 = 2x + 1$` },
        { id: "A1", type: "A", marks: 1, description: r`Integral $x^2 + x$ (or equivalent)`, dependsOn: ["M1"] },
        { id: "A2", type: "A", marks: 1, description: r`$20\pi$`, dependsOn: ["M1"] },
      ],
      solution: r`$$V = \pi\int_0^4 (2x + 1)\,dx = \pi\left[x^2 + x\right]_0^4 = 20\pi$$`,
      commonErrors: ["Forgetting to square y", "Leaving out π"],
    },
  ],
};
