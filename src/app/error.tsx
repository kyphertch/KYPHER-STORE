"use client";

import { Button } from "@/components/common/Button";
import { PageIntro } from "@/components/common/PageIntro";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="text-center">
      <PageIntro title="Something went wrong" text="Check your connection and try again." />
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
