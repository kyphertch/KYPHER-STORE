import { AdminPage } from "@/components/admin/AdminPage";
import { OrderList } from "@/components/admin/OrderList";
import { requireAdmin } from "@/services/session";

export default function Page() {
  return <AdminPage title="Orders"><Orders /></AdminPage>;
}

async function Orders() {
  const supabase = await requireAdmin();
  const { data, error } = await supabase.from("orders").select("reference, customer_name, status, total").order("created_at", { ascending: false }).limit(100);
  if (error) throw new Error("Could not load orders.");
  return <OrderList orders={data} />;
}
