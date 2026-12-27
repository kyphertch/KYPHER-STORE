"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { useCart } from "@/hooks/useCart";
import { cancelOrder } from "@/services/orders";

type Props = { reference: string; canCancel: boolean; items: { id: string; quantity: number }[] };

export function OrderActions({ reference, canCancel, items }: Props) {
  const router = useRouter();
  const { setQuantity } = useCart();
  const [isConfirming, setIsConfirming] = useState(false);
  const [message, setMessage] = useState("");

  function reorder() {
    items.forEach((item) => setQuantity(item.id, item.quantity));
    router.push("/cart");
  }

  async function cancel() {
    const result = await cancelOrder(reference);
    setMessage(result.error ?? "");
    setIsConfirming(false);
  }

  return (
    <div className="mt-6 flex flex-wrap gap-3 print:hidden">
      <Button onClick={reorder}>Order again</Button>
      <Button variant="outline" onClick={() => window.print()}>Print receipt</Button>
      {canCancel && (
        <Button variant="outline" onClick={isConfirming ? cancel : () => setIsConfirming(true)}>
          {isConfirming ? "Yes, cancel this order" : "Cancel order"}
        </Button>
      )}
      <p role="status" className="w-full">{message}</p>
    </div>
  );
}
