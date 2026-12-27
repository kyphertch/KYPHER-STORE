import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/cart/AddToCart";
import { Reviews } from "@/components/reviews/Reviews";
import { Container } from "@/components/common/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import { categories } from "@/config/categories";
import { formatPrice } from "@/lib/utils/format-price";
import { getProducts } from "@/services/catalogue";

type Props = { params: Promise<{ id: string }> };

export const instant = false;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.length ? products.map(({ id }) => ({ id })) : [{ id: "0" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = (await getProducts()).find((p) => p.id === id);
  return {
    title: product?.name,
    description: product?.description,
    openGraph: { title: product?.name, description: product?.description, images: product?.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.id === id);
  if (!product) notFound();
  const Icon = categories.find((c) => c.slug === product.category)!.icon;
  const related = products.filter((p) => p.category === product.category && p.id !== id);

  return (
    <Container className="py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="grid content-start grid-cols-4 gap-2">
          <div className="relative col-span-4 flex aspect-square items-center justify-center rounded-md bg-surface text-navy">
            {product.images[0] ? (
              <Image src={product.images[0]} alt={product.name} fill preload sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
            ) : (
              <Icon aria-hidden className="size-28" strokeWidth={1} />
            )}
          </div>
          {product.images.slice(1).map((src, index) => (
            <a key={src} href={src} target="_blank" className="relative aspect-square rounded-md bg-surface">
              <Image src={src} alt={`${product.name}, photo ${index + 2}`} fill sizes="12vw" className="object-contain" />
            </a>
          ))}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-navy">{product.name}</h1>
          <p className="mt-2 text-2xl font-bold">{formatPrice(product.price)}</p>
          <p className="mt-2">{product.stock > 0 ? `In stock: ${product.stock}` : "Out of stock"}</p>
          <p className="mt-4">{product.description}</p>
          <AddToCart key={id} id={id} stock={product.stock} />
          <h2 className="mt-6 font-bold text-navy">Specifications</h2>
          <dl className="mt-2 divide-y divide-slate-200">
            {Object.entries(product.specs).map(([name, value]) => (
              <div key={name} className="flex justify-between gap-4 py-2"><dt>{name}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-slate-600">Sample product for preview.</p>
        </div>
      </div>
      <Reviews productId={id} />
      <h2 className="mt-12 mb-5 text-2xl font-bold text-navy">Related products</h2>
      <ProductGrid products={related} />
    </Container>
  );
}
