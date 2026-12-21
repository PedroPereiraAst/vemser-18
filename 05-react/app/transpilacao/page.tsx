import TopicCard from "@/components/TopicCard";

export default function TranspilacaoPage() {
    return (
        <section className="mx-auto max-w-4xl space-y-6">
            <h1 className="text-3xl font-bold">Transpilação TS para JS</h1>

            <div className="grid gap-6 md:grid-cols-2">
            <TopicCard
                titulo="Por que transpilar?"
                descricao="Navegadores e o Node.js executam JavaScript..."
                pontos={[
                    "Browsers não entendem tipagem estática nem JSX nativamente",
                    "Transpilação converte código TS/TSX em JS compatível (ECMAScript)",
                ]}
            />
            <TopicCard
                titulo="tsc (TypeScript Compiler)"
                descricao="O tsc é o compilador oficial do TypeScript."
                pontos={[
                    "Faz a checagem estática de tipos antes de rodar o código",
                    "Converte .ts e .tsx para .js conforme o tsconfig.json",
                    "Remove interfaces, types e anotações de tipo no JS final",
                ]}
            />
            <TopicCard
                titulo="Transpilers Modernos (SWC, esbuild, Babel)"
                descricao="Ferramentas focadas em velocidade de conversão no dia a dia."
                pontos={[
                    "Next.js usa SWC (escrito em Rust) para transpilar rápido",
                    "Vite usa esbuild (escrito em Go) em desenvolvimento",
                    "Eles focam em velocidade de conversão, enquanto o tsc garante a tipagem",
                ]}
            />
            </div>
        </section>
    );
}