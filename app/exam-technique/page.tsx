import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { Md } from "@/components/Md";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Exam technique", description: "What M, A and B marks reward, what command words ask for, and how to stop losing marks you deserve." };

const TEXT = `
## The three kinds of mark

Mathematics mark schemes split a question into small points. Each has a letter.

| Mark | What it rewards | How to earn it |
|---|---|---|
| **M** (method) | choosing and using a correct method | write the step down, even if you're unsure of the numbers |
| **A** (accuracy) | a correct result | depends on the method mark, so an answer with no method can score nothing |
| **B** (independent) | a correct fact or result on its own | state it clearly; it doesn't need a method mark |

**Follow through (ft)** means you can still earn a mark after an earlier slip, if the next step is right for *your* number. So never abandon a question because the first part looks wrong. Carry on with the value you have.

## Make your method visible

An examiner can only mark what is on the page.

1. Write the formula before you put numbers in.
2. Put one step on each line.
3. Show what you typed into the calculator, not only what came out.
4. Cross out with a single line. Don't scribble over something that might earn a mark.
5. If you need the answer to part (a) and don't have it, choose a sensible value, say so, and use it in part (b).

## Command words

| Word | What it wants |
|---|---|
| State | the answer, with no explanation |
| Calculate / Find | the answer, with working |
| Show that | every step, because the answer is already given |
| Hence | use the result you just found |
| Explain | a reason, linked to the point you made |
| Compare | similarities and differences, side by side |

For **explain** questions in Economics and Computer Science, a safe pattern is *point, then because*. The point earns one mark, and the reason earns the next.

## Accuracy

- Give non-exact answers to 3 significant figures, and angles in degrees to 1 decimal place, unless the question says otherwise.
- Keep extra figures in your working. Round once, at the end.
- If the question says "exact", leave surds, fractions and $\\pi$ in the answer.
- Check whether your calculator should be in degrees or radians.

## Use your time by the mark

Divide the minutes by the marks to get your pace. If a 4-mark question has taken twice its share, move on and come back. The first marks in the next question are usually easier to win than the last mark in this one.
`;

export default function Technique() {
  return (
    <Article title="Exam technique" lead="You can know the content and still lose marks. This is how scripts are marked, and how to give the examiner something to reward.">
      <Md>{TEXT}</Md>
      <div className="flex flex-wrap gap-3 pt-6"><ButtonLink href="/practice" size="md">Put it into practice</ButtonLink><ButtonLink href="/study" size="md" variant="outline">Browse the notes</ButtonLink></div>
    </Article>
  );
}
