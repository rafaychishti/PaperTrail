import type { Metadata } from "next";
import { CustomMark } from "@/components/CustomMark";

export const metadata: Metadata = { title: "Mark my own question", description: "Paste a question and its mark scheme, add your answer, and see each mark point." };

export default function Mark() {
  return (
    <div className="narrow page-top pb-24">
      <div className="mb-10 text-center"><h1 className="h-band">Mark my own question</h1><p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-muted">Got a question from class or a past paper? Add its mark scheme and your answer to see where the marks went.</p></div>
      <CustomMark />
    </div>
  );
}
