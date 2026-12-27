import { AccountForm } from "@/components/account/AccountForm";
import { Container } from "@/components/common/Container";
import { requestReset } from "@/services/auth";

export const metadata = { title: "Reset password" };

export default function Page() {
  return (
    <Container className="max-w-md py-12">
      <h1 className="mb-6 text-3xl font-bold text-navy">Reset password</h1>
      <AccountForm action={requestReset} fields={[{ name: "email", label: "Email", type: "email", required: true }]} submit="Reset password" />
    </Container>
  );
}
