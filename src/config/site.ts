import { brand } from "@/config/brand";
export const siteConfig = {
  name: brand.name,
  description: "Electronics retail in Tanzania.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: "TZS",
  locale: "en-TZ",
} as const;
