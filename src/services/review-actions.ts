"use server";

import { updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { FormState } from "./auth";

export async function submitReview(_: FormState, data: FormData): Promise<FormState> {
  const supabase = await createClient();
  const { data: session } = await supabase.auth.getClaims();
  if (!session) return { message: "Log in to write a review." };
  const { error } = await supabase.rpc("submit_review", {
    p_product: Number(data.get("product")),
    p_rating: Number(data.get("rating")),
    p_comment: String(data.get("comment") ?? ""),
  });
  if (error) return { message: error.code === "P0001" ? error.message : "Write at least 3 characters and choose a rating." };
  updateTag("reviews");
  return { message: "Thank you. Your review is saved." };
}
