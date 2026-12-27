"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { isStrongPassword } from "@/lib/utils/password";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "./session";

export type FormState = { message?: string };
const text = (data: FormData, name: string) => String(data.get(name) ?? "").trim();

export async function signIn(_: FormState, data: FormData): Promise<FormState> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email: text(data, "email"), password: String(data.get("password")) });
  if (error) return { message: "Login failed. Check your email and password, and confirm your email first." };
  redirect(data.get("next") === "checkout" ? "/checkout" : "/account");
}

export async function signUp(_: FormState, data: FormData): Promise<FormState> {
  const password = String(data.get("password"));
  const phone = text(data, "phone");
  if (!isStrongPassword(password)) return { message: "Your password does not meet all the rules." };
  if (password !== data.get("confirm")) return { message: "The passwords do not match." };
  if (!/^(\+255|0)[67]\d{8}$/.test(phone)) return { message: "Enter a phone number such as 0712345678." };
  const supabase = await createClient();
  const origin = (await headers()).get("origin");
  const { data: result, error } = await supabase.auth.signUp({
    email: text(data, "email"),
    password,
    options: { data: { full_name: text(data, "name"), phone }, emailRedirectTo: `${origin}/auth/callback` },
  });
  if (error) return { message: "We could not create the account. Please try again later." };
  if (result.session) redirect("/account");
  return { message: "Check your email and open the confirmation link, then log in." };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/account/login");
}

export async function updateProfile(_: FormState, data: FormData): Promise<FormState> {
  const { supabase, userId } = await requireUser();
  const { error } = await supabase
    .from("profiles")
    .update({ full_name: text(data, "name").slice(0, 100), phone: text(data, "phone").slice(0, 20) })
    .eq("id", userId);
  if (error) return { message: "Could not save. Please try again." };
  revalidatePath("/account");
  return { message: "Profile saved." };
}

export async function requestReset(_: FormState, data: FormData): Promise<FormState> {
  const supabase = await createClient();
  const origin = (await headers()).get("origin");
  await supabase.auth.resetPasswordForEmail(text(data, "email"), { redirectTo: `${origin}/auth/callback?next=/account/password` });
  // Same answer either way, so nobody can find out which emails have accounts.
  return { message: "If that email has an account, a reset link is on its way." };
}

export async function updatePassword(_: FormState, data: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const password = String(data.get("password"));
  if (!isStrongPassword(password)) return { message: "Use 8+ characters with a capital letter, a small letter and a number." };
  const { error } = await supabase.auth.updateUser({ password });
  return { message: error ? "Could not change the password. Request a new link." : "Password changed." };
}
