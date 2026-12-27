import { Mail, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { deliveryNote } from "@/config/delivery";
import { getStoreInfo } from "@/services/catalogue";

export const metadata = { title: "Support and store policies" };

const faqs = [
  ["Do I pay online?", "No. You pay by cash or mobile money when your order arrives."],
  ["How do I follow my order?", "Log in, open Account and choose the order."],
  ["Can I cancel?", "Yes, while the order is pending. Open the order and choose Cancel order."],
];

export default async function ContactPage() {
  const info = await getStoreInfo();
  const policies = [
    ["Ordering", "You need an account to place an order. Follow its progress under Account."],
    ["Payment", "Pay by cash or mobile money when your order is delivered."],
    ["Delivery", deliveryNote],
    ["Returns and warranty", "Contact us about a problem with your order. A full returns policy has not been published yet."],
    ["Terms of use", "Prices are in Tanzanian shillings. An order is subject to stock, and we may contact you to confirm it. You may cancel while it is still pending."],
    ["Your information", "We use your name, phone, email and address to manage your account and deliver your orders."],
  ];

  const phone = info.contact_phone;
  const email = info.contact_email;
  const contacts = [
    ...(phone ? [
      { label: "Call us", value: phone, href: `tel:${phone}`, icon: Phone, style: "bg-blue-100 text-blue-900" },
      { label: "WhatsApp", value: "Start a chat", href: `https://wa.me/${phone.replace(/\D/g, "").replace(/^0/, "255")}`, icon: MessageCircle, style: "bg-green-100 text-green-900" },
    ] : []),
    ...(email ? [{ label: "Email us", value: email, href: `mailto:${email}`, icon: Mail, style: "bg-amber-100 text-amber-900" }] : []),
  ];

  return (
    <Container className="max-w-2xl py-12">
      <h1 className="text-3xl font-bold text-navy">Support and store policies</h1>
      <h2 className="mt-8 text-xl font-bold text-navy">Contact us</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
        {contacts.map(({ label, value, href, icon: Icon, style }) => (
          <li key={label}>
            <a href={href} className="flex h-full items-center gap-3 rounded-md border border-slate-300 p-4 hover:border-electric sm:flex-col sm:text-center">
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-full ${style}`}>
                <Icon aria-hidden className="size-5" />
              </span>
              <span className="min-w-0">
                <strong className="block text-navy">{label}</strong>
                <span className="break-all text-sm">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      {!contacts.length && <p className="mt-2">Contact details will be published soon.</p>}
      <h2 className="mt-8 text-xl font-bold text-navy">Frequently asked questions</h2>
      {faqs.map(([question, answer]) => (
        <details key={question} className="border-b border-slate-200 py-3">
          <summary className="font-semibold">{question}</summary>
          <p className="mt-2">{answer}</p>
        </details>
      ))}
      {policies.map(([title, body]) => (
        <section key={title}>
          <h2 className="mt-6 text-xl font-bold text-navy">{title}</h2>
          <p className="mt-2">{body}</p>
        </section>
      ))}
    </Container>
  );
}
