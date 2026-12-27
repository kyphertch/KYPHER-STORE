"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import { Button } from "@/components/common/Button";
import { submitReview } from "@/services/review-actions";

const field = "w-full rounded-md border border-slate-400 bg-white p-3";

export function ReviewForm({ productId }: { productId: string }) {
  const [state, action, isPending] = useActionState(submitReview, {});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }

  return (
    <form onSubmit={submit} className="mt-5 grid max-w-md gap-3">
      <input type="hidden" name="product" value={productId} />
      <label>Your rating
        <select name="rating" required defaultValue="5" className={field}>
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"★".repeat(n)} ({n} of 5)</option>)}
        </select>
      </label>
      <label>Your review
        <textarea name="comment" required minLength={3} maxLength={500} rows={3} className={field} />
      </label>
      <p role="status">{state.message}</p>
      <Button type="submit" disabled={isPending}>{isPending ? "Saving…" : "Submit review"}</Button>
    </form>
  );
}
