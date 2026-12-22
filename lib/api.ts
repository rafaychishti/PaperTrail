import "server-only";
import { NextResponse } from "next/server";
import type { z } from "zod";
import { readJsonObject } from "./request";

export const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Rejects cross-site calls, oversized bodies and anything that doesn't match the schema. */
export async function readBody<T extends z.ZodType>(req: Request, schema: T, maxBytes = 64_000): Promise<{ data: z.infer<T>; error?: never } | { data?: never; error: NextResponse }> {
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return { error: fail("This request came from another site.", 403) };
  const raw = await readJsonObject(req, maxBytes);
  if (raw.error === "too_large") return { error: fail("That's too large to send. Try a smaller photo or a shorter answer.", 413) };
  if (raw.error) return { error: fail("The request could not be read.", 400) };
  const parsed = schema.safeParse(raw.body);
  if (!parsed.success) return { error: fail(parsed.error.issues[0]?.message ?? "Something in that request wasn't valid.", 400) };
  return { data: parsed.data };
}
