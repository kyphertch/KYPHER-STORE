import type { Metadata } from "next";
import "@fontsource-variable/source-sans-3";
import { siteConfig } from "@/config/site";
import "./globals.css";

const themeScript = `let t;try{t=localStorage.getItem("kypher-theme")}catch(e){}try{document.documentElement.dataset.lang=localStorage.getItem("kypher-lang")||"en"}catch(e){}document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  openGraph: { siteName: siteConfig.name, locale: "en_TZ", type: "website", title: siteConfig.name, description: siteConfig.description },
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before the page paints, so dark mode does not flash white. */}
        {/* The server sends real JavaScript; React on the client sees plain text and does not warn. */}
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
