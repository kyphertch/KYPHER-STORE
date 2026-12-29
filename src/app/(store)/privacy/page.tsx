import { brand } from "@/config/brand";
import { LegalPage, type Section } from "@/components/legal/LegalPage";

export const metadata = { title: "Privacy policy" };

const sections: Section[] = [
  ["Who is responsible", [`${brand.name} decides how your personal information is used on this website, and handles it under the Personal Data Protection Act of Tanzania.`]],
  ["What we collect", ["Account details: name, phone number, email and password (stored in scrambled form).", "Order details: items, delivery region, district, address, instructions, payment choice and order history.", "Reviews you write. Your first name is shown publicly with your review."]],
  ["Why we use it", ["To create your account, deliver orders, contact you, give receipts, handle returns and prevent fraud.", "To keep records the law requires. We do not sell your information."]],
  ["Who receives it", ["Our staff and whoever delivers your order, only as needed.", "Service providers: Supabase (database and sign-in), Vercel (website hosting), Resend (order alerts to us) and WhatsApp when we message you.", "Authorities, when the law requires it."]],
  ["Storage outside Tanzania", ["Our service providers store or process information on servers outside Tanzania. Our database is in Europe. By law, such transfers must meet the conditions of the Personal Data Protection Act."]],
  ["Cookies and your device", ["We use cookies to keep you signed in. Your browser also stores your cart, language and light or dark choice. We do not use advertising cookies."]],
  ["How long we keep it", ["Account information is kept while your account is open. Order records are kept as long as needed for returns, accounting and legal duties."]],
  ["Your rights", ["You may ask to see, correct or delete your information, or object to how it is used. Some records may have to be kept by law.", "Contact us to make a request. You may also complain to the Personal Data Protection Commission (PDPC)."]],
  ["Security and changes", ["Access to customer information is restricted, and the website uses encrypted connections. No system is completely secure.", "We will update this page and its date when the policy changes."]],
];

export default function Page() {
  return <LegalPage title="Privacy policy" swahili="Kwa kifupi: tunatumia taarifa zako kushughulikia oda zako tu, na hatuziuzi. Unaweza kuomba kuziona, kurekebisha au kufuta." sections={sections} />;
}
