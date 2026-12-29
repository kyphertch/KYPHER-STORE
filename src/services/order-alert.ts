import { brand } from "@/config/brand";
// Server only: reads secret keys. Imported by the order server action.
export async function sendOrderAlert(reference: string, customer: Record<string, string>) {
  const { RESEND_API_KEY, ORDER_ALERT_EMAIL, NEXT_PUBLIC_SITE_URL } = process.env;
  if (!RESEND_API_KEY || !ORDER_ALERT_EMAIL) return;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `${brand.name} <onboarding@resend.dev>`,
        to: ORDER_ALERT_EMAIL,
        subject: `New order ${reference}`,
        text: [
          `New order ${reference}`,
          `Customer: ${customer.name}`,
          `Phone: ${customer.phone}`,
          `Deliver to: ${customer.address}, ${customer.district}, ${customer.region}`,
          "",
          "Add the delivery fee and confirm the order:",
          `${NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/admin/orders/${reference}`,
        ].join("\n"),
      }),
    });
    if (!response.ok) console.error("Order alert failed with status", response.status);
  } catch {
    // The order is already saved, so an email problem must not fail it.
    console.error("Order alert could not be sent.");
  }
}
