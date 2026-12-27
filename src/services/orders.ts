"use server";

import { refresh, updateTag } from "next/cache";
import { after } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sendOrderAlert } from "./order-alert";

type OrderInput = {
  key: string;
  customer: Record<string, string>;
  items: { id: string; quantity: number }[];
};

export async function placeOrder({ key, customer, items }: OrderInput) {
  // The database function validates again and takes prices from its own tables.
  if (!Array.isArray(items) || !items.length || items.length > 30) {
    return { error: "Your cart is not valid." };
  }
  const supabase = await createClient();
  const { data: session } = await supabase.auth.getClaims();
  if (!session) return { error: "Log in to place your order." };
  const { data, error } = await supabase.rpc("place_order", { p_key: key, p_customer: customer, p_items: items });
  if (error) {
    // P0001 marks messages written in our own database function.
    return { error: error.code === "P0001" ? error.message : "We could not place your order. Check your details and try again." };
  }
  updateTag("products");
  // Sent after the response, so a slow email never delays the customer.
  after(() => sendOrderAlert(data as string, customer));
  return { reference: data as string };
}

export async function cancelOrder(reference: string) {
  const supabase = await createClient();
  // The database only cancels the caller's own pending, unpaid order.
  const { data, error } = await supabase.rpc("cancel_order", { p_reference: reference });
  if (error || !data) return { error: "This order can no longer be cancelled." };
  updateTag("products");
  refresh();
  return {};
}
