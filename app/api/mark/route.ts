import { NextResponse } from "next/server";
import { AiError } from "@/lib/ai";
import { fail, readBody } from "@/lib/api";
import { findQuestion } from "@/lib/content";
import { aiProvider } from "@/lib/env";
import { markAnswer, type MarkInput } from "@/lib/marker";
import { checkLimit } from "@/lib/rate-limit";
import { MarkBody } from "@/lib/schemas";

export const maxDuration = 60;

export async function POST(req: Request) {
  if (!aiProvider()) return fail("AI marking isn't switched on yet. You can mark this one yourself.", 503);
  const { data, error } = await readBody(req, MarkBody, 4_200_000);
  if (error) return error;

  const { source, answerText, images } = data;
  if (!answerText.trim() && !images.length) return fail("Type your answer or add a photo of your working first.", 400);

  let input: MarkInput;
  if (source.type === "bank") {
    const found = findQuestion(source.questionId);
    if (!found || found.question.kind !== "written") return fail("That question doesn't exist.", 404);
    const { prompt, scheme, commonErrors } = found.question;
    input = { prompt, scheme, commonErrors, answerText, images };
  } else if (source.type === "generated") {
    input = { prompt: source.prompt, scheme: source.scheme, answerText, images };
  } else {
    input = { prompt: source.prompt, schemeText: source.schemeText, answerText, images };
  }

  const limited = await checkLimit(req, "mark");
  if (limited) return fail(limited, 429);

  try {
    return NextResponse.json(await markAnswer(input));
  } catch (err) {
    if (err instanceof AiError) return fail(err.message, 502);
    console.error("Marking failed:", err);
    return fail("The marking came back in a form we couldn't use. Your answer is still here, so try again.", 502);
  }
}
