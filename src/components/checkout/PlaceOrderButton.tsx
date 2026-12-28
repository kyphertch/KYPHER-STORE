import { Check } from "lucide-react";
import { InfinityLoader } from "@/components/common/InfinityLoader";
import { T } from "@/components/common/T";

type Props = { state: "idle" | "sending" | "done"; onClick: () => void };

export function PlaceOrderButton({ state, onClick }: Props) {
  const isIdle = state === "idle";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!isIdle}
      className={`flex h-14 items-center justify-center rounded-full font-semibold text-white transition-all duration-500 motion-reduce:transition-none ${isIdle ? "w-48" : "w-14"} ${state === "done" ? "bg-green-600" : "bg-electric"}`}
    >
      {isIdle && <T en="Place order" sw="Tuma oda" />}
      {state === "sending" && <InfinityLoader />}
      {state === "done" && <Check aria-hidden className="pop size-8" strokeWidth={3} />}
      {!isIdle && (
        <span className="sr-only">
          {state === "done" ? <T en="Order placed" sw="Oda imetumwa" /> : <T en="Sending your order" sw="Tunatuma oda yako" />}
        </span>
      )}
    </button>
  );
}
