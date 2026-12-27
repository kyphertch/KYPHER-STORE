import Link from "next/link";
import { PageIntro } from "@/components/common/PageIntro";

export default function NotFound() {
  return (
    <>
      <PageIntro title="Page not found" text="The page you asked for does not exist." />
      <p className="text-center"><Link href="/" className="underline">Back to the store</Link></p>
    </>
  );
}
