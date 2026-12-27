import Form from "next/form";
import { Suspense } from "react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import { categories } from "@/config/categories";
import { getProducts } from "@/services/catalogue";

export const metadata = { title: "Products" };

type Params = { q?: string; category?: string; min?: string; max?: string; stock?: string; sort?: string };
type Props = { searchParams: Promise<Params> };
const field = "min-h-11 w-full rounded-md border border-slate-400 bg-white px-3";

export default function ProductsPage({ searchParams }: Props) {
  return (
    <Container className="py-12">
      <Suspense fallback={<p>Loading products…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function Results({ searchParams }: Props) {
  const { q, category, min, max, stock, sort } = await searchParams;
  const query = typeof q === "string" ? q.trim().toLowerCase() : "";
  const selected = categories.find((c) => c.slug === category);
  const results = (await getProducts()).filter(
    (p) =>
      p.name.toLowerCase().includes(query) &&
      (!selected || p.category === selected.slug) &&
      (!Number(min) || p.price >= Number(min)) &&
      (!Number(max) || p.price <= Number(max)) &&
      (stock !== "in" || p.stock > 0),
  );
  if (sort === "low") results.sort((a, b) => a.price - b.price);
  if (sort === "high") results.sort((a, b) => b.price - a.price);
  if (sort === "name") results.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <>
      <h1 className="text-3xl font-bold text-navy">{selected?.name ?? "Products"}</h1>
      <p className="mt-2 mb-6 text-sm text-slate-600">Sample products and prices. {results.length} shown.</p>
      <Form key={JSON.stringify([q, category, min, max, stock, sort])} action="/products" className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-6">
        {query && <input type="hidden" name="q" value={query} />}
        <select name="category" aria-label="Category" defaultValue={selected?.slug ?? ""} className={field}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
        <input name="min" type="number" min="0" aria-label="Minimum price" placeholder="Min price" defaultValue={min} className={field} />
        <input name="max" type="number" min="0" aria-label="Maximum price" placeholder="Max price" defaultValue={max} className={field} />
        <select name="stock" aria-label="Availability" defaultValue={stock ?? ""} className={field}>
          <option value="">Any availability</option>
          <option value="in">In stock only</option>
        </select>
        <select name="sort" aria-label="Sort by" defaultValue={sort ?? ""} className={field}>
          <option value="">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
          <option value="name">Name</option>
        </select>
        <Button type="submit">Apply</Button>
      </Form>
      {results.length ? <ProductGrid products={results} /> : <p>No products match. Change the filters or search words.</p>}
    </>
  );
}
