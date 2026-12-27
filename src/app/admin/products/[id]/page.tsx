import Image from "next/image";
import { notFound } from "next/navigation";
import { AdminPage } from "@/components/admin/AdminPage";
import { Button } from "@/components/common/Button";
import { TextField } from "@/components/common/TextField";
import { imageUrl } from "@/lib/utils/image-url";
import { addImage, deleteProduct, removeImage, saveProduct } from "@/services/admin";
import { requireAdmin } from "@/services/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> };
const field = "w-full rounded-md border border-slate-400 bg-white p-3";

export default function Page(props: Props) {
  return <AdminPage title="Product"><ProductForm {...props} /></AdminPage>;
}

async function ProductForm({ params, searchParams }: Props) {
  const supabase = await requireAdmin();
  const { id } = await params;
  const { error } = await searchParams;
  const isNew = id === "new";
  const [categories, product] = await Promise.all([
    supabase.from("categories").select("id, name").order("name"),
    isNew ? null : supabase.from("products").select("*").eq("id", Number(id) || 0).maybeSingle(),
  ]);
  const p = product?.data;
  if (!isNew && !p) notFound();

  const { data: images } = p
    ? await supabase.from("product_images").select("id, path").eq("product_id", p.id).order("sort_order")
    : { data: null };

  return (
    <>
    <form action={saveProduct} className="grid gap-4">
      {error && <p role="alert" className="text-red-700">Could not save. Photos must be JPG, PNG or WebP up to 5 MB. Check the name and prices. A previous price must be higher than the price.</p>}
      <input type="hidden" name="id" value={p?.id ?? ""} />
      <TextField label="Name" name="name" required defaultValue={p?.name} />
      <label>Category
        <select name="category" defaultValue={p?.category_id} className={field}>
          {categories.data?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <TextField label="Price (TZS)" name="price" type="number" min={1} required defaultValue={p?.price} />
      <TextField label="Previous price (optional)" name="previous" type="number" min={1} defaultValue={p?.previous_price ?? ""} />
      <TextField label="Stock" name="stock" type="number" min={0} required defaultValue={p?.stock ?? 0} />
      <label>Description
        <textarea name="description" rows={4} defaultValue={p?.description} className={field} />
      </label>
      <fieldset className="flex flex-wrap gap-4">
        <legend className="font-semibold">Show on homepage</legend>
        {[["trending", "Trending"], ["new", "New arrival"], ["best", "Best seller"]].map(([value, label]) => (
          <label key={value}><input type="checkbox" name="collections" value={value} defaultChecked={p?.collections.includes(value)} /> {label}</label>
        ))}
      </fieldset>
      <label><input type="checkbox" name="active" defaultChecked={p?.is_active ?? true} /> Visible in the store</label>
      <Button type="submit">Save product</Button>
    </form>
    {p ? (
      <>
        <h2 className="mt-10 mb-3 text-xl font-bold text-navy">Photos</h2>
        <ul className="grid grid-cols-3 gap-3">
          {images?.map((image) => (
            <li key={image.id}>
              <div className="relative aspect-square bg-surface">
                <Image src={imageUrl(image.path)} alt="" fill sizes="200px" className="object-contain" />
              </div>
              <form action={removeImage}>
                <input type="hidden" name="id" value={image.id} />
                <input type="hidden" name="product" value={p.id} />
                <button type="submit" className="py-2 underline">Remove</button>
              </form>
            </li>
          ))}
        </ul>
        <form action={addImage} className="mt-4 flex flex-wrap items-center gap-3">
          <input type="hidden" name="product" value={p.id} />
          <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" required aria-label="Photo (up to 5 MB)" />
          <Button type="submit">Upload photo</Button>
        </form>
        <form action={deleteProduct} className="mt-10 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
          <input type="hidden" name="id" value={p.id} />
          <label><input type="checkbox" required /> Delete this product permanently</label>
          <Button type="submit" variant="outline">Delete</Button>
        </form>
      </>
    ) : (
      <p className="mt-4">Save the product first, then add photos.</p>
    )}
    </>
  );
}
