interface FooterProps{
    autor: string;
    ano: number;
}

export default function Footer({
    autor,
    ano
}: FooterProps) {
    return (
        <footer className="border-t border-zinc-800 bg-zinc-900 px-6 py-4 text-center text-white">
            <p className="text-sm text-zinc-500">
                © {ano} {autor} — Task 01 React/Next.js
            </p>
        </footer>
    )
}