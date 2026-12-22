"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <div className="narrow page-top pb-32 text-center"><h1 className="h-page">This page didn’t load</h1><p className="mt-3 mb-8 leading-7 text-muted">Your saved progress isn’t affected.</p><Button size="md" onClick={reset}>Try again</Button></div>;
}
