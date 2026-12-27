import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";

export async function getReviews(productId: number) {
  "use cache";
  cacheLife("minutes");
  cacheTag("reviews");
  const { data, error } = await createPublicClient()
    .from("reviews")
    .select("id, author_name, rating, comment")
    .eq("product_id", productId)
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) throw new Error("Could not load reviews.");
  return data;
}
