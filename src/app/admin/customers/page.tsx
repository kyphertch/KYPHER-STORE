import Link from "next/link";
import { AdminPage } from "@/components/admin/AdminPage";
import { formatPrice } from "@/lib/utils/format-price";
import { requireAdmin } from "@/services/session";

export default function Page() {
  return <AdminPage title="Customers"><Customers /></AdminPage>;
}

async function Customers() {
  const supabase = await requireAdmin();
  const [profiles, orders] = await Promise.all([
    supabase.from("profiles").select("id, full_name, phone").eq("role", "customer").order("created_at", { ascending: false }),
    supabase.from("orders").select("user_id, reference, total, status").not("user_id", "is", null),
  ]);
  if (profiles.error || orders.error) throw new Error("Could not load customers.");
  if (!profiles.data.length) return <p>No customer accounts yet.</p>;

  return (
    <ul className="divide-y divide-slate-200">
      {profiles.data.map((customer) => {
        const history = orders.data.filter((o) => o.user_id === customer.id);
        return (
          <li key={customer.id} className="py-3">
            <details>
              <summary>{customer.full_name || "No name"} {customer.phone} ({history.length} orders)</summary>
              <ul className="mt-2 pl-4">
                {history.map((o) => (
                  <li key={o.reference}>
                    <Link href={`/admin/orders/${o.reference}`} className="underline">{o.reference}</Link>, {o.status}, {formatPrice(o.total)}
                  </li>
                ))}
              </ul>
            </details>
          </li>
        );
      })}
    </ul>
  );
}
