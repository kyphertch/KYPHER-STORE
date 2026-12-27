import { Suspense } from "react";

export function AdminPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold text-navy">{title}</h1>
      <Suspense fallback={<p>Loading…</p>}>{children}</Suspense>
    </>
  );
}
