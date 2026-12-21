import Link from "next/link";

interface TopicCardProps {
    titulo: string;
    descricao: string;
    pontos?: string[];
    href?: string;
}

export default function TopicCard({
    titulo,
    descricao,
    pontos,
    href
}: TopicCardProps) {
    return (
        <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-xl font-semibold text-white">{titulo}</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">{descricao}</p>

            {pontos && (
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-400">
                    {pontos.map((ponto) => (
                        <li key={ponto}>{ponto}</li>
                    ))}
                </ul>
            )}

            {href && (
                <Link
                    href={href}
                    className="mt-4 inline-block text-sm font-medium text-sky-400 hover:underline"
                >
                    Acessar conteúdo →
                </Link>
            )}
        </article>
    );
}