"use client";

import { Camera, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Button } from "./ui";

export type Photo = { mediaType: "image/jpeg"; data: string; preview: string };
const MAX = 2;

/** Shrinks a photo in the browser. Redrawing it also strips location data. */
async function shrink(file: File): Promise<Photo> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  let quality = 0.85;
  for (let side = 1600; ; side = Math.round(side * 0.8)) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const preview = canvas.toDataURL("image/jpeg", quality);
    const data = preview.slice(preview.indexOf(",") + 1);
    if (data.length < 1_800_000 || side < 600) {
      bitmap.close();
      return { mediaType: "image/jpeg", data, preview };
    }
    quality = 0.75;
  }
}

export function AnswerBox({ text, onText, photos, onPhotos, disabled, photosOn }: { text: string; onText: (v: string) => void; photos: Photo[]; onPhotos: (p: Photo[]) => void; disabled?: boolean; photosOn: boolean }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const add = async (files: FileList | null) => {
    if (!files?.length) return;
    setError("");
    setBusy(true);
    const room = MAX - photos.length;
    try {
      const added = await Promise.all([...files].slice(0, room).map(shrink));
      onPhotos([...photos, ...added]);
      if (files.length > room) setError(`You can add ${MAX} photos per question.`);
    } catch {
      setError("That photo couldn't be opened. Use a JPG or PNG.");
    }
    setBusy(false);
    if (input.current) input.current.value = "";
  };

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">Your working</label>
      <textarea id={id} value={text} onChange={(e) => onText(e.target.value)} disabled={disabled} maxLength={6000} rows={6} spellCheck={false}
        placeholder="Show each step on its own line. You can type x^2 for a power and sqrt() for a root."
        className="ruled mt-2 block w-full resize-y rounded-2xl border border-line-strong py-0 pr-4 pl-16 text-base !leading-8 disabled:opacity-70" />
      {photosOn && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => add(e.target.files)} />
          <Button variant="outline" onClick={() => input.current?.click()} disabled={disabled || photos.length >= MAX} loading={busy}><Camera className="size-4" aria-hidden />Add a photo of your working</Button>
          {photos.map((p, i) => (
            <span key={i} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.preview} alt={`Your working, photo ${i + 1}`} className="h-20 rounded-lg border border-line" />
              {!disabled && <button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => onPhotos(photos.filter((_, j) => j !== i))} className="absolute -top-3 -right-3 grid size-8 place-items-center rounded-full bg-ink text-paper"><X className="size-4" aria-hidden /></button>}
            </span>
          ))}
        </div>
      )}
      {error && <p role="alert" className="mt-2 text-sm text-red">{error}</p>}
    </div>
  );
}
