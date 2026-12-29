import { brand } from "@/config/brand";
import { Container } from "@/components/common/Container";
import { T } from "@/components/common/T";
import { getStoreInfo } from "@/services/catalogue";

export type Section = [title: string, points: string[]];

export async function LegalPage({ title, swahili, sections }: { title: string; swahili: string; sections: Section[] }) {
  const info = await getStoreInfo();

  return (
    <Container className="max-w-2xl py-12">
      <h1 className="text-3xl font-bold text-navy">{title}</h1>
      <p className="mt-2 text-sm text-slate-600">Last updated: 28 December 2026</p>
      <p className="mt-4 rounded-md bg-surface p-4"><T en="Questions? Contact us using the details at the bottom of this page." sw={swahili} /></p>
      {sections.map(([heading, points], index) => (
        <section key={heading}>
          <h2 className="mt-8 text-xl font-bold text-navy">{index + 1}. {heading}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">{points.map((point) => <li key={point}>{point}</li>)}</ul>
        </section>
      ))}
      <h2 className="mt-8 text-xl font-bold text-navy">Contact {brand.name}</h2>
      {info.contact_phone && <p className="mt-2">Phone and WhatsApp: {info.contact_phone}</p>}
      {info.contact_email && <p>Email: {info.contact_email}</p>}
    </Container>
  );
}
