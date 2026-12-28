"use client";

import { OrderSummary } from "@/components/orders/OrderSummary";
import { PlaceOrderButton } from "@/components/checkout/PlaceOrderButton";
import { T } from "@/components/common/T";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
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
  // What was ordered, kept on screen while the tick shows after the cart is emptied.
  const [sent, setSent] = useState<{ items: typeof items; subtotal: number } | null>(null);

  // Next.js keeps this page alive when you leave it, so start fresh next time.
  useEffect(() => () => {
    setSent(null);
    setIsReviewing(false);
    setIsSending(false);
  }, []);

  if (isLoading) return <p>Loading…</p>;
  if (!items.length && !sent) return <p>Your cart is empty. <Link href="/products" className="underline">Browse products</Link></p>;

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
        setSent({ items, subtotal });
        setKey(""); // The next order must get its own key.
        clear();
        await new Promise((resolve) => setTimeout(resolve, 1400));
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
        <h2 className="text-2xl font-bold text-navy"><T en="Check your order" sw="Hakiki oda yako" /></h2>
        {error && (
          <p role="alert" className="mt-3 rounded-md bg-red-100 p-3 font-semibold text-red-900">
            {error === "The store is not taking orders yet" ? <T en="The store is not taking orders right now." sw="Duka halipokei oda kwa sasa." /> : error}
          </p>
        )}
        <OrderSummary
          customer={`${details.name}, ${details.phone}`}
          address={`${details.address}, ${details.district}, ${details.region}`}
          payment={details.payment === "cash" ? <T en="Cash on delivery" sw="Taslimu mzigo ukifika" /> : <T en="Mobile money on delivery" sw="Simu mzigo ukifika" />}
          items={(sent?.items ?? items).map((i) => ({ key: i.product.id, name: i.product.name, quantity: i.quantity, price: i.product.price }))}
          subtotal={sent?.subtotal ?? subtotal}
          deliveryFee={null}
        />
        <div className="mt-4 flex gap-3">
          <PlaceOrderButton state={sent ? "done" : isSending ? "sending" : "idle"} onClick={send} />
          {!isSending && <Button variant="outline" onClick={() => setIsReviewing(false)}><T en="Edit details" sw="Rekebisha" /></Button>}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={review} className="grid gap-4">
      <TextField label={<T en="Full name" sw="Jina kamili" />} name="name" autoComplete="name" required defaultValue={details.name} />
      <TextField label={<T en="Phone number (e.g. 0712345678)" sw="Namba ya simu (mfano 0712345678)" />} name="phone" type="tel" autoComplete="tel" required pattern="(\+255|0)[67][0-9]{8}" defaultValue={details.phone} />
      <TextField label={<T en="Email (optional)" sw="Barua pepe (si lazima)" />} name="email" type="email" autoComplete="email" defaultValue={details.email} />
      <TextField label={<T en="Region" sw="Mkoa" />} name="region" required defaultValue={details.region} />
      <TextField label={<T en="District" sw="Wilaya" />} name="district" required defaultValue={details.district} />
      <TextField label={<T en="Delivery address" sw="Mtaa au eneo ulipo" />} name="address" required defaultValue={details.address} />
      <TextField label={<T en="Delivery instructions (optional)" sw="Maelezo ya ziada (si lazima)" />} name="notes" defaultValue={details.notes} />
      <fieldset>
        <legend className="font-semibold"><T en="Payment on delivery" sw="Utalipaje mzigo ukifika?" /></legend>
        {[["cash", "Cash on Delivery"], ["mobile_money", "Mobile Money on Delivery"]].map(([option, label]) => (
          <label key={option} className="mt-2 flex gap-2">
            <input type="radio" name="payment" value={option} required defaultChecked={details.payment === option} />
            {option === "cash" ? <T en={label} sw="Pesa taslimu" /> : <T en={label} sw="Pesa kwa simu" />}
          </label>
        ))}
      </fieldset>
      <OrderTotals subtotal={subtotal} />
      <Button type="submit"><T en="Review details" sw="Hakiki oda" /></Button>
    </form>
  );
}
