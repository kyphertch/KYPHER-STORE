import { AccountForm } from "@/components/account/AccountForm";
import { Container } from "@/components/common/Container";
import { updatePassword } from "@/services/auth";

export const metadata = { title: "Set new password" };

export default function Page() {
  return (
    <Container className="max-w-md py-12">
      <h1 className="mb-6 text-3xl font-bold text-navy">Set new password</h1>
      <AccountForm action={updatePassword} fields={[{ name: "password", label: "New password", type: "password", required: true }]} submit="Set new password" />
    </Container>
  );
}
