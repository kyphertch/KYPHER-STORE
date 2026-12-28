import { OrderSummary } from "@/components/orders/OrderSummary";
import { T } from "@/components/common/T";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { OrderActions } from "@/components/account/OrderActions";
import { OrderProgress } from "@/components/orders/OrderStatus";
import { Container } from "@/components/common/Container";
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
    .select("reference, customer_name, phone, created_at, status, payment_status, subtotal, delivery_fee, delivery_fee_set, total, address, district, region, order_items(id, product_id, product_name, quantity, unit_price)")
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
      <OrderSummary
        customer={`${order.customer_name}, ${order.phone}`}
        address={`${order.address}, ${order.district}, ${order.region}`}
        payment={order.payment_status === "paid" ? <T en="Paid" sw="Imelipwa" /> : <T en="Pay on delivery" sw="Lipa mzigo ukifika" />}
        items={order.order_items.map((i) => ({ key: String(i.id), name: i.product_name, quantity: i.quantity, price: i.unit_price }))}
        subtotal={order.subtotal}
        deliveryFee={order.delivery_fee_set ? order.delivery_fee : null}
      />
      {order.status === "delivered" && order.order_items.map((i) => i.product_id && (
        <Link key={i.id} href={`/products/${i.product_id}`} className="block underline"><T en="Review" sw="Toa maoni" />: {i.product_name}</Link>
      ))}
      <OrderActions
        reference={order.reference}
        canCancel={order.status === "pending" && order.payment_status === "unpaid"}
        items={order.order_items.map((i) => ({ id: String(i.product_id), quantity: i.quantity }))}
      />
    </>
  );
}
