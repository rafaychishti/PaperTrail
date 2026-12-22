import type { McqQuestion, Question, WrittenQuestion } from "../types";

const r = String.raw;
type Mcq = McqQuestion["options"];
const mcq = (id: string, prompt: string, options: Mcq, answer: 0 | 1 | 2 | 3, solution: string): McqQuestion => ({ kind: "mcq", id, marks: 1, prompt, options, answer, solution });
/** Scheme lines are [id, description, ids it depends on]. The first letter of the id is the mark type. */
const written = (id: string, prompt: string, scheme: [string, string, string[]?][], solution: string, commonErrors: string[]): WrittenQuestion => ({
  kind: "written", id, marks: scheme.length, prompt, solution, commonErrors,
  scheme: scheme.map(([pid, description, dependsOn]) => ({ id: pid, type: pid[0] as "M" | "A" | "B", marks: 1, description, ...(dependsOn ? { dependsOn } : {}) })),
});

/** Extra practice for each Pure Mathematics 1 topic. */
export const MATHS_MORE: Record<string, Question[]> = {
  quadratics: [
    mcq("quad-m4", "Which equation has no real roots?", [r`$x^2 - 6x + 9 = 0$`, r`$x^2 - 3x + 1 = 0$`, r`$2x^2 + x - 4 = 0$`, r`$x^2 + 2x + 5 = 0$`], 3,
      r`The discriminants are $0$, $5$, $33$ and $4 - 20 = -16$. Only $x^2 + 2x + 5 = 0$ has a negative discriminant.`),
    mcq("quad-m5", r`What are the solutions of $x^4 - 13x^2 + 36 = 0$?`, [r`$x = 4,\ 9$`, r`$x = \pm 2,\ \pm 3$`, r`$x = 2,\ 3$`, r`$x = \pm 4,\ \pm 9$`], 1,
      r`Let $u = x^2$: $u^2 - 13u + 36 = (u - 4)(u - 9) = 0$, so $x^2 = 4$ or $x^2 = 9$. That gives $x = \pm 2$ or $x = \pm 3$.`),
    mcq("quad-m6", r`What is the greatest value of $5 + 4x - x^2$?`, [r`$9$`, r`$5$`, r`$2$`, r`$1$`], 0,
      r`$5 + 4x - x^2 = 9 - (x - 2)^2$. The greatest value is $9$, when $x = 2$.`),
    written("quad-w3", r`The equation $x^2 + kx + (k + 3) = 0$ has two distinct real roots.

Find the set of possible values of $k$.`,
      [["M1", r`Uses $b^2 - 4ac > 0$`], ["A1", r`$k^2 - 4k - 12 > 0$`, ["M1"]], ["M2", "Solves their quadratic to find two critical values"], ["A2", r`$k < -2$ or $k > 6$`, ["M2"]]],
      r`$$k^2 - 4(k + 3) > 0 \;\Rightarrow\; k^2 - 4k - 12 > 0 \;\Rightarrow\; (k - 6)(k + 2) > 0$$

The critical values are $6$ and $-2$. The curve is U-shaped and we want it above the axis, so $k < -2$ or $k > 6$.`,
      ["Writing −2 < k < 6", "Expanding −4(k + 3) as −4k + 12"]),
    written("quad-w4", r`Solve the simultaneous equations

$$2x + y = 7, \qquad xy = 6.$$`,
      [["M1", "Substitutes to form an equation in one unknown"], ["A1", r`$2x^2 - 7x + 6 = 0$ (or $y^2 - 7y + 12 = 0$)`, ["M1"]], ["M2", "Solves their three-term quadratic"], ["A2", r`$x = \frac{3}{2}$ and $x = 2$ (or $y = 4$ and $y = 3$)`, ["M2"]], ["A3", r`Both pairs: $\left(\frac{3}{2}, 4\right)$ and $(2, 3)$`, ["M2"]]],
      r`From the first equation, $y = 7 - 2x$. Substituting:

$$x(7 - 2x) = 6 \;\Rightarrow\; 2x^2 - 7x + 6 = 0 \;\Rightarrow\; (2x - 3)(x - 2) = 0$$

So $x = \frac{3}{2}$, $y = 4$ or $x = 2$, $y = 3$.`,
      ["Stopping after finding x", "Not showing which y goes with which x"]),
  ],
  functions: [
    mcq("func-m4", r`$f(x) = \dfrac{x + 1}{x - 2}$ for $x \ne 2$. What is $f^{-1}(x)$?`, [r`$\dfrac{x - 2}{x + 1}$`, r`$\dfrac{2x - 1}{x + 1}$`, r`$\dfrac{2x + 1}{x - 1}$`, r`$\dfrac{x + 2}{x - 1}$`], 2,
      r`Let $y(x - 2) = x + 1$. Then $xy - x = 2y + 1$, so $x = \dfrac{2y + 1}{y - 1}$ and $f^{-1}(x) = \dfrac{2x + 1}{x - 1}$. The first option is $\dfrac{1}{f(x)}$, which is not the inverse.`),
    mcq("func-m5", r`The point $(4, 6)$ lies on $y = f(x)$. Which point must lie on $y = f(x - 3) + 2$?`, [r`$(7, 8)$`, r`$(1, 8)$`, r`$(7, 4)$`, r`$(1, 4)$`], 0,
      r`$f(x - 3)$ moves the graph $3$ to the right and $+2$ moves it up $2$, so $(4, 6)$ goes to $(7, 8)$.`),
    mcq("func-m6", r`$f(x) = \dfrac{2}{x + 3}$ for $x \ge 1$. What is the range of $f$?`, [r`$f(x) \ge \tfrac{1}{2}$`, r`$f(x) \le \tfrac{1}{2}$`, r`$f(x) > 0$`, r`$0 < f(x) \le \tfrac{1}{2}$`], 3,
      r`$f(1) = \frac{1}{2}$. As $x$ increases, $f(x)$ gets smaller and approaches $0$ without reaching it, so $0 < f(x) \le \frac{1}{2}$.`),
    written("func-w3", r`The functions $f$ and $g$ are defined for all real $x$ by $f(x) = 2x + 3$ and $g(x) = x^2 - 1$.

Solve the equation $gf(x) = 24$.`,
      [["M1", r`Forms $gf(x) = (2x + 3)^2 - 1$, in the correct order`], ["A1", r`$x^2 + 3x - 4 = 0$ or $(2x + 3)^2 = 25$`, ["M1"]], ["M2", r`Solves their quadratic, or takes both square roots`], ["A2", r`$x = 1$ and $x = -4$`, ["M2"]]],
      r`$gf(x) = (2x + 3)^2 - 1 = 24$, so $(2x + 3)^2 = 25$ and $2x + 3 = \pm 5$. Therefore $x = 1$ or $x = -4$.`,
      ["Finding fg(x) instead of gf(x)", "Taking only the positive square root"]),
    written("func-w4", r`The curve $y = x^2$ is translated by $\begin{pmatrix} 3 \\ -2 \end{pmatrix}$ and then stretched parallel to the $y$-axis with scale factor $2$.

Find the equation of the new curve in the form $y = ax^2 + bx + c$.`,
      [["B1", r`$(x - 3)^2$ seen`], ["B2", r`$y = (x - 3)^2 - 2$ after the translation`], ["M1", r`Multiplies the whole of their expression by $2$`], ["A1", r`$y = 2x^2 - 12x + 14$`, ["M1"]]],
      r`The translation gives $y = (x - 3)^2 - 2$. The stretch multiplies every $y$-value by $2$:

$$y = 2(x - 3)^2 - 4 = 2x^2 - 12x + 14$$`,
      ["Using (x + 3)²", "Doubling only the squared term and leaving −2 unchanged"]),
  ],
  series: [
    mcq("ser-m4", r`What is the sum of the first $5$ terms of the geometric progression $3, 6, 12, \dots$?`, [r`$45$`, r`$96$`, r`$93$`, r`$189$`], 2,
      r`$S_5 = \dfrac{3(2^5 - 1)}{2 - 1} = 3 \times 31 = 93$.`),
    mcq("ser-m5", r`What is the term independent of $x$ in the expansion of $\left(x + \dfrac{2}{x}\right)^4$?`, [r`$6$`, r`$24$`, r`$12$`, r`$16$`], 1,
      r`The powers of $x$ cancel when there are two of each: $\binom{4}{2}x^2\left(\dfrac{2}{x}\right)^2 = 6 \times 4 = 24$.`),
    written("ser-w4", r`In the expansion of $(1 + ax)^6$, where $a$ is a positive constant, the coefficient of $x^2$ is $60$.

Find the value of $a$ and the coefficient of $x^3$.`,
      [["M1", r`Uses $\binom{6}{2}a^2 = 60$`], ["A1", r`$a = 2$`, ["M1"]], ["M2", r`Uses $\binom{6}{3}a^3$ with their $a$`], ["A2", r`$160$`, ["M2"]]],
      r`$\binom{6}{2}a^2 = 15a^2 = 60$, so $a^2 = 4$ and $a = 2$ because $a$ is positive.

The coefficient of $x^3$ is $\binom{6}{3} \times 2^3 = 20 \times 8 = 160$.`,
      ["Forgetting to square a", "Giving a = ±2"]),
    written("ser-w5", r`The third term of an arithmetic progression is $11$ and the eighth term is $31$.

(a) Find the first term and the common difference. [3]

(b) Find the sum of the first $15$ terms. [2]`,
      [["M1", r`Forms $a + 2d = 11$ and $a + 7d = 31$`], ["A1", r`$d = 4$`, ["M1"]], ["A2", r`$a = 3$`, ["M1"]], ["M2", r`Uses a correct sum formula with their $a$ and $d$ and $n = 15$`], ["A3", r`$465$`, ["M2"]]],
      r`**(a)** $a + 2d = 11$ and $a + 7d = 31$. Subtracting, $5d = 20$, so $d = 4$ and $a = 3$.

**(b)** $S_{15} = \frac{15}{2}\left[2(3) + 14(4)\right] = \frac{15}{2} \times 62 = 465$`,
      ["Using a + 3d for the third term", "Using n instead of n − 1 in the sum formula"]),
  ],
  "coordinate-geometry": [
    mcq("coord-m4", r`What is the equation of the line through $(2, -3)$ with gradient $4$?`, [r`$y = 4x - 11$`, r`$y = 4x - 3$`, r`$y = 4x + 5$`, r`$y = 4x + 11$`], 0,
      r`$y + 3 = 4(x - 2)$, so $y = 4x - 11$.`),
    mcq("coord-m5", r`The midpoint of $AB$ is $(1, 2)$ and $A$ is $(-3, 5)$. What are the coordinates of $B$?`, [r`$(-1, 3.5)$`, r`$(4, -3)$`, r`$(5, -1)$`, r`$(-7, 8)$`], 2,
      r`From $A$ to the midpoint is $4$ right and $3$ down. Doing the same again from the midpoint gives $(5, -1)$.`),
    mcq("coord-m6", r`The points $(0, 0)$ and $(6, 8)$ are the ends of a diameter of a circle. What is its equation?`, [r`$(x - 6)^2 + (y - 8)^2 = 100$`, r`$(x - 3)^2 + (y - 4)^2 = 100$`, r`$(x + 3)^2 + (y + 4)^2 = 25$`, r`$(x - 3)^2 + (y - 4)^2 = 25$`], 3,
      r`The centre is the midpoint, $(3, 4)$. The diameter is $\sqrt{36 + 64} = 10$, so the radius is $5$ and $r^2 = 25$.`),
    written("coord-w3", r`The line $y = x + 1$ meets the circle $x^2 + y^2 = 25$ at the points $P$ and $Q$.

Find the exact length of $PQ$.`,
      [["M1", "Substitutes the line into the circle"], ["A1", r`$x^2 + x - 12 = 0$ or equivalent`, ["M1"]], ["A2", r`Points $(3, 4)$ and $(-4, -3)$`, ["M1"]], ["M2", "Uses the distance formula with their two points"], ["A3", r`$7\sqrt{2}$ or $\sqrt{98}$`, ["M2"]]],
      r`$x^2 + (x + 1)^2 = 25$ gives $2x^2 + 2x - 24 = 0$, so $x^2 + x - 12 = (x - 3)(x + 4) = 0$.

The points are $(3, 4)$ and $(-4, -3)$, so $PQ = \sqrt{7^2 + 7^2} = 7\sqrt{2}$.`,
      ["Expanding (x + 1)² as x² + 1", "Giving a decimal when an exact length is asked for"]),
    written("coord-w4", r`The line $y = 2x + k$ is a tangent to the circle $x^2 + y^2 = 20$.

Find the possible values of the constant $k$.`,
      [["M1", "Substitutes the line into the circle"], ["A1", r`$5x^2 + 4kx + k^2 - 20 = 0$`, ["M1"]], ["M2", r`Uses $b^2 - 4ac = 0$ on their quadratic (or sets the distance from the centre equal to the radius)`], ["A2", r`$k^2 = 100$`, ["M2"]], ["A3", r`$k = \pm 10$`, ["M2"]]],
      r`$x^2 + (2x + k)^2 = 20$ gives $5x^2 + 4kx + k^2 - 20 = 0$.

For a tangent the discriminant is zero:

$$16k^2 - 20(k^2 - 20) = 0 \;\Rightarrow\; 4k^2 = 400 \;\Rightarrow\; k = \pm 10$$`,
      ["Losing the 4kx term when expanding", "Giving only the positive value"]),
  ],
  "circular-measure": [
    mcq("circ-m4", r`What is $2.5$ radians in degrees, to 1 decimal place?`, [r`$71.6^\circ$`, r`$450.0^\circ$`, r`$143.2^\circ$`, r`$286.5^\circ$`], 2,
      r`$2.5 \times \dfrac{180}{\pi} = 143.2^\circ$.`),
    mcq("circ-m5", r`A sector has area $27$ cm² and angle $1.5$ radians. What is its radius?`, [r`$6$ cm`, r`$18$ cm`, r`$36$ cm`, r`$4.24$ cm`], 0,
      r`$\frac{1}{2}r^2(1.5) = 27$ gives $r^2 = 36$, so $r = 6$ cm.`),
    mcq("circ-m6", r`A sector has radius $4$ cm and angle $3$ radians. What is its perimeter?`, [r`$12$ cm`, r`$20$ cm`, r`$24$ cm`, r`$16$ cm`], 1,
      r`The arc is $4 \times 3 = 12$ cm. Adding two radii gives $12 + 8 = 20$ cm.`),
    written("circ-w3", r`A circle has centre $O$ and radius $6$ cm. The chord $AB$ has length $6$ cm.

Find the exact area of the minor segment cut off by $AB$.`,
      [["B1", r`Angle $AOB = \frac{\pi}{3}$`], ["M1", r`Uses $\frac{1}{2}r^2\theta$ with their angle in radians`], ["A1", r`Sector area $6\pi$`, ["M1"]], ["M2", r`Subtracts the triangle, e.g. $\frac{1}{2} \times 6^2 \times \sin\frac{\pi}{3}$`], ["A2", r`$6\pi - 9\sqrt{3}$ cm²`, ["M2"]]],
      r`$OA = OB = AB = 6$, so the triangle is equilateral and angle $AOB = \frac{\pi}{3}$.

The sector has area $\frac{1}{2}(36)\left(\frac{\pi}{3}\right) = 6\pi$. The triangle has area $\frac{1}{2}(36)\left(\frac{\sqrt{3}}{2}\right) = 9\sqrt{3}$.

The segment has area $6\pi - 9\sqrt{3}$ cm².`,
      ["Missing that the triangle is equilateral", "Giving a decimal instead of an exact answer"]),
    written("circ-w4", r`A circle has centre $O$ and radius $5$ cm. $PT$ is a tangent to the circle at $T$, and angle $TOP = 0.9$ radians. The line $OP$ cuts the circle at $Q$.

Find the area of the region bounded by $PT$, $PQ$ and the arc $TQ$.`,
      [["M1", r`$PT = 5\tan 0.9$`], ["M2", r`Triangle area $\frac{1}{2} \times 5 \times$ their $PT$`], ["M3", r`Subtracts the sector $\frac{1}{2} \times 5^2 \times 0.9$`], ["A1", r`$4.50$ cm²`, ["M1", "M2", "M3"]]],
      r`A tangent meets the radius at right angles, so $PT = 5\tan 0.9 = 6.301$.

The triangle has area $\frac{1}{2}(5)(6.301) = 15.75$. The sector has area $\frac{1}{2}(25)(0.9) = 11.25$.

The region has area $15.75 - 11.25 = 4.50$ cm².`,
      ["Using sine instead of tangent", "Leaving the calculator in degrees"]),
  ],
  trigonometry: [
    mcq("trig-m4", r`What is the exact value of $\sin 240^\circ$?`, [r`$\tfrac{\sqrt{3}}{2}$`, r`$-\tfrac{\sqrt{3}}{2}$`, r`$-\tfrac{1}{2}$`, r`$\tfrac{1}{2}$`], 1,
      r`$240^\circ$ is in the third quadrant, where sine is negative. The related angle is $60^\circ$, so $\sin 240^\circ = -\sin 60^\circ = -\frac{\sqrt{3}}{2}$.`),
    mcq("trig-m5", r`What is the greatest value of $3 - 2\cos x$?`, [r`$1$`, r`$3$`, r`$2$`, r`$5$`], 3,
      r`$\cos x$ is at least $-1$, and subtracting $2 \times (-1)$ adds $2$. The greatest value is $3 + 2 = 5$.`),
    mcq("trig-m6", r`Which expression is identical to $(\sin\theta + \cos\theta)^2$?`, [r`$1 + 2\sin\theta\cos\theta$`, r`$1$`, r`$\sin^2\theta - \cos^2\theta$`, r`$1 + \sin\theta\cos\theta$`], 0,
      r`Expanding gives $\sin^2\theta + 2\sin\theta\cos\theta + \cos^2\theta$, and $\sin^2\theta + \cos^2\theta \equiv 1$.`),
    written("trig-w3", r`Solve the equation $2\cos^2 x + \sin x = 1$ for $0^\circ \le x \le 360^\circ$.`,
      [["M1", r`Uses $\cos^2 x = 1 - \sin^2 x$`], ["A1", r`$2\sin^2 x - \sin x - 1 = 0$`, ["M1"]], ["M2", r`Solves their three-term quadratic in $\sin x$`], ["A2", r`$x = 90^\circ$`, ["M2"]], ["A3", r`$x = 210^\circ$ and $330^\circ$, no extra solutions in range`, ["M2"]]],
      r`$$2(1 - \sin^2 x) + \sin x = 1 \;\Rightarrow\; 2\sin^2 x - \sin x - 1 = 0 \;\Rightarrow\; (2\sin x + 1)(\sin x - 1) = 0$$

$\sin x = 1$ gives $x = 90^\circ$. $\sin x = -\frac{1}{2}$ gives $x = 210^\circ$ and $x = 330^\circ$.`,
      ["Giving −30° as an answer", "Dividing by sin x"]),
    written("trig-w4", r`Solve the equation $\tan 2x = 1$ for $0^\circ \le x \le 180^\circ$. Show your working.`,
      [["M1", r`$2x = 45^\circ$`], ["M2", r`Finds a second value of $2x$ in $0^\circ$ to $360^\circ$ by adding $180^\circ$`], ["A1", r`$x = 22.5^\circ$ and $112.5^\circ$ only`, ["M1", "M2"]]],
      r`If $0^\circ \le x \le 180^\circ$ then $0^\circ \le 2x \le 360^\circ$. In that range $2x = 45^\circ$ or $225^\circ$, so $x = 22.5^\circ$ or $112.5^\circ$.`,
      ["Not extending the range for 2x, so losing 112.5°", "Halving 45° before looking for the second solution"]),
  ],
  differentiation: [
    mcq("diff-m4", r`$y = \dfrac{6}{x^2}$. What is $\dfrac{dy}{dx}$?`, [r`$\dfrac{3}{x}$`, r`$-\dfrac{12}{x}$`, r`$-\dfrac{12}{x^3}$`, r`$\dfrac{12}{x^3}$`], 2,
      r`$y = 6x^{-2}$, so $\dfrac{dy}{dx} = -12x^{-3} = -\dfrac{12}{x^3}$.`),
    mcq("diff-m5", r`What is the equation of the tangent to $y = x^2 - 3x$ at the point where $x = 2$?`, [r`$y = x - 4$`, r`$y = x + 2$`, r`$y = -x$`, r`$y = 2x - 6$`], 0,
      r`At $x = 2$, $y = -2$. The gradient is $2x - 3 = 1$. So $y + 2 = 1(x - 2)$, giving $y = x - 4$.`),
    mcq("diff-m6", r`$y = 2x^3 - 5x^2$. What is $\dfrac{d^2y}{dx^2}$?`, [r`$6x^2 - 10x$`, r`$12x - 10$`, r`$12x$`, r`$6x - 10$`], 1,
      r`$\dfrac{dy}{dx} = 6x^2 - 10x$, and differentiating again gives $12x - 10$.`),
    written("diff-w3", r`A closed box has a square base of side $x$ cm and height $h$ cm. Its volume is $216$ cm³.

(a) Show that its total surface area is $A = 2x^2 + \dfrac{864}{x}$. [2]

(b) Find the value of $x$ for which $A$ is stationary and the value of $A$ at this point, and show that it is a minimum. [5]`,
      [["B1", r`$h = \frac{216}{x^2}$`], ["B2", r`Substitutes into $A = 2x^2 + 4xh$ and reaches the given result`], ["M1", r`Differentiates, with at least one term correct`], ["A1", r`$\frac{dA}{dx} = 4x - \frac{864}{x^2}$`, ["M1"]], ["M2", r`Sets their derivative to zero and solves for $x$`], ["A2", r`$x = 6$ and $A = 216$`, ["M2"]], ["B3", r`Shows it is a minimum, e.g. $\frac{d^2A}{dx^2} = 4 + \frac{1728}{x^3} > 0$`]],
      r`**(a)** $x^2h = 216$, so $h = \dfrac{216}{x^2}$. Then $A = 2x^2 + 4xh = 2x^2 + \dfrac{864}{x}$.

**(b)** $\dfrac{dA}{dx} = 4x - \dfrac{864}{x^2} = 0$ gives $x^3 = 216$, so $x = 6$. Then $A = 72 + 144 = 216$ cm².

$\dfrac{d^2A}{dx^2} = 4 + \dfrac{1728}{x^3}$, which is $12$ at $x = 6$. It is positive, so this is a minimum.`,
      ["Leaving out the top or bottom of the box", "Not justifying the minimum"]),
    written("diff-w4", r`A curve has equation $y = 4x + \dfrac{9}{x}$ for $x > 0$.

Find the coordinates of the stationary point and determine its nature.`,
      [["M1", r`Differentiates to get $4 - \frac{9}{x^2}$`], ["M2", r`Sets their derivative to zero and solves for $x$`], ["A1", r`$\left(\frac{3}{2}, 12\right)$`, ["M1", "M2"]], ["B1", r`Minimum, with a valid reason such as $\frac{d^2y}{dx^2} = \frac{18}{x^3} > 0$`]],
      r`$\dfrac{dy}{dx} = 4 - \dfrac{9}{x^2} = 0$ gives $x^2 = \frac{9}{4}$, so $x = \frac{3}{2}$ since $x > 0$. Then $y = 6 + 6 = 12$.

$\dfrac{d^2y}{dx^2} = \dfrac{18}{x^3}$ is positive when $x = \frac{3}{2}$, so $\left(\frac{3}{2}, 12\right)$ is a minimum.`,
      ["Differentiating 9/x as 9", "Stating the nature without a reason"]),
  ],
  integration: [
    mcq("int-m4", r`What is the value of $\displaystyle\int_0^2 (3x^2 + 1)\,dx$?`, ["12", "13", "8", "10"], 3,
      r`$\left[x^3 + x\right]_0^2 = 8 + 2 = 10$.`),
    mcq("int-m5", r`What is $\displaystyle\int \frac{6}{x^3}\,dx$?`, [r`$-\dfrac{3}{x^2} + c$`, r`$\dfrac{3}{x^2} + c$`, r`$-\dfrac{18}{x^4} + c$`, r`$-\dfrac{3}{x^4} + c$`], 0,
      r`$\displaystyle\int 6x^{-3}\,dx = \dfrac{6x^{-2}}{-2} + c = -\dfrac{3}{x^2} + c$.`),
    written("int-w4", r`A curve has gradient $\dfrac{dy}{dx} = \dfrac{12}{(2x + 1)^2}$ and passes through the point $(1, 3)$.

Find the equation of the curve.`,
      [["M1", r`Integrates to the form $k(2x + 1)^{-1}$`], ["A1", r`$-\frac{6}{2x + 1}$`, ["M1"]], ["M2", r`Substitutes $(1, 3)$ into their integral including $+\,c$`], ["A2", r`$y = 5 - \frac{6}{2x + 1}$`, ["M2"]]],
      r`$$y = \int 12(2x + 1)^{-2}\,dx = \frac{12(2x + 1)^{-1}}{-1 \times 2} + c = -\frac{6}{2x + 1} + c$$

At $(1, 3)$: $3 = -2 + c$, so $c = 5$ and $y = 5 - \dfrac{6}{2x + 1}$.`,
      ["Forgetting to divide by 2, the coefficient of x", "Losing the negative sign from the new power"]),
    written("int-w5", r`The region bounded by the curve $y = x^2$, the $y$-axis and the line $y = 4$, for $x \ge 0$, is rotated through $360^\circ$ about the $y$-axis.

Find the exact volume of the solid formed.`,
      [["M1", r`Uses $V = \pi\int x^2\,dy$ with $x^2 = y$`], ["A1", r`Integral $\frac{1}{2}y^2$ with limits $0$ and $4$`, ["M1"]], ["A2", r`$8\pi$`, ["M1"]]],
      r`About the $y$-axis, $V = \pi\displaystyle\int x^2\,dy$, and here $x^2 = y$:

$$V = \pi\int_0^4 y\,dy = \pi\left[\tfrac{1}{2}y^2\right]_0^4 = 8\pi$$`,
      ["Rotating about the x-axis instead", "Using x-limits 0 and 2 with dy"]),
  ],
};
