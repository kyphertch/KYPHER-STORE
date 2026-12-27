export function getSupabaseEnv() {
  // Direct property access lets Next.js inline these values in browser code.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error("Supabase variables are missing. See .env.example.");
  }
  return { url, key };
}
