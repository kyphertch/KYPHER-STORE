import { getReviews } from "@/services/reviews";
import { ReviewForm } from "./ReviewForm";

export async function Reviews({ productId }: { productId: string }) {
  const reviews = await getReviews(Number(productId));
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-navy">Customer reviews</h2>
      <p className="mt-2">{reviews.length ? `${average.toFixed(1)} out of 5 from recent verified buyers` : "No reviews yet."}</p>
      <ul className="divide-y divide-slate-200">
        {reviews.map((r) => (
          <li key={r.id} className="py-3">
            <p><span aria-label={`${r.rating} out of 5`} className="text-electric">{"★".repeat(r.rating)}</span> <strong>{r.author_name}</strong> · Verified buyer</p>
            <p className="break-words">{r.comment}</p>
          </li>
        ))}
      </ul>
      <ReviewForm key={productId} productId={productId} />
    </section>
  );
}
