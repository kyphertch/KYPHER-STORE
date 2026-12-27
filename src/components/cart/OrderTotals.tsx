import { deliveryNote } from "@/config/delivery";
import { formatPrice } from "@/lib/utils/format-price";

export function OrderTotals({ subtotal }: { subtotal: number }) {
  return (
    <div className="mt-6">
      <p className="flex justify-between text-lg font-bold"><span>Items total</span><span>{formatPrice(subtotal)}</span></p>
      <p role="note" className="mt-2 rounded-md bg-amber-100 p-3 text-sm text-amber-900">{deliveryNote}</p>
    </div>
  );
}
