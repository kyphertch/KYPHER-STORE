import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { TextField } from "@/components/common/TextField";

export const metadata = { title: "Style guide", robots: { index: false } };

const colors = ["bg-navy", "bg-electric", "bg-surface", "bg-charcoal", "bg-white"];

export default function StyleGuidePage() {
  return (
    <Container className="space-y-10 py-12">
      <section>
        <h1 className="text-3xl font-bold text-navy">Style guide</h1>
        <h2 className="mt-4 text-2xl font-semibold">Section heading</h2>
        <p className="mt-2">Body text for product descriptions. Price example: TZS 450,000</p>
        <div className="mt-4 flex gap-2">
          {colors.map((color) => <div key={color} className={`size-12 border border-slate-300 ${color}`} />)}
        </div>
      </section>
      <section className="flex flex-wrap gap-3" aria-label="Button styles">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button disabled>Disabled</Button>
      </section>
      <section className="grid max-w-md gap-4" aria-label="Form fields">
        <TextField label="Full name" autoComplete="name" />
        <TextField label="Phone number" type="tel" error="Enter a phone number." />
      </section>
    </Container>
  );
}
