import { CartView } from "@/components/cart/CartView";
import { Container } from "@/components/common/Container";

export const metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <Container className="max-w-2xl py-12">
      <h1 className="mb-6 text-3xl font-bold text-navy">Cart</h1>
      <CartView />
    </Container>
  );
}
