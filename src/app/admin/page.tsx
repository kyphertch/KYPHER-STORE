import { Banknote, Boxes, Clock, PackageCheck, ShoppingBag, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { AdminPage } from "@/components/admin/AdminPage";
import { OrderList } from "@/components/admin/OrderList";
import { StockBadge } from "@/components/admin/StockBadge";
import { formatPrice } from "@/lib/utils/format-price";
import { requireAdmin } from "@/services/session";

export default function Page() {
  return <AdminPage title="Overview"><Overview /></AdminPage>;
}

async function Overview() {
  const supabase = await requireAdmin();
  const [orders, products] = await Promise.all([
    supabase.from("orders").select("reference, customer_name, status, payment_status, total").order("created_at", { ascending: false }),
    supabase.from("products").select("id, name, stock"),
  ]);
  if (orders.error || products.error) throw new Error("Could not load the dashboard.");
  // Totals use up to the API row limit (1,000); move to a database view as orders grow.
  const stats: [string, LucideIcon, string | number][] = [
    ["Paid sales", Banknote, formatPrice(orders.data.filter((o) => o.payment_status === "paid" && o.status !== "cancelled").reduce((sum, o) => sum + o.total, 0))],
    ["Total orders", ShoppingBag, orders.data.length],
    ["Pending", Clock, orders.data.filter((o) => o.status === "pending").length],
    ["Delivered", PackageCheck, orders.data.filter((o) => o.status === "delivered").length],
    ["Products", Boxes, products.data.length],
  ];
  const low = products.data.filter((p) => p.stock <= 5);

  return (
    <>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([label, Icon, value]) => (
          <div key={label} className="rounded-md border border-slate-300 bg-surface p-4">
            <dt className="flex items-center gap-2 text-sm text-slate-600"><Icon aria-hidden className="size-4 text-electric" /> {label}</dt>
            <dd className="mt-2 text-2xl font-bold text-navy">{value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-8 text-xl font-bold text-navy">Low stock</h2>
      {!low.length && <p className="mt-3">All products are well stocked.</p>}
      <ul className="mt-3 grid gap-2">
        {low.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/products/${p.id}`} className="flex items-center justify-between gap-3 rounded-md border border-slate-300 p-3 hover:border-electric">
              {p.name} <StockBadge stock={p.stock} />
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mt-8 text-xl font-bold text-navy">Recent orders</h2>
      <OrderList orders={orders.data.slice(0, 5)} />
    </>
  );
}
