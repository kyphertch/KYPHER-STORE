"use client";

import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { T } from "@/components/common/T";
import Form from "next/form";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LogoMark } from "@/components/common/Logo";
import { Container } from "@/components/common/Container";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-navy text-white">
      <p className="bg-surface py-1 text-center text-sm text-charcoal"><T en="Pay on delivery with cash or mobile money" sw="Lipa mzigo ukifika, kwa taslimu au simu" /></p>
      <Container className="flex flex-wrap items-center justify-between">
        <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2 py-4 text-xl font-bold">
          <LogoMark className="size-8 rounded-md ring-1 ring-white/40" />
          {siteConfig.name}
        </Link>
        <Form action="/products" role="search" onSubmit={() => setIsOpen(false)} className="order-[10000] flex w-full gap-2 pb-3 lg:order-none lg:w-auto lg:flex-1 lg:px-8 lg:pb-0">
          <input type="search" name="q" aria-label="Search products" placeholder="Search / Tafuta" className="min-h-10 w-full rounded-md bg-white px-3 text-charcoal" />
          <button type="submit" aria-label="Search" className="rounded-md bg-electric px-4">
            <Search aria-hidden className="size-5" />
          </button>
        </Form>
        <LanguageToggle />
        <ThemeToggle />
        <button
          type="button"
          className="p-2 sm:hidden"
          aria-expanded={isOpen}
          aria-controls="main-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <nav id="main-menu" aria-label="Main" className={`${isOpen ? "block" : "hidden"} w-full pb-3 sm:block sm:w-auto sm:pb-0`}>
          <ul className="flex flex-col sm:flex-row sm:gap-6">
            {mainNavigation.map(({ label, sw, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setIsOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                  className="block py-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  <T en={label} sw={sw} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
