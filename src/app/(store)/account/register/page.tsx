import Link from "next/link";
import { RegisterForm } from "@/components/account/RegisterForm";
import { Container } from "@/components/common/Container";

export const metadata = { title: "Create account" };

export default function Page() {
  return (
    <Container className="max-w-md py-12">
      <h1 className="mb-6 text-3xl font-bold text-navy">Create account</h1>
      <RegisterForm />
      <Link href="/account/login" className="mt-4 block underline">I already have an account</Link>
    </Container>
  );
}
