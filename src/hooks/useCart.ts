"use client";

import { useSyncExternalStore } from "react";
import { useCatalog } from "@/providers/CatalogProvider";

const KEY = "kypher-cart";
const EVENT = "kypher-cart-change";
type Cart = Record<string, number>;

function read() {
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return "{}";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parse(raw: string): Cart {
  try {
    return JSON.parse(raw) ?? {};
  } catch {
    return {};
  }
}

export function useCart() {
  const { products } = useCatalog();
  const raw = useSyncExternalStore(subscribe, read, () => null);
  const cart = parse(raw ?? "{}");
  const items = products.flatMap((product) => {
    const quantity = Math.min(Math.floor(Number(cart[product.id]) || 0), product.stock);
    return quantity > 0 ? [{ product, quantity }] : [];
  });
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  function setQuantity(id: string, quantity: number) {
    const next = { ...parse(read()), [id]: quantity };
    if (quantity < 1) delete next[id];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      return;
    }
    window.dispatchEvent(new Event(EVENT));
  }

  function clear() {
    try {
      localStorage.removeItem(KEY);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }

  return { isLoading: raw === null, items, subtotal, setQuantity, clear };
}
