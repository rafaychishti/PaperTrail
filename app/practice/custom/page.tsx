import MarkingDesk from "@/components/MarkingDesk";
import { isDemo } from "@/lib/mode";

export default function CustomPracticePage() {
  return (
    <div className="max-w-3xl py-6">
      <h1 className="text-3xl font-bold">Mark your own question</h1>
      <p className="mt-2 text-muted">
        Working through a past paper you already have? Paste the question and its mark scheme, then
        write your answer. Photos of your working are never stored.
      </p>
      <div className="mt-8">
        <MarkingDesk questionId="custom" demo={isDemo()} />
      </div>
    </div>
  );
}
