"use client";

import { Button } from "@/components/common/Button";

export function PrintButton() {
  return <Button onClick={() => window.print()}>Print or save as PDF</Button>;
}
