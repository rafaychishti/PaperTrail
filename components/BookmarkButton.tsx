"use client";

import { useState, useTransition } from "react";
import { toggleBookmark } from "@/app/bookmarks/actions";

type Props = {
  itemType: "question" | "note" | "flashcard";
  itemId: string;
  itemLabel?: string;
  initialBookmarked?: boolean;
};

export default function BookmarkButton({ itemType, itemId, itemLabel, initialBookmarked = false }: Props) {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [pending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      const result = await toggleBookmark(itemType, itemId, itemLabel);
      setBookmarked(result.bookmarked);
    });
  }

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      title={bookmarked ? "Remove bookmark" : "Save bookmark"}
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
        bookmarked
          ? "border-brand bg-brand text-white"
          : "border-rule bg-sheet text-muted hover:border-brand hover:text-brand"
      } disabled:opacity-50`}
    >
      <svg fill={bookmarked ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
      </svg>
    </button>
  );
}
