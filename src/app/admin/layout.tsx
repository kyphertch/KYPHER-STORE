import Link from "next/link";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Container } from "@/components/common/Container";

export const metadata = { title: "Admin", robots: { index: false } };

const links = [["Overview", "/admin"], ["Orders", "/admin/orders"], ["Products", "/admin/products"], ["Customers", "/admin/customers"], ["Settings", "/admin/settings"], ["View store", "/"]];

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <nav aria-label="Admin" className="bg-navy text-white">
        <Container className="flex flex-wrap gap-x-5 py-3">
          {links.map(([label, href]) => <Link key={href} href={href} className="py-1 hover:underline">{label}</Link>)}
          <ThemeToggle />
        </Container>
      </nav>
      <main><Container className="max-w-3xl py-8">{children}</Container></main>
    </>
  );
}
