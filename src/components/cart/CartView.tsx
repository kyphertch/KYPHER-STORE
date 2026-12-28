"use client";

import { T } from "@/components/common/T";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils/format-price";
import { OrderTotals } from "./OrderTotals";

export function CartView() {
  const { isLoading, items, subtotal, setQuantity } = useCart();
  if (isLoading) return <p>Loading your cart…</p>;
  if (!items.length) return <p><T en="Your cart is empty." sw="Kikapu chako ni kitupu." /> <Link href="/products" className="underline"><T en="Browse products" sw="Angalia bidhaa" /></Link></p>;

  return (
    <>
      <ul className="divide-y divide-slate-200">
        {items.map(({ product, quantity }) => (
          <li key={product.id} className="py-4">
            <Link href={`/products/${product.id}`} className="font-semibold">{product.name}</Link>
            <p>{formatPrice(product.price)} each. Line total: {formatPrice(product.price * quantity)}</p>
            <div className="mt-2 flex items-center gap-3">
              <Button variant="outline" aria-label={`One less ${product.name}`} disabled={quantity <= 1} onClick={() => setQuantity(product.id, quantity - 1)}>−</Button>
              <span>{quantity}</span>
              <Button variant="outline" aria-label={`One more ${product.name}`} disabled={quantity >= product.stock} onClick={() => setQuantity(product.id, quantity + 1)}>+</Button>
              <button type="button" className="underline" onClick={() => setQuantity(product.id, 0)}><T en="Remove" sw="Ondoa" /></button>
            </div>
          </li>
        ))}
      </ul>
      <OrderTotals subtotal={subtotal} />
      <Link href="/checkout" className="mt-6 inline-flex min-h-11 items-center rounded-md bg-electric px-5 font-semibold text-white"><T en="Go to checkout" sw="Endelea" /></Link>
    </>
  );
}
