import { T } from "@/components/common/T";
import { CheckCircle2, Clock, PackageCheck, PackageOpen, Truck, XCircle } from "lucide-react";

const statuses = {
  pending: { label: <T en="Order placed" sw="Imepokelewa" />, message: <T en="We have your order and will confirm it soon." sw="Tumepokea oda yako. Tutaithibitisha karibuni." />, icon: Clock, style: "bg-amber-100 text-amber-900" },
  confirmed: { label: <T en="Confirmed" sw="Imethibitishwa" />, message: <T en="Your order is confirmed." sw="Oda yako imethibitishwa." />, icon: CheckCircle2, style: "bg-blue-100 text-blue-900" },
  processing: { label: <T en="Being prepared" sw="Inaandaliwa" />, message: <T en="We are packing your items." sw="Tunaandaa mzigo wako." />, icon: PackageOpen, style: "bg-indigo-100 text-indigo-900" },
  shipped: { label: <T en="On the way" sw="Iko njiani" />, message: <T en="Your order is on its way. Keep your phone close." sw="Mzigo wako uko njiani. Kaa karibu na simu." />, icon: Truck, style: "bg-sky-100 text-sky-900" },
  delivered: { label: <T en="Delivered" sw="Imefika" />, message: <T en="Your order has arrived. Thank you for shopping with us." sw="Mzigo umefika. Asante kwa kununua kwetu." />, icon: PackageCheck, style: "bg-green-100 text-green-900" },
  cancelled: { label: <T en="Cancelled" sw="Imefutwa" />, message: <T en="This order was cancelled." sw="Oda hii imefutwa." />, icon: XCircle, style: "bg-red-100 text-red-900" },
};
type Status = keyof typeof statuses;
const steps: Status[] = ["pending", "confirmed", "processing", "shipped", "delivered"];

export function StatusBadge({ status }: { status: string }) {
  const { label, icon: Icon, style } = statuses[status as Status] ?? statuses.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${style}`}>
      <Icon aria-hidden className="size-4" /> {label}
    </span>
  );
}

export function OrderProgress({ status }: { status: string }) {
  const current = steps.indexOf(status as Status);
  return (
    <div className="my-6 rounded-md border border-slate-300 p-5">
      <StatusBadge status={status} />
      <p className="mt-2 text-lg font-semibold">{statuses[status as Status]?.message}</p>
      {current >= 0 && (
        <ol aria-label="Order progress" className="mt-5 grid gap-3 sm:grid-cols-5">
          {steps.map((step, index) => {
            const { label, icon: Icon } = statuses[step];
            return (
              <li key={step} aria-current={index === current ? "step" : undefined} className="flex items-center gap-3 sm:flex-col sm:text-center">
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${index <= current ? "bg-electric text-white" : "bg-surface text-slate-600"}`}>
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className={`text-sm ${index <= current ? "font-semibold" : "text-slate-600"}`}>{label}</span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
