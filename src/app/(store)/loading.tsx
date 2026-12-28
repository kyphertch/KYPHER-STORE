import { InfinityLoader } from "@/components/common/InfinityLoader";

export default function Loading() {
  return (
    <div role="status" className="flex justify-center p-16 text-electric">
      <InfinityLoader className="size-16" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
