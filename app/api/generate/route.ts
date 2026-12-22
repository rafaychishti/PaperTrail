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
    return NextResponse.json(await generateQuestion(found.subject, found.topic, data.difficulty));
  } catch (err) {
    if (err instanceof AiError) return fail(err.message, 502);
    console.error("Question generation failed:", err);
    return fail("That question didn't pass our checks. Try again.", 502);
  }
}
