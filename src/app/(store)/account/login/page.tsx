import Link from "next/link";
import { Suspense } from "react";
import { AccountForm } from "@/components/account/AccountForm";
import { Container } from "@/components/common/Container";
import { signIn } from "@/services/auth";

export const metadata = { title: "Log in" };

type Props = { searchParams: Promise<{ next?: string }> };

export default function Page({ searchParams }: Props) {
  return (
    <Container className="max-w-md py-12">
      <h1 className="mb-6 text-3xl font-bold text-navy">Log in</h1>
      <Suspense>
        <LoginForm searchParams={searchParams} />
      </Suspense>
      <Link href="/account/register" className="mt-4 block underline">Create an account</Link>
      <Link href="/account/forgot" className="mt-2 block underline">Forgot your password?</Link>
    </Container>
  );
}

async function LoginForm({ searchParams }: Props) {
  const { next } = await searchParams;
  return (
    <>
      {next === "checkout" && <p className="mb-4">Log in or create an account to place your order. Your cart is saved.</p>}
      <AccountForm
        action={signIn}
        submit="Log in"
        hidden={{ next: next ?? "" }}
        fields={[
          { name: "email", label: "Email", type: "email", required: true },
          { name: "password", label: "Password", type: "password", required: true },
        ]}
      />
    </>
  );
}
