import { z } from "zod";

const image = z.object({
  mediaType: z.enum(["image/jpeg", "image/png", "image/webp"], "Photos must be JPG, PNG or WebP."),
  data: z.string().max(2_500_000, "Each photo must be under 1.8 MB.").regex(/^[A-Za-z0-9+/]+={0,2}$/, "A photo could not be read."),
});

const point = z.object({
  id: z.string().min(1).max(6),
  type: z.enum(["M", "A", "B"]),
  marks: z.number().int().min(1).max(10),
  description: z.string().max(600),
  dependsOn: z.array(z.string().max(6)).max(6).optional(),
  followThrough: z.boolean().optional(),
});

export const MarkBody = z.object({
  source: z.discriminatedUnion("type", [
    z.object({ type: z.literal("bank"), questionId: z.string().max(60) }),
    z.object({ type: z.literal("generated"), prompt: z.string().min(1).max(4000), scheme: z.array(point).min(1).max(12) }),
    z.object({
      type: z.literal("custom"),
      prompt: z.string().trim().min(1, "Paste the question first.").max(4000, "The question is too long."),
      schemeText: z.string().trim().min(1, "Paste the mark scheme first.").max(6000, "The mark scheme is too long."),
    }),
  ]),
  answerText: z.string().max(6000, "Keep your typed answer under 6,000 characters."),
  images: z.array(image).max(2, "Add no more than 2 photos."),
});

export const GenerateBody = z.object({
  subject: z.string().max(60),
  topic: z.string().max(60),
  difficulty: z.enum(["easier", "standard", "harder"]),
  kind: z.enum(["mcq", "written"]),
});

export const TutorBody = z.object({
  messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(6000) })).min(1).max(24),
  context: z.string().max(9000).optional(), // the question, answer and marks being discussed
  progress: z.array(z.object({ topic: z.string().max(80), percent: z.number().min(0).max(100), questions: z.number().int().min(0) })).max(40).optional(),
});

export const AttemptSchema = z
  .object({
    id: z.uuid(),
    questionId: z.string().min(1).max(60),
    subject: z.string().min(1).max(60),
    topic: z.string().min(1).max(60),
    kind: z.enum(["mcq", "written"]),
    mode: z.enum(["auto", "ai", "self"]),
    score: z.number().int().min(0).max(100),
    maxScore: z.number().int().min(1).max(100),
    createdAt: z.iso.datetime(),
  })
  .refine((a) => a.score <= a.maxScore, "The score is higher than the marks available.");

export const AttemptsBody = z.object({ attempts: z.array(AttemptSchema).min(1).max(500) });

export const ReportBody = z.object({
  questionId: z.string().min(1).max(60),
  pointId: z.string().min(1).max(8),
  awarded: z.number().int().min(0).max(10),
  description: z.string().max(600),
  evidence: z.string().max(1000),
  reason: z.string().max(1000),
  note: z.string().max(500),
});
