export const siteConfig = {
  name: "KYPHER STORE",
  description: "Electronics retail in Tanzania.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: "TZS",
  locale: "en-TZ",
} as const;
