import { brand } from "@/config/brand";
type Order = {
  reference: string;
  customer_name: string;
  phone: string;
  status: string;
  subtotal: number;
  delivery_fee: number;
  delivery_fee_set: boolean;
  total: number;
};

const money = (amount: number) => `TZS ${amount.toLocaleString("en-US")}`;

const updates: Record<string, string> = {
  confirmed: "is confirmed.",
  processing: "is being prepared.",
  shipped: "is on the way. Please keep your phone close.",
  delivered: "has been delivered. Thank you for shopping with us!",
  cancelled: "has been cancelled.",
};

export function whatsappLink(order: Order) {
  const amounts = order.delivery_fee_set
    ? `Items: ${money(order.subtotal)}\nDelivery: ${money(order.delivery_fee)}\nTotal: ${money(order.total)}`
    : `Items: ${money(order.subtotal)}\nWe will confirm the delivery fee based on your location.`;
  const lines = [
    `Hello ${order.customer_name}, your ${brand.name} order ${order.reference} ${updates[order.status] ?? "has been received."}`,
  ];
  if (order.status !== "cancelled") lines.push(amounts);
  if (order.status === "pending" && order.delivery_fee_set) lines.push("Please reply to confirm your order.");

  const number = order.phone.replace(/\D/g, "").replace(/^0/, "255");
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n\n"))}`;
}
