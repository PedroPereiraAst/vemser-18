import TopicCard from "@/components/TopicCard";

export default function NextjsPage() {
    return (
        <section className="mx-auto max-w-4xl space-y-6">
            <h1 className="text-3xl font-bold">Next.js</h1>

            <div className="grid gap-6 md:grid-cols-2">
            <TopicCard
                titulo="O que é Next.js?"
                descricao="O Next.js é um framework React full-stack..."
                pontos={[
                    "Permite criar aplicações React híbridas",
                    "Suporta Server Components, Client Components e Shared Components",
                    ]}
            />
            <TopicCard
                titulo="App Router (Moderno)"
                descricao="Sistema de rotas atual do Next.js (introduzido no Next 13+)"
                pontos={[
                    "Baseado na pasta app/ (page.tsx define a rota, layout.tsx envolve as páginas)",
                    "Usa React Server Components por padrão",
                    "Suporta layouts aninhados, loading.tsx e streaming",
                    ]}
            />
            <TopicCard
                titulo="Pages Router (Legado)"
                descricao="Modelo clássico de roteamento do Next.js baseado na pasta pages/"
                pontos={[
                    "Cada arquivo em pages/ vira uma rota diretamente (ex.: pages/sobre.tsx)",
                    "Busca de dados feita via getServerSideProps e getStaticProps",
                    "Todos os componentes rodam com comportamento de Client/SSR tradicional",
                    ]}
            />
            <TopicCard
                titulo="Server vs Client Components"
                descricao="Separação de onde cada componente executa no App Router."
                pontos={[
                    "Server Component (padrão): roda só no servidor, não envia JS ao navegador, ideal para conteúdo estático e acesso a dados",
                    "Client Component ('use client'): roda no navegador, obrigatório para hooks (useState, useEffect) e eventos (onClick)",
                    "Reduz o tamanho do bundle JavaScript entregue ao usuário",
                    ]}
            />
            </div>
        </section>
    );
}