import { brand } from "@/config/brand";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PrintButton } from "@/components/orders/PrintButton";
import { getStoreInfo } from "@/services/catalogue";
import { requireUser } from "@/services/session";

export const metadata = { title: "Receipt" };

type Props = { params: Promise<{ reference: string }> };
type Item = { id: number; product_name: string; quantity: number; unit_price: number };

const amount = (value: number) => value.toLocaleString("en-US");
const rule = "my-3 border-t border-dashed border-[#888]";

export default function Page(props: Props) {
  return (
    <div className="px-4 py-8 print:p-0">
      <Suspense fallback={<p className="text-center">Loading receipt…</p>}>
        <Receipt {...props} />
      </Suspense>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <p className="flex justify-between gap-4"><span>{label}</span><span className="text-right">{value}</span></p>
  );
}

async function Receipt({ params }: Props) {
  const { reference } = await params;
  // Row Level Security returns the order only to its owner or an admin.
  const { supabase } = await requireUser();
  const [{ data: o }, store] = await Promise.all([
    supabase.from("orders").select("*, order_items(id, product_name, quantity, unit_price)").eq("reference", reference).maybeSingle(),
    getStoreInfo(),
  ]);
  if (!o) notFound();

  const isPaid = o.payment_status === "paid";
  const title = o.status === "cancelled" ? "CANCELLED ORDER" : isPaid ? "SALES RECEIPT" : "ORDER SLIP (NOT PAID)";
  const date = new Date(o.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Dar_es_Salaam" });

  return (
    <>
      <article className="mx-auto max-w-sm bg-[#ffffff] p-6 font-mono text-sm text-[#111111] shadow-md print:max-w-[80mm] print:p-0 print:shadow-none">
        <div className="text-center">
          <h1 className="text-xl font-bold tracking-widest">{brand.name}</h1>
          <p>Electronics retail, Tanzania</p>
          {store.contact_phone && <p>Tel: {store.contact_phone}</p>}
          {store.contact_email && <p className="break-all">{store.contact_email}</p>}
        </div>
        <div className={rule} />
        <p className="text-center font-bold">{title}</p>
        {brand.isDemo && <p className="text-center">DEMO ONLY. NOT A REAL SALE.</p>}
        <div className={rule} />
        <Row label="No." value={o.reference} />
        <Row label="Date" value={date} />
        <Row label="Customer" value={o.customer_name} />
        <Row label="Phone" value={o.phone} />
        <Row label="Deliver to" value={`${o.address}, ${o.district}, ${o.region}`} />
        <div className={rule} />
        {o.order_items.map((item: Item) => (
          <div key={item.id} className="mb-2">
            <p>{item.product_name}</p>
            <Row label={`  ${item.quantity} x ${amount(item.unit_price)}`} value={amount(item.quantity * item.unit_price)} />
          </div>
        ))}
        <div className={rule} />
        <Row label="Subtotal" value={amount(o.subtotal)} />
        <Row label="Delivery" value={o.delivery_fee_set ? amount(o.delivery_fee) : "to be confirmed"} />
        <p className="mt-2 flex justify-between text-base font-bold">
          <span>{o.delivery_fee_set ? "TOTAL TZS" : "BEFORE DELIVERY TZS"}</span><span>{amount(o.total)}</span>
        </p>
        <div className={rule} />
        <Row label="Payment" value={o.payment_method === "cash" ? "Cash" : "Mobile money"} />
        <Row label="Status" value={isPaid ? "PAID" : "NOT PAID"} />
        <div className={rule} />
        <p className="text-center">Asante kwa kununua kwetu!</p>
        <p className="text-center">Thank you for shopping with us.</p>
        <p className="mt-2 text-center">Keep this for any question about your order.</p>
      </article>
      <div className="mt-6 text-center print:hidden"><PrintButton /></div>
    </>
  );
}
