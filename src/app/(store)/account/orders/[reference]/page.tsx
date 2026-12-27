import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OrderActions } from "@/components/account/OrderActions";
import { OrderProgress } from "@/components/orders/OrderStatus";
import { Container } from "@/components/common/Container";
import { deliveryNote } from "@/config/delivery";
import { formatPrice } from "@/lib/utils/format-price";
import { requireUser } from "@/services/session";

export const metadata = { title: "Order details" };

type Props = { params: Promise<{ reference: string }>; searchParams: Promise<{ placed?: string }> };

export default function OrderPage(props: Props) {
  return (
    <Container className="max-w-2xl py-12">
      <Suspense fallback={<p>Loading your order…</p>}>
        <Order {...props} />
      </Suspense>
    </Container>
  );
}

async function Order({ params, searchParams }: Props) {
  const { placed } = await searchParams;
  const { reference } = await params;
  const { supabase, userId } = await requireUser();
  const { data: order } = await supabase
    .from("orders")
    .select("reference, created_at, status, payment_status, subtotal, delivery_fee, delivery_fee_set, total, address, district, region, order_items(id, product_id, product_name, quantity, unit_price)")
    .eq("reference", reference)
    .eq("user_id", userId)
    .maybeSingle();
  if (!order) notFound();

  return (
    <>
      {placed && <p role="status" className="mb-4 rounded-md bg-surface p-4 font-semibold">Order received. You pay when it is delivered.</p>}
      <h1 className="text-3xl font-bold text-navy">Order {order.reference}</h1>
      <p className="mt-3">Ordered: {new Date(order.created_at).toLocaleDateString("en-GB", { timeZone: "Africa/Dar_es_Salaam" })}</p>
      <OrderProgress status={order.status} />
      <p>Payment: {order.payment_status === "paid" ? "Paid" : "To be paid on delivery"}</p>
      <p>Deliver to: {order.address}, {order.district}, {order.region}</p>
      <ul className="my-4 divide-y divide-slate-200">
        {order.order_items.map((item) => (
          <li key={item.id} className="py-2">{item.quantity} × {item.product_name}, {formatPrice(item.unit_price)} each
            {order.status === "delivered" && item.product_id && <Link href={`/products/${item.product_id}`} className="ml-2 underline print:hidden">Review</Link>}</li>
        ))}
      </ul>
      <p>Items: {formatPrice(order.subtotal)}</p>
      <p>Delivery: {order.delivery_fee_set ? formatPrice(order.delivery_fee) : "To be confirmed"}</p>
      <p className="font-bold">{order.delivery_fee_set ? "Total" : "Total before delivery"}: {formatPrice(order.total)}</p>
      {!order.delivery_fee_set && order.status !== "cancelled" && (
        <p role="note" className="mt-2 rounded-md bg-amber-100 p-3 text-amber-900">{deliveryNote}</p>
      )}
      <OrderActions
        reference={order.reference}
        canCancel={order.status === "pending" && order.payment_status === "unpaid"}
        items={order.order_items.map((i) => ({ id: String(i.product_id), quantity: i.quantity }))}
      />
    </>
  );
}
