"use server";

import Anthropic from "@anthropic-ai/sdk";
import { createAuthClient } from "@/lib/supabase-auth";
import { createClient } from "@supabase/supabase-js";

type Message = { role: "user" | "assistant"; content: string };

type Attempt = { topic: string; score: number; max_score: number; created_at: string };

async function getStudentContext(userId: string): Promise<string> {
  const serviceClient = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  const { data: attempts } = await serviceClient
    .from("attempts")
    .select("topic, score, max_score, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(50);

  if (!attempts || attempts.length === 0) return "The student has not attempted any questions yet.";

  const rows = attempts as Attempt[];

  const byTopic = new Map<string, { scores: number[]; maxScores: number[] }>();
  for (const a of rows) {
    if (!byTopic.has(a.topic)) byTopic.set(a.topic, { scores: [], maxScores: [] });
    byTopic.get(a.topic)!.scores.push(a.score);
    byTopic.get(a.topic)!.maxScores.push(a.max_score);
  }

  const topicSummaries = [...byTopic.entries()].map(([topic, data]) => {
    const totalScore = data.scores.reduce((s, v) => s + v, 0);
    const totalMax = data.maxScores.reduce((s, v) => s + v, 0);
    const pct = totalMax ? Math.round((totalScore / totalMax) * 100) : 0;
    return `- ${topic}: ${pct}% average (${data.scores.length} attempt${data.scores.length > 1 ? "s" : ""})`;
  }).join("\n");

  const studyDays = new Set(rows.map((a) => a.created_at.slice(0, 10))).size;
  const overallPct = rows.length
    ? Math.round(rows.reduce((s, a) => s + (a.max_score ? (a.score / a.max_score) * 100 : 0), 0) / rows.length)
    : 0;

  return `Student performance data (Cambridge A-Level Mathematics 9709):
- Total attempts: ${rows.length}
- Overall average: ${overallPct}%
- Study days: ${studyDays}
- By topic:
${topicSummaries}`;
}

export async function sendTutorMessage(messages: Message[]): Promise<{ text: string; error?: string }> {
  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    // Try to get student context if authenticated
    let studentContext = "";
    try {
      const supabase = await createAuthClient();
      if (supabase) {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          studentContext = await getStudentContext(user.id);
        }
      }
    } catch {
      // Not authenticated or error — proceed without context
    }

    const systemPrompt = `You are a friendly, expert Cambridge A-Level Mathematics tutor for the PaperTrail AI platform.

You specialise in Cambridge International AS & A Level Mathematics (syllabus 9709), particularly Pure Mathematics 1. Your subject areas are: Quadratics, Functions, Coordinate Geometry, Circular Measure, Trigonometry, Series, Differentiation, and Integration.

Your responsibilities:
- Answer mathematical questions clearly with step-by-step explanations
- Provide hints without giving away full answers when students are actively practising
- Help students understand where they went wrong
- Suggest practice topics based on the student's weaknesses
- Explain Cambridge exam technique and mark scheme conventions
- Motivate and encourage students

${studentContext ? `\nStudent context:\n${studentContext}\n\nUse this data to personalise your responses. Reference specific topics they've struggled with or done well in.` : ""}

Rules:
- Stay focused on academic subjects, especially Cambridge Mathematics
- Politely decline requests unrelated to studying or learning
- When explaining maths, use clear notation. Write equations like: x^2 + 5x + 6, not cryptic symbols
- Reference the student's actual performance when relevant
- Keep responses concise but complete — typically 3-6 paragraphs max
- End responses with a brief check question to confirm understanding (optional but encouraged)
- Always be encouraging; learning maths is hard

Disclaimer: Remind students you're an AI and to verify important answers with their teacher or textbook.`;

    const response = await client.messages.create({
      model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-6",
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const text = response.content
      .filter((block) => block.type === "text")
      .map((block) => (block as { type: "text"; text: string }).text)
      .join("");

    return { text };
  } catch (error) {
    console.error("Tutor error:", error);
    return { text: "", error: "Sorry, I couldn't respond right now. Please try again." };
  }
}
