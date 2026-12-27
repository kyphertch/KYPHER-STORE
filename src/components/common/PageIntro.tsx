import { Container } from "./Container";

export function PageIntro({ title, text }: { title: string; text: string }) {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-bold text-navy">{title}</h1>
      <p className="mt-3 max-w-prose">{text}</p>
    </Container>
  );
}
