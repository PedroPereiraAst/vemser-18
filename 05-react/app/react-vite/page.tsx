import TopicCard from "@/components/TopicCard";

export default function ReactVitePage() {
    return (
        <section className="mx-auto max-w-4xl space-y-6">
            <h1 className="text-3xl font-bold">React + Vite</h1>

            <div className="grid gap-6 md:grid-cols-2">
            <TopicCard
                titulo="Configurando o ambiente"
                descricao="O Vite oferece um ambiente de desenvolvimento..."
                pontos={[
                    "Utilize o comando  'npm create vite@latest'  para criar um novo projeto React com Vite."
                ]}
            />
            <TopicCard
                titulo="Estrutura do Projeto Vite + React"
                descricao="Como os arquivos principais se conectam no React puro com Vite."
                pontos={[
                    "index.html: possui a <div id='root'></div> onde o app é montado",
                    "src/main.tsx: ponto de entrada que inicializa o React",
                    "src/App.tsx: componente raiz da aplicação",
                ]}
            />
            <TopicCard
                titulo="React DOM"
                descricao="Biblioteca responsável por conectar o React ao navegador."
                pontos={[
                    "Faz a ponte entre o Virtual DOM do React e o DOM real do HTML",
                    "Usa createRoot(document.getElementById('root')!) para renderizar a árvore de componentes",
                    "Atualiza apenas os nós que mudaram na tela (reconciliação)",
                ]}
            />
            <TopicCard
                titulo="React Router"
                descricao="Biblioteca padrão para navegação em aplicações React SPA (Single Page Application)."
                pontos={[
                    "Versão: v7 (atual; v6 ainda muito presente em projetos)",
                    "Aplicação: roteamento client-side sem recarregar a página (BrowserRouter, Routes, Route, Link)",
                    "Fabricante / Mantenedor: Remix Software (adquirida pela Shopify; criada por Ryan Florence e Michael Jackson)",
                ]}
            />
            </div>
        </section>
    );
}