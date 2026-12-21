import TopicCard from "../components/TopicCard";

export default function Home() {
  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-3xl font-bold">
        Home
      </h1>

      <div className="grid gap-6 md:grid-cols-3">
        <TopicCard
          titulo="Transpilação TS → JS"
          descricao="Como o TypeScript vira JavaScript que o navegador entende."
          href="/transpilacao"
        />
        <TopicCard
          titulo="React/Vite"
          descricao="Como o React funciona com o Vite e suas funcionalidades."
          href="/react-vite"
        />
        <TopicCard
          titulo="Next.js"
          descricao="O que é Next.js e como ele funciona."
          href="/nextjs"
        />
      </div>
    </section>
  );
}
