import { Hero } from "@/components/sections/Hero";

export default function HomePage() {
  return (
    <main>
      <Hero
        title="Comunidade Novo Tempo"
        subtitle="Um novo tempo começa aqui."
        ctaLabel="Saiba mais"
        ctaHref="/sobre"
      />
    </main>
  );
}
