import { brand } from "@/config/brand";
import { LegalPage, type Section } from "@/components/legal/LegalPage";

export const metadata = { title: "Terms and conditions" };

const sections: Section[] = [
  ["About these terms", [`${brand.name} is a single-seller electronics shop serving customers in Tanzania. These terms apply when you use this website or place an order. The laws of Tanzania apply.`]],
  ["Your account", ["You need an account to order. Give correct details and keep your password private.", "Tell us quickly if you think someone else is using your account. We may suspend accounts used for fraud or false orders."]],
  ["Prices and orders", ["Prices are in Tanzanian shillings (TZS). The delivery fee is extra and depends on distance.", "Placing an order is a request to buy. It is accepted when we confirm it. We may decline it, for example if an item is out of stock or a price is clearly wrong."]],
  ["Delivery", ["We add the delivery fee after you order and contact you to agree on it. You may cancel if you do not accept the fee.", "We deliver within 30 days of your order unless we agree otherwise with you. If we cannot, you may cancel, and we return any money paid."]],
  ["Payment", [`You pay by cash or mobile money when the goods are delivered. Pay only to ${brand.name} and keep your receipt.`]],
  ["Cancelling and returns", [
    "Before delivery, you can cancel a pending order from your account, or contact us.",
    "After delivery, you may cancel within 7 days of receiving the goods, as provided by the Electronic Transactions Act. Contact us, and return the item unused and complete, with its accessories and packaging where possible.",
    "You pay the direct cost of returning goods you no longer want. We refund money you paid within 30 days of the cancellation.",
    "Some goods may be excluded from this right by law, such as items made or personalised for you.",
  ]],
  ["Faulty or wrong goods", ["If an item is faulty, damaged, wrong or not as described, contact us as soon as possible. We will repair, replace or refund it as the law requires, and you will not pay the return cost.", "A manufacturer's warranty applies only where it is stated for that product."]],
  ["Your legal rights and complaints", ["Nothing here removes rights you have under Tanzanian law, including consumer protection law.", "Contact us first about a complaint. You may also take it to the Fair Competition Commission."]],
];

export default function Page() {
  return <LegalPage title="Terms and conditions" swahili="Kwa kifupi: unalipa mzigo ukifika, unaweza kurudisha ndani ya siku 7 baada ya kuupokea. Wasiliana nasi kwa maswali." sections={sections} />;
}
