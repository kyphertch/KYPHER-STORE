import Link from "next/link";
import { Container } from "@/components/common/Container";
import { LogoMark } from "@/components/common/Logo";
import { HeroSlideshow } from "@/components/home/HeroSlideshow";
import { ProductGrid } from "@/components/products/ProductGrid";
import { categories } from "@/config/categories";
import { getProducts } from "@/services/catalogue";

const benefits = [
  { title: "Pay with confidence", text: "No money up front. Pay by cash or mobile money on delivery." },
  { title: "Follow every step", text: "See your order move from placed to delivered." },
  { title: "Fair delivery fee", text: "It depends on how far you are. We agree it with you after you order." },
];

export default async function HomePage() {
  const products = await getProducts();
  const sections = [
    { title: "Trending products", items: products.filter((p) => p.collections.includes("trending")) },
    { title: "New arrivals", items: products.filter((p) => p.collections.includes("new")) },
    { title: "Best sellers", items: products.filter((p) => p.collections.includes("best")) },
    { title: "Special offers", items: products.filter((p) => p.previousPrice) },
  ];

  // One photo from each product, so new uploads join the slideshow.
  const heroImages = products.flatMap((p) => p.images.slice(0, 1)).slice(0, 6);

  return (
    <>
      <section className="relative flex min-h-[30rem] items-center overflow-hidden bg-[#0b2244] text-white sm:min-h-[36rem]">
        <HeroSlideshow images={heroImages} />
        <Container className="relative py-14">
          <h1 className="flex items-center gap-4">
            <LogoMark className="size-20 shrink-0 rounded-xl ring-1 ring-white/40 sm:size-28" />
            <span className="text-4xl font-bold leading-none sm:text-6xl">KYPHER<br />STORE</span>
          </h1>
          <p className="mt-6 max-w-xl text-2xl font-semibold sm:text-3xl">Quality electronics. Pay when it arrives.</p>
          <p className="mt-3 max-w-md">Phones, computers, TVs and accessories for your home, study and business in Tanzania.</p>
          <Link href="/products" className="mt-6 inline-flex min-h-11 items-center rounded-md bg-electric px-6 font-semibold text-white">
            Shop now
          </Link>
        </Container>
      </section>

      <Container className="space-y-14 py-12">
        <p className="text-sm text-slate-600">Preview: these are sample products and prices.</p>
        <section>
          <h2 className="mb-5 text-2xl font-bold text-navy">Shop by category</h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map(({ slug, name, icon: Icon }) => (
              <li key={slug}>
                <Link href={`/products?category=${slug}`} className="flex items-center gap-3 rounded-md border border-slate-300 p-4 font-semibold hover:border-electric">
                  <Icon aria-hidden className="text-electric" />
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        {sections.map(({ title, items }) => (
          <section key={title}>
            <h2 className="mb-5 text-2xl font-bold text-navy">{title}</h2>
            <ProductGrid products={items} />
          </section>
        ))}
        <section aria-label="Shopping and delivery" className="grid gap-6 border-t border-slate-200 pt-10 sm:grid-cols-3">
          {benefits.map(({ title, text }) => (
            <div key={title}>
              <h2 className="font-bold text-navy">{title}</h2>
              <p className="mt-1">{text}</p>
            </div>
          ))}
        </section>
      </Container>
    </>
  );
}
