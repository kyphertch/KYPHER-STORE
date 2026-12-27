import "server-only";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function requireUser() {
  await connection(); // Account data is read only for a real request, never while prerendering.
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) redirect("/account/login");
  return { supabase, userId: data.claims.sub };
}

export async function requireAdmin() {
  const { supabase, userId } = await requireUser();
  const { data } = await supabase.from("profiles").select("role").eq("id", userId).single();
  if (data?.role !== "admin") notFound();
  return supabase;
}
