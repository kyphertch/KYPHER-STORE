import Image from "next/image";
import Link from "next/link";
import { categories } from "@/config/categories";
import { formatPrice } from "@/lib/utils/format-price";
import type { Product } from "@/types/product";

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
      {products.map((product) => {
        const Icon = categories.find((c) => c.slug === product.category)!.icon;
        return (
          <li key={product.id}>
            <Link href={`/products/${product.id}`} className="group block">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-md bg-surface text-navy">
              {product.images[0] ? (
                <Image src={product.images[0]} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain" />
              ) : (
                <Icon aria-hidden className="size-16" strokeWidth={1} />
              )}
            </div>
            <h3 className="mt-3 line-clamp-2 break-words leading-snug group-hover:underline">{product.name}</h3>
            <p className="mt-1 font-bold text-navy">{formatPrice(product.price)}</p>
            {product.previousPrice && (
              <p className="text-sm text-slate-600">Was <s>{formatPrice(product.previousPrice)}</s></p>
            )}
            {product.stock === 0 && <p className="text-sm text-red-700">Out of stock</p>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
