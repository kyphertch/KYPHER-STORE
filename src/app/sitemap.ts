import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getProducts } from "@/services/catalogue";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  return ["", "/products", "/contact", "/terms", "/privacy", ...products.map((p) => `/products/${p.id}`)].map((path) => ({ url: `${siteConfig.url}${path}` }));
}
