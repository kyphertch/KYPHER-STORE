import Link from "next/link";
import { StatusBadge } from "@/components/orders/OrderStatus";
import { formatPrice } from "@/lib/utils/format-price";

type Order = { reference: string; customer_name: string; status: string; total: number };

export function OrderList({ orders }: { orders: Order[] }) {
  if (!orders.length) return <p className="mt-3">No orders yet.</p>;
  return (
    <ul className="mt-3 grid gap-3">
      {orders.map((o) => (
        <li key={o.reference}>
          <Link href={`/admin/orders/${o.reference}`} className="block rounded-md border border-slate-300 p-4 hover:border-electric">
            <span className="flex flex-wrap items-center justify-between gap-2">
              <strong className="capitalize">{o.customer_name.toLowerCase()}</strong>
              <StatusBadge status={o.status} />
            </span>
            <span className="mt-2 flex flex-wrap justify-between gap-2">
              <span className="text-sm text-slate-600">{o.reference}</span>
              <span className="font-bold text-navy">{formatPrice(o.total)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
