import Link from "next/link";
import { AdminPage } from "@/components/admin/AdminPage";
import { StockBadge } from "@/components/admin/StockBadge";
import { formatPrice } from "@/lib/utils/format-price";
import { requireAdmin } from "@/services/session";

export default function Page() {
  return <AdminPage title="Products"><Products /></AdminPage>;
}

async function Products() {
  const supabase = await requireAdmin();
  const { data, error } = await supabase.from("products").select("id, name, price, stock, is_active").order("name");
  if (error) throw new Error("Could not load products.");

  return (
    <>
      <Link href="/admin/products/new" className="inline-flex min-h-11 items-center rounded-md bg-electric px-5 font-semibold text-white">Add a product</Link>
      <ul className="mt-4 grid gap-3">
        {data.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/products/${p.id}`} className="flex items-center justify-between gap-3 rounded-md border border-slate-300 p-4 hover:border-electric">
              <span>
                <strong className="block">{p.name}</strong>
                <span className="text-navy">{formatPrice(p.price)}</span>{!p.is_active && " · Hidden"}
              </span>
              <StockBadge stock={p.stock} />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
