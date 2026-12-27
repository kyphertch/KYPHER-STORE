"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { OrderTotals } from "@/components/cart/OrderTotals";
import { Button } from "@/components/common/Button";
import { TextField } from "@/components/common/TextField";
import { useCart } from "@/hooks/useCart";
import { placeOrder } from "@/services/orders";

export function CheckoutForm() {
  const { isLoading, items, subtotal, clear } = useCart();
  const [details, setDetails] = useState<Record<string, string>>({});
  const [isReviewing, setIsReviewing] = useState(false);

  const [key, setKey] = useState("");
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  if (isLoading) return <p>Loading…</p>;
  if (!items.length) return <p>Your cart is empty. <Link href="/products" className="underline">Browse products</Link></p>;

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDetails(Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>);
    setKey((current) => current || crypto.randomUUID());
    setError("");
    setIsReviewing(true);
  }

  async function send() {
    setIsSending(true);
    setError("");
    try {
      const result = await placeOrder({ key, customer: details, items: items.map((i) => ({ id: i.product.id, quantity: i.quantity })) });
      if (result.reference) {
        clear();
        router.push(`/account/orders/${result.reference}?placed=1`);
        return;
      } else {
        setError(result.error ?? "Please try again.");
      }
    } catch {
      setError("Connection problem. Please try again.");
    }
    setIsSending(false);
  }

  if (isReviewing) {
    return (
      <div>
        <h2 className="text-xl font-bold text-navy">Review your details</h2>
        {error && <p role="alert" className="mt-2 font-semibold text-red-700">{error}</p>}
        <p className="mt-3">{details.name}, {details.phone}</p>
        <p>{details.address}, {details.district}, {details.region}</p>
        <p>{details.payment === "cash" ? "Cash on Delivery" : "Mobile Money on Delivery"}</p>
        <ul className="mt-3">{items.map((i) => <li key={i.product.id}>{i.quantity} × {i.product.name}</li>)}</ul>
        <OrderTotals subtotal={subtotal} />
        <div className="mt-4 flex gap-3">
          <Button disabled={isSending} onClick={send}>{isSending ? "Placing order…" : "Place order"}</Button>
          <Button variant="outline" disabled={isSending} onClick={() => setIsReviewing(false)}>Edit details</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={review} className="grid gap-4">
      <TextField label="Full name" name="name" autoComplete="name" required defaultValue={details.name} />
      <TextField label="Phone number (e.g. 0712345678)" name="phone" type="tel" autoComplete="tel" required pattern="(\+255|0)[67][0-9]{8}" defaultValue={details.phone} />
      <TextField label="Email (optional)" name="email" type="email" autoComplete="email" defaultValue={details.email} />
      <TextField label="Region" name="region" required defaultValue={details.region} />
      <TextField label="District" name="district" required defaultValue={details.district} />
      <TextField label="Delivery address" name="address" required defaultValue={details.address} />
      <TextField label="Delivery instructions (optional)" name="notes" defaultValue={details.notes} />
      <fieldset>
        <legend className="font-semibold">Payment on delivery</legend>
        {[["cash", "Cash on Delivery"], ["mobile_money", "Mobile Money on Delivery"]].map(([option, label]) => (
          <label key={option} className="mt-2 flex gap-2">
            <input type="radio" name="payment" value={option} required defaultChecked={details.payment === option} />
            {label}
          </label>
        ))}
      </fieldset>
      <OrderTotals subtotal={subtotal} />
      <Button type="submit">Review details</Button>
    </form>
  );
}
