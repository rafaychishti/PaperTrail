import { ButtonLink } from "@/components/ui";
import { ScoreCircle } from "@/components/MarkedResult";

export default function NotFound() {
  return <div className="narrow page-top flex flex-col items-center pb-32 text-center"><ScoreCircle score={0} max={1} className="scale-125" /><h1 className="h-page mt-8">There’s no page here</h1><p className="mt-3 mb-8 leading-7 text-muted">The link may be old, or the address may have a typo.</p><ButtonLink href="/study" size="md">Browse the topics</ButtonLink></div>;
}
