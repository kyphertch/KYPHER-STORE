"use client";

import { T } from "@/components/common/T";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { useCart } from "@/hooks/useCart";

export function AddToCart({ id, stock }: { id: string; stock: number }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const cart = useCart();
  const inCart = cart.items.find((i) => i.product.id === id)?.quantity ?? 0;
  const available = stock - inCart;

  return (
    <div className="mt-5">
      <div className="flex gap-3">
        <input type="number" min={1} max={available} value={quantity} aria-label="Quantity" onChange={(e) => setQuantity(Number(e.target.value))} className="w-20 rounded-md border border-slate-400 px-3" />
        <Button
          disabled={cart.isLoading || !Number.isInteger(quantity) || quantity < 1 || quantity > available}
          onClick={() => { cart.setQuantity(id, inCart + quantity); setAdded(true); }}
        >
          <T en="Add to cart" sw="Weka kwenye kikapu" />
        </Button>
      </div>
      <p role="status" className="mt-2">
        {added && <>Added. <Link href="/cart" className="underline">View cart</Link></>}
        {inCart > 0 && ` ${inCart} in your cart.`}
      </p>
    </div>
  );
}
