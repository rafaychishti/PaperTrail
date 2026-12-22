import Link from "next/link";
import AssignmentForm from "./assignment-form";

export default function NewAssignmentPage() {
  return (
    <section className="py-8">
      <div className="flex items-center gap-3">
        <Link href="/teacher/assignments" className="text-sm text-muted hover:text-red">
          ← Assignments
        </Link>
      </div>
      <h1 className="mt-3 text-2xl font-bold">New assignment</h1>
      <AssignmentForm />
    </section>
  );
}
