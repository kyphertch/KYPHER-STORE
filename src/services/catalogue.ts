import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { CategorySlug, Product } from "@/types/product";

import { imageUrl } from "@/lib/utils/image-url";

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");
  const { data, error } = await createPublicClient()
    .from("products")
    .select("id, name, price, previous_price, stock, description, specs, collections, categories(slug), product_images(path, sort_order)")
    .eq("is_active", true)
    .order("id");
  if (error) throw new Error("Could not load products.");

  return data.map((row) => ({
    id: String(row.id),
    name: row.name,
    category: (row.categories as unknown as { slug: CategorySlug }).slug,
    price: row.price,
    previousPrice: row.previous_price ?? undefined,
    stock: row.stock,
    images: [...(row.product_images ?? [])]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((image) => imageUrl(image.path)),
    description: row.description,
    specs: row.specs as Record<string, string>,
    collections: row.collections as Product["collections"],
  }));
}

export async function getStoreInfo() {
  "use cache";
  cacheLife("minutes");
  cacheTag("settings");
  const { data, error } = await createPublicClient().from("store_settings").select("contact_phone, contact_email").single();
  if (error) throw new Error("Could not load store settings.");
  return data;
}
