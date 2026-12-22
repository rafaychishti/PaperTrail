import TutorChat from "./tutor-client";

export default function TutorPage() {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">AI Tutor</p>
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink">Ask your AI Maths tutor</h1>
      <p className="mt-1 text-sm text-muted">
        Cambridge 9709 specialist. Explains concepts, gives hints, reviews your performance.
      </p>
      <TutorChat />
    </div>
  );
}
