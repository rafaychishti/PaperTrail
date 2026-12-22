import { ArrowRight, Check, CircleCheck, ImageUp, Lightbulb, MessageCircle, PencilLine, X } from "lucide-react";
import type { ReactNode } from "react";
import { ScoreCircle } from "./MarkedResult";
import { cx } from "./ui";

/* Illustrations of the product, drawn in HTML so they stay sharp at any size.
   One question runs through all of them:
   2x² − 12x + 7 = 2[(x − 3)² − 9] + 7, where the student writes −9 + 7 = −2. */

const LINES = ["2x² − 12x + 7", "= 2[(x − 3)² − 9] + 7", "= 2(x − 3)² − 2", "min value = −2"];
const MARKS = [
  { code: "B1", ok: true, text: "a = 2" },
  { code: "M1", ok: true, text: "Completes the square" },
  { code: "A0", ok: false, text: "c should be −11" },
  { code: "B1", ok: true, text: "Minimum follows from c" },
];

export function HeroMock() {
  return (
    <div className="mock-frame aspect-[720/590] w-full max-w-[720px]" role="img" aria-label="A student photographs their working for a completing the square question. PaperTrail gives three marks out of four, and the tutor explains the lost mark.">
      <div className="mock-canvas text-ink" data-theme="light" aria-hidden>
        <div className="absolute top-0 left-[96px] w-[624px] overflow-hidden rounded-[20px] bg-paper shadow-[0_30px_80px_rgba(0,0,0,.55)]">
          <div className="flex h-10 items-center gap-2 bg-[#eceae3] px-4">
            <i className="size-3 rounded-full bg-[#e8695f]" /><i className="size-3 rounded-full bg-[#f0bd4e]" /><i className="size-3 rounded-full bg-[#62c065]" />
            <span className="ml-3 rounded-lg bg-white px-4 py-1 text-[11px] text-muted">Mathematics 9709 · Quadratics</span>
          </div>
          <div className="p-6 pl-[104px]">
            <p className="text-[12px] text-muted">Question 4 · 4 marks</p>
            <p className="mt-1 text-[16px] font-bold">Express 2x² − 12x + 7 in the form a(x + b)² + c.</p>
            <p className="text-[16px] font-bold">Hence state its minimum value.</p>
            <div className="mt-4 grid grid-cols-[1fr_232px] gap-4">
              <div className="ruled relative h-[212px] overflow-hidden rounded-2xl border border-line">
                <span className="hand absolute top-0 left-0 grid w-[52px] text-center text-[21px] text-red">{["B1", "M1", "A0", "B1"].map((m, i) => <span key={i}>{m}</span>)}</span>
                <div className="hand pt-0 pl-[64px] text-[22px] text-[#27348b]">{LINES.map((l, i) => <span key={l} className={cx("block w-fit whitespace-nowrap", i === 2 && "rounded-full px-1 outline-2 outline-red")}>{l}</span>)}</div>
                <ScoreCircle score={3} max={4} className="!absolute right-3 bottom-1 scale-90" />
              </div>
              <div className="rounded-2xl border border-line bg-white p-4">
                <p className="flex items-center justify-between text-[12px] font-bold text-link"><span className="flex items-center gap-1.5"><PencilLine className="size-3.5" />Marked</span><span className="rounded-full bg-partial-wash px-2.5 py-1 text-partial">3 / 4 marks</span></p>
                <ul className="mt-2.5 space-y-2 text-[12.5px]">
                  {MARKS.map((m, i) => <li key={i} className="flex items-center gap-2">{m.ok ? <Check className="size-4 text-ok-line" /> : <X className="size-4 text-red" />}<b className="w-6 font-semibold text-muted">{m.code}</b>{m.text}</li>)}
                </ul>
                <p className="mt-3 rounded-xl bg-wash px-3 py-2 text-[11.5px] leading-[17px]">Right method. One slip when you took the −9 out of the bracket.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-[150px] left-0 h-[388px] w-[180px] -rotate-3 rounded-[34px] bg-[#0b0a18] p-[7px] shadow-[0_30px_80px_rgba(0,0,0,.55)]">
          <div className="squared relative h-full overflow-hidden rounded-[27px]">
            <i className="absolute top-2 left-1/2 h-4 w-14 -translate-x-1/2 rounded-full bg-[#0b0a18]" />
            <div className="hand absolute inset-x-0 top-14 pl-3 text-[17px] leading-[30px] text-[#27348b]">{LINES.map((l) => <span key={l} className="block whitespace-nowrap">{l}</span>)}</div>
            {["top-12 left-1.5 border-t-2 border-l-2", "top-12 right-1.5 border-t-2 border-r-2", "top-[164px] left-1.5 border-b-2 border-l-2", "top-[164px] right-1.5 border-b-2 border-r-2"].map((c) => <i key={c} className={cx("absolute size-4 border-blue", c)} />)}
            <span className="absolute bottom-[78px] left-1/2 -translate-x-1/2 rounded-full bg-[#46464d] px-3 py-1 text-[10px] font-semibold whitespace-nowrap text-white">Photograph your working</span>
            <i className="absolute bottom-5 left-1/2 size-12 -translate-x-1/2 rounded-full border border-[#d6d3c8] bg-white shadow-md" />
          </div>
        </div>
        <div className="absolute right-0 bottom-0 w-[348px] rounded-[20px] bg-white p-4 text-[12.5px] leading-[19px] shadow-[0_30px_80px_rgba(0,0,0,.55)]">
          <p className="flex items-center gap-1.5 text-[11px] font-bold text-link"><MessageCircle className="size-3.5" />Tutor</p>
          <p className="mt-2 ml-auto w-fit rounded-2xl rounded-br-md bg-brand px-3 py-2 font-medium text-white">Why did I lose the A1?</p>
          <p className="mt-2 rounded-2xl rounded-bl-md bg-wash px-3 py-2">The −9 is inside the bracket, so the 2 multiplies it: −18 + 7 = <b>−11</b>, not −2. Your last mark still counts because it follows from your c.</p>
        </div>
      </div>
    </div>
  );
}

const Panel = ({ children }: { children: ReactNode }) => (
  <div data-theme="light" aria-hidden className="relative h-[324px] overflow-hidden bg-[linear-gradient(135deg,#e9e2ff,#dcebff_55%,#dcf6ea)] text-ink">{children}</div>
);
const Sheet = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cx("absolute top-6 left-1/2 h-[340px] w-[270px] -translate-x-1/2 rounded-t-3xl bg-paper p-4 shadow-lift", className)}>{children}</div>
);

export function StepChoose() {
  return (
    <Panel>
      <Sheet>
        <p className="font-semibold">Your practice set</p>
        <p className="mt-3 text-xs text-muted">Subject</p>
        <p className="mt-1 border-b border-line pb-2 text-sm font-semibold">Mathematics 9709</p>
        <p className="mt-3 text-xs text-muted">Topics</p>
        <div className="mt-2 space-y-2 text-sm font-medium">
          {[["Quadratics", true], ["Functions", false], ["Trigonometry", true], ["Integration", false]].map(([t, on]) => (
            <p key={String(t)} className={cx("flex items-center justify-between rounded-2xl border px-3 py-2.5", on ? "border-brand bg-brand-faint" : "border-line bg-white")}>{t}<span className={cx("grid size-5 place-items-center rounded-md border", on ? "border-brand bg-brand text-white" : "border-line-strong")}>{on && <Check className="size-3.5" />}</span></p>
          ))}
        </div>
      </Sheet>
      <span className="absolute top-9 right-3 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-lift">10 questions</span>
      <span className="absolute top-[92px] right-3 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-lift">20 minutes</span>
    </Panel>
  );
}
export function StepAnswer() {
  return (
    <Panel>
      <Sheet>
        <div className="flex items-center justify-between text-sm"><b>18:42</b><span className="rounded-full border border-line-strong px-2.5 py-0.5 text-xs font-semibold">4 / 10</span></div>
        <div className="mt-2.5 h-1.5 rounded-full bg-line"><div className="h-full w-2/5 rounded-full bg-ok-line" /></div>
        <p className="mt-4 text-sm leading-6 font-medium">Express 2x² − 12x + 7 in the form a(x + b)² + c.</p>
        <div className="ruled hand mt-3 h-32 overflow-hidden rounded-xl border border-line pl-16 text-xl whitespace-nowrap text-[#27348b]">{LINES.slice(0, 3).map((l) => <span key={l} className="block">{l}</span>)}</div>
        <p className="mt-3 flex items-center justify-center gap-2 rounded-full border border-line-strong bg-white py-2 text-sm font-semibold"><ImageUp className="size-4" />Add a photo</p>
      </Sheet>
    </Panel>
  );
}
export function StepReview() {
  return (
    <Panel>
      <Sheet>
        <div className="-mt-3 flex items-center gap-3"><ScoreCircle score={3} max={4} className="scale-75" /><p className="font-semibold">1 mark to find</p></div>
        <ul className="space-y-1.5 text-sm">{MARKS.map((m, i) => <li key={i} className="flex items-center gap-2">{m.ok ? <Check className="size-4 text-ok-line" /> : <X className="size-4 text-red" />}<b className="w-6 font-semibold">{m.code}</b><span className="text-muted">{m.text}</span></li>)}</ul>
      </Sheet>
      <div className="absolute inset-x-6 bottom-3 rounded-[20px] border border-blue bg-white px-4 py-2.5 text-sm leading-[21px] shadow-lift">
        <p className="flex items-center gap-2 font-semibold text-blue"><Lightbulb className="size-4" />Worked solution</p>
        <p className="mt-1 text-muted">2 × (−9) + 7 = −11</p>
        <p className="font-semibold">2(x − 3)² − 11</p>
      </div>
    </Panel>
  );
}

export function TutorPhone() {
  return (
    <div role="img" aria-label="Example chat. The tutor looks at a student's practice, finds that trigonometry is their weakest topic, and suggests a short set." className="mx-auto w-full max-w-[344px]">
      <div data-theme="light" aria-hidden className="rounded-[48px] border border-white/20 bg-[#05040d] p-2.5 text-ink shadow-[0_30px_80px_rgba(0,0,0,.55)]">
        <div className="rounded-[39px] bg-paper px-4 pt-3 pb-5 text-[13px] leading-5">
          <i className="mx-auto block h-7 w-24 rounded-full bg-[#05040d]" />
          <p className="mt-4 text-lg font-bold">Tutor</p>
          <p className="mt-3 ml-auto w-[80%] rounded-2xl rounded-br-md bg-brand px-3.5 py-2.5 font-medium text-white">Which topic should I work on next?</p>
          <p className="mt-2.5 w-[88%] rounded-2xl rounded-bl-md bg-wash px-3.5 py-2.5"><b>Trigonometry.</b> You have 9 of 21 marks there, against 82% on quadratics. Most of the lost marks are missing second solutions.</p>
          <p className="mt-2.5 ml-auto w-fit rounded-2xl rounded-br-md bg-brand px-3.5 py-2.5 font-medium text-white">Can you show me that?</p>
          <div className="mt-2.5 w-[92%] rounded-2xl rounded-bl-md bg-wash px-3.5 py-2.5">
            <p>If cos θ = ½, your calculator gives 60°. Cosine is also positive in the fourth quadrant, so:</p>
            <p className="hand my-1.5 text-center text-2xl text-link">360° − 60° = 300°</p>
            <p>Try one now?</p>
            <p className="mt-2 flex items-center justify-between rounded-xl border border-line bg-white px-3 py-2.5 font-semibold text-link">Trigonometry practice <ArrowRight className="size-4" /></p>
          </div>
          <p className="mt-5 rounded-full border border-line bg-white px-4 py-3 text-muted">Ask about a topic</p>
        </div>
      </div>
    </div>
  );
}
export const Tick = ({ children }: { children: ReactNode }) => <li className="flex items-center gap-2.5"><CircleCheck className="size-5 shrink-0 text-mint" aria-hidden />{children}</li>;
