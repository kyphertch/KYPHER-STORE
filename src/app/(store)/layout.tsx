import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

import { CatalogProvider } from "@/providers/CatalogProvider";
import { getProducts } from "@/services/catalogue";

export default async function StoreLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const products = await getProducts();

  return (
    <CatalogProvider products={products}>
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={<div className="h-36 bg-navy" />}>
        <Header />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
    </CatalogProvider>
  );
}
