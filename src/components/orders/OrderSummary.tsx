import { CreditCard, MapPin, User } from "lucide-react";
import { T } from "@/components/common/T";
import { formatPrice } from "@/lib/utils/format-price";

type Props = {
  customer: string;
  address: string;
  payment: React.ReactNode;
  items: { key: string; name: string; quantity: number; price: number }[];
  subtotal: number;
  deliveryFee: number | null;
};

export function OrderSummary({ customer, address, payment, items, subtotal, deliveryFee }: Props) {
  const details = [
    { icon: User, title: <T en="Customer" sw="Mteja" />, value: customer },
    { icon: MapPin, title: <T en="Deliver to" sw="Tunaleta hapa" />, value: address },
    { icon: CreditCard, title: <T en="Payment" sw="Malipo" />, value: payment },
  ];

  return (
    <div className="my-5 grid gap-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {details.map(({ icon: Icon, title, value }, index) => (
          <div key={index} className="rounded-md border border-slate-300 p-4">
            <p className="flex items-center gap-2 text-sm text-slate-600"><Icon aria-hidden className="size-4 text-electric" /> {title}</p>
            <p className="mt-2 break-words font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="rounded-md border border-slate-300 p-4">
        <ul className="divide-y divide-slate-200">
          {items.map((item) => (
            <li key={item.key} className="flex justify-between gap-4 py-3">
              <span><strong className="block">{item.name}</strong><span className="text-sm text-slate-600">{item.quantity} × {formatPrice(item.price)}</span></span>
              <span className="shrink-0 font-semibold">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 space-y-1 border-t border-slate-300 pt-3">
          <p className="flex justify-between"><span><T en="Items" sw="Bidhaa" /></span><span>{formatPrice(subtotal)}</span></p>
          <p className="flex justify-between"><span><T en="Delivery" sw="Usafiri" /></span><span>{deliveryFee === null ? <T en="To be confirmed" sw="Tutakujulisha" /> : formatPrice(deliveryFee)}</span></p>
          <p className="flex justify-between text-xl font-bold text-navy">
            <span>{deliveryFee === null ? <T en="Total before delivery" sw="Jumla bila usafiri" /> : <T en="Total" sw="Jumla" />}</span>
            <span>{formatPrice(subtotal + (deliveryFee ?? 0))}</span>
          </p>
        </div>
      </div>
      {deliveryFee === null && (
        <p role="note" className="rounded-md bg-amber-100 p-3 text-sm text-amber-900">
          <T en="The delivery fee depends on how far you are. We will contact you to agree on it." sw="Gharama ya usafiri inategemea umbali wako. Tutakupigia tukubaliane." />
        </p>
      )}
    </div>
  );
}
