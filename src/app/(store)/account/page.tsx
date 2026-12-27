import Link from "next/link";
import { Suspense } from "react";
import { AccountForm } from "@/components/account/AccountForm";
import { Button } from "@/components/common/Button";
import { StatusBadge } from "@/components/orders/OrderStatus";
import { Container } from "@/components/common/Container";
import { formatPrice } from "@/lib/utils/format-price";
import { signOut, updateProfile } from "@/services/auth";
import { requireUser } from "@/services/session";

export const metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <Container className="max-w-2xl py-12">
      <h1 className="mb-6 text-3xl font-bold text-navy">Your account</h1>
      <Suspense fallback={<p>Loading your account…</p>}>
        <Account />
      </Suspense>
    </Container>
  );
}

async function Account() {
  const { supabase, userId } = await requireUser();
  const [profile, orders] = await Promise.all([
    supabase.from("profiles").select("full_name, phone").eq("id", userId).single(),
    supabase.from("orders").select("reference, status, total, delivery_fee_set, created_at").eq("user_id", userId).order("created_at", { ascending: false }),
  ]);
  if (profile.error || orders.error) throw new Error("Could not load your account.");

  return (
    <>
      <AccountForm
        action={updateProfile}
        submit="Save profile"
        fields={[
          { name: "name", label: "Full name", defaultValue: profile.data.full_name ?? "" },
          { name: "phone", label: "Phone number", type: "tel", defaultValue: profile.data.phone ?? "" },
        ]}
      />
      <h2 className="mt-10 mb-3 text-2xl font-bold text-navy">Your orders</h2>
      {!orders.data.length && <p>No orders yet.</p>}
      <ul className="grid gap-3">
        {orders.data.map((order) => (
          <li key={order.reference}>
            <Link href={`/account/orders/${order.reference}`} className="block rounded-md border border-slate-300 p-4 hover:border-electric">
              <span className="flex flex-wrap items-center justify-between gap-2">
                <strong>{order.reference}</strong>
                <StatusBadge status={order.status} />
              </span>
              <span className="mt-2 flex justify-between">
                <span>{new Date(order.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Dar_es_Salaam" })}</span>
                <span className="font-bold text-navy">{formatPrice(order.total)}{!order.delivery_fee_set && " + delivery"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <form action={signOut} className="mt-8">
        <Button type="submit" variant="outline">Log out</Button>
      </form>
    </>
  );
}
