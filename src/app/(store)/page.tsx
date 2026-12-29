import { brand } from "@/config/brand";
import { T } from "@/components/common/T";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { LogoMark } from "@/components/common/Logo";
import { HeroSlideshow } from "@/components/home/HeroSlideshow";
import { ProductGrid } from "@/components/products/ProductGrid";
import { categories } from "@/config/categories";
import { getProducts } from "@/services/catalogue";

const benefits = [
  { title: <T en="Pay with confidence" sw="Lipa bila wasiwasi" />, text: <T en="No money up front. Pay by cash or mobile money on delivery." sw="Hulipi kwanza. Unalipa mzigo ukifika." /> },
  { title: <T en="Follow every step" sw="Fuatilia oda yako" />, text: <T en="See your order move from placed to delivered." sw="Ona oda yako ilipofikia." /> },
  { title: <T en="Fair delivery fee" sw="Usafiri kwa umbali" />, text: <T en="It depends on how far you are. We agree it with you after you order." sw="Inategemea umbali wako. Tunakubaliana baada ya kuagiza." /> },
];

export default async function HomePage() {
  const products = await getProducts();
  const sections = [
    { title: <T en="Trending products" sw="Zinazopendwa" />, items: products.filter((p) => p.collections.includes("trending")) },
    { title: <T en="New arrivals" sw="Bidhaa mpya" />, items: products.filter((p) => p.collections.includes("new")) },
    { title: <T en="Best sellers" sw="Zinazonunuliwa sana" />, items: products.filter((p) => p.collections.includes("best")) },
    { title: <T en="Special offers" sw="Ofa maalum" />, items: products.filter((p) => p.previousPrice) },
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
            <span className="text-4xl font-bold leading-none sm:text-6xl">{brand.name}</span>
          </h1>
          <p className="mt-6 max-w-xl text-2xl font-semibold sm:text-3xl"><T en="Quality electronics. Pay when it arrives." sw="Vifaa bora. Lipa mzigo ukifika." /></p>
          <p className="mt-3 max-w-md"><T en="Phones, computers, TVs and accessories for your home, study and business in Tanzania." sw="Simu, kompyuta, TV na vifaa vingine kwa nyumbani, masomo na biashara." /></p>
          <Link href="/products" className="mt-6 inline-flex min-h-11 items-center rounded-md bg-electric px-6 font-semibold text-white">
            <T en="Shop now" sw="Nunua sasa" />
          </Link>
        </Container>
      </section>

      <Container className="space-y-14 py-12">
        <p className="text-sm text-slate-600">Preview: these are sample products and prices.</p>
        <section>
          <h2 className="mb-5 text-2xl font-bold text-navy"><T en="Shop by category" sw="Chagua aina" /></h2>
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
        {sections.map(({ title, items }, index) => (
          <section key={index}>
            <h2 className="mb-5 text-2xl font-bold text-navy">{title}</h2>
            <ProductGrid products={items} />
          </section>
        ))}
        <section aria-label="Shopping and delivery" className="grid gap-6 border-t border-slate-200 pt-10 sm:grid-cols-3">
          {benefits.map(({ title, text }, index) => (
            <div key={index}>
              <h2 className="font-bold text-navy">{title}</h2>
              <p className="mt-1">{text}</p>
            </div>
          ))}
        </section>
      </Container>
    </>
  );
}
