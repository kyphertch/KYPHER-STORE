"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "./session";

// Every action checks the role again; RLS enforces it a third time in the database.
const text = (data: FormData, name: string) => String(data.get(name) ?? "").trim();

export async function saveProduct(data: FormData) {
  const supabase = await requireAdmin();
  const id = text(data, "id");
  const name = text(data, "name");
  const values = {
    name,
    category_id: Number(text(data, "category")),
    price: Number(text(data, "price")),
    previous_price: Number(text(data, "previous")) || null,
    stock: Number(text(data, "stock")),
    description: text(data, "description"),
    collections: data.getAll("collections").map(String),
    is_active: data.has("active"),
    updated_at: new Date().toISOString(),
  };
  const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${crypto.randomUUID().slice(0, 6)}`;
  const { error } = !name
    ? { error: true }
    : id
      ? await supabase.from("products").update(values).eq("id", id)
      : await supabase.from("products").insert({ ...values, slug });
  if (error) redirect(`/admin/products/${id || "new"}?error=1`);
  updateTag("products");
  redirect("/admin/products");
}

export async function saveOrder(data: FormData) {
  const supabase = await requireAdmin();
  const reference = text(data, "reference");
  const fee = text(data, "fee");
  const { error } = await supabase
    .from("orders")
    .update({ ...(fee !== "" && { delivery_fee: Number(fee), delivery_fee_set: true }), status: text(data, "status"), payment_status: text(data, "payment"), updated_at: new Date().toISOString() })
    .eq("reference", reference);
  if (!error) updateTag("products");
  redirect(`/admin/orders/${reference}?${error ? "error" : "saved"}=1`);
}

export async function saveSettings(data: FormData) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("store_settings")
    .update({
      contact_phone: text(data, "phone") || null,
      contact_email: text(data, "email") || null,
      is_open: data.has("open"),
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);
  if (!error) updateTag("settings");
  redirect(`/admin/settings?${error ? "error" : "saved"}=1`);
}

const extensions: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function addImage(data: FormData) {
  const supabase = await requireAdmin();
  const product = Number(text(data, "product"));
  const file = data.get("photo");
  const back = `/admin/products/${product}`;
  if (!(file instanceof File) || !extensions[file.type] || file.size > 5 * 1024 * 1024) redirect(`${back}?error=1`);

  const path = `${product}/${crypto.randomUUID()}.${extensions[file.type]}`;
  const bucket = supabase.storage.from("product-images");
  const upload = await bucket.upload(path, file, { contentType: file.type });
  if (upload.error) redirect(`${back}?error=1`);
  const { error } = await supabase.from("product_images").insert({ product_id: product, path, sort_order: Math.floor(Date.now() / 1000) });
  if (error) {
    await bucket.remove([path]);
    redirect(`${back}?error=1`);
  }
  updateTag("products");
  redirect(back);
}

export async function removeImage(data: FormData) {
  const supabase = await requireAdmin();
  const { data: image } = await supabase.from("product_images").delete().eq("id", Number(text(data, "id"))).select("path").maybeSingle();
  if (image) await supabase.storage.from("product-images").remove([image.path]);
  updateTag("products");
  redirect(`/admin/products/${Number(text(data, "product"))}`);
}

export async function deleteProduct(data: FormData) {
  const supabase = await requireAdmin();
  const id = Number(text(data, "id"));
  const { data: images } = await supabase.from("product_images").select("path").eq("product_id", id);
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) redirect(`/admin/products/${id}?error=1`);
  if (images?.length) await supabase.storage.from("product-images").remove(images.map((i) => i.path));
  updateTag("products");
  redirect("/admin/products");
}
