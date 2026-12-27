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
          <p className="mt-1">{siteConfig.description}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {mainNavigation.map(({ label, href }) => (
              <li key={href}><Link href={href} className="hover:underline">{label}</Link></li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
