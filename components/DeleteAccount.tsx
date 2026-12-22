"use client";

import { useState } from "react";
import { Button } from "./ui";

export function DeleteAccount() {
  const [step, setStep] = useState<"idle" | "confirm" | "busy">("idle");
  const [error, setError] = useState("");
  const run = async () => {
    setStep("busy");
    const res = await fetch("/api/account", { method: "DELETE" }).catch(() => null);
    if (res?.ok) { window.location.assign("/"); return; }
    setError((await res?.json().catch(() => null))?.error ?? "Your account couldn't be deleted. Try again.");
    setStep("idle");
  };
  return (
    <>
      {step === "idle" ? <Button variant="danger" onClick={() => { setError(""); setStep("confirm"); }}>Delete my account</Button>
        : <div className="flex flex-wrap items-center gap-3"><p className="w-full leading-7">This deletes your account and every saved result, for good.</p><Button variant="danger" onClick={run} loading={step === "busy"}>Delete everything</Button><Button variant="outline" onClick={() => setStep("idle")}>Keep my account</Button></div>}
      {error && <p role="alert" className="mt-3 text-red">{error}</p>}
    </>
  );
}
