import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminPage } from "@/components/admin/AdminPage";
import { StatusBadge } from "@/components/orders/OrderStatus";
import { Button } from "@/components/common/Button";
import { formatPrice } from "@/lib/utils/format-price";
import { whatsappLink } from "@/lib/utils/whatsapp";
import { saveOrder } from "@/services/admin";
import { requireAdmin } from "@/services/session";

type Props = { params: Promise<{ reference: string }>; searchParams: Promise<{ error?: string; saved?: string }> };
const field = "min-h-11 rounded-md border border-slate-400 bg-white px-3";

export default function Page(props: Props) {
  return <AdminPage title="Order details"><Order {...props} /></AdminPage>;
}

async function Order({ params, searchParams }: Props) {
  const supabase = await requireAdmin();
  const { reference } = await params;
  const { error, saved } = await searchParams;
  const { data: o } = await supabase.from("orders").select("*, order_items(id, product_name, quantity)").eq("reference", reference).maybeSingle();
  if (!o) notFound();

  return (
    <>
      <div className="mb-3"><StatusBadge status={o.status} /></div>
      <p className="font-bold">{o.reference}: {formatPrice(o.total)}</p>
      <p>{o.customer_name}, <a href={`tel:${o.phone}`} className="underline">{o.phone}</a> {o.email}</p>
      <p>{o.address}, {o.district}, {o.region}</p>
      {o.notes && <p>Note: {o.notes}</p>}
      <p>{o.payment_method === "cash" ? "Cash on Delivery" : "Mobile Money on Delivery"}</p>
      <a href={whatsappLink(o)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-green-700 px-5 font-semibold text-white">
        <MessageCircle aria-hidden className="size-5" /> Notify on WhatsApp
      </a>
      <p className="mt-1 text-sm">Save your changes first, so the message has the latest status and fee.</p>
      <Link href={`/account/orders/${o.reference}/receipt`} className="mt-3 block font-semibold underline">View receipt</Link>
      <ul className="my-4">{o.order_items.map((i: { id: number; product_name: string; quantity: number }) => <li key={i.id}>{i.quantity} × {i.product_name}</li>)}</ul>
      <form key={o.updated_at} action={saveOrder} className="flex flex-wrap items-end gap-3">
        <input type="hidden" name="reference" value={o.reference} />
        <label>Status<br />
          <select name="status" defaultValue={o.status} className={field}>
            {["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label>Payment<br />
          <select name="payment" defaultValue={o.payment_status} className={field}>
            <option>unpaid</option>
            <option>paid</option>
          </select>
        </label>
        <label>Delivery fee (TZS)<br />
          <input name="fee" type="number" min={0} defaultValue={o.delivery_fee_set ? o.delivery_fee : ""} className={field} />
        </label>
        <Button type="submit">Save</Button>
      </form>
      <p role="status" className="mt-3">{error ? "Could not save. Add the delivery fee before marking an order shipped, delivered or paid. A cancelled order cannot be reopened." : saved && "Saved."}</p>
      <p className="mt-2 text-sm">Agree the delivery fee with the customer before confirming: they can only cancel while the order is pending. Mark it paid only after you receive the money.</p>
    </>
  );
}
