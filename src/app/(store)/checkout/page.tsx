import { T } from "@/components/common/T";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { Container } from "@/components/common/Container";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <Container className="max-w-2xl py-12">
      <h1 className="mb-6 text-3xl font-bold text-navy"><T en="Checkout" sw="Kamilisha oda" /></h1>
      <Suspense fallback={<p>Loading…</p>}>
        <SignedInCheckout />
      </Suspense>
    </Container>
  );
}

async function SignedInCheckout() {
  await connection();
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) redirect("/account/login?next=checkout");
  return <CheckoutForm />;
}
