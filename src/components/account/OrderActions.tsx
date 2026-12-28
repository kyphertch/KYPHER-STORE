"use client";

import { T } from "@/components/common/T";
import Link from "next/link";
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
      <Button onClick={reorder}><T en="Order again" sw="Agiza tena" /></Button>
      <Link href={`/account/orders/${reference}/receipt`} className="inline-flex min-h-11 items-center rounded-md border border-navy px-5 font-semibold text-navy"><T en="View receipt" sw="Ona risiti" /></Link>
      {canCancel && (
        <Button variant="outline" onClick={isConfirming ? cancel : () => setIsConfirming(true)}>
          {isConfirming ? <T en="Yes, cancel this order" sw="Ndiyo, futa oda" /> : <T en="Cancel order" sw="Futa oda" />}
        </Button>
      )}
      <p role="status" className="w-full">{message}</p>
    </div>
  );
}
