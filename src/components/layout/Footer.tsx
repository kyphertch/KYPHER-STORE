import { brand } from "@/config/brand";
import { T } from "@/components/common/T";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:justify-between">
        <div>
          <p className="font-bold">{siteConfig.name}</p>
          <p className="mt-1"><T en="Electronics retail in Tanzania." sw="Duka la vifaa vya umeme Tanzania." /></p>
        </div>
        <p className="flex gap-4 text-sm sm:order-last">
          <Link href="/terms" className="underline"><T en="Terms" sw="Masharti" /></Link>
          <Link href="/privacy" className="underline"><T en="Privacy" sw="Faragha" /></Link>
        </p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {mainNavigation.map(({ label, sw, href }) => (
              <li key={href}><Link href={href} className="hover:underline"><T en={label} sw={sw} /></Link></li>
            ))}
          </ul>
        </nav>
      </Container>
      <p className="border-t border-white/20 py-4 text-center text-sm">
        <T en="Designed and built by" sw="Imetengenezwa na" /> {brand.builtBy}
      </p>
    </footer>
  );
}
