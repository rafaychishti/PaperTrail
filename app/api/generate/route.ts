import { NextResponse } from "next/server";
import { AiError } from "@/lib/ai";
import { fail, readBody } from "@/lib/api";
import { getTopic } from "@/lib/content";
import { aiProvider } from "@/lib/env";
import { generateQuestion } from "@/lib/generator";
import { checkLimit } from "@/lib/rate-limit";
import { GenerateBody } from "@/lib/schemas";

export const maxDuration = 60;

export async function POST(req: Request) {
  if (!aiProvider()) return fail("New questions need the AI, which isn't switched on yet.", 503);
  const { data, error } = await readBody(req, GenerateBody);
  if (error) return error;
  const found = getTopic(data.subject, data.topic);
  if (!found) return fail("That topic doesn't exist.", 404);
  const limited = await checkLimit(req, "generate");
  if (limited) return fail(limited, 429);
  try {
    const question = await generateQuestion(found.subject, found.topic, data.difficulty, data.kind);
    return question ? NextResponse.json(question) : fail("That question didn't pass our check, so we didn't show it. Try again.", 502);
  } catch (err) {
    if (err instanceof AiError) return fail(err.message, 502);
    console.error("Question generation failed:", err);
    return fail("We couldn't write a question just now. Try again.", 502);
  }
}
