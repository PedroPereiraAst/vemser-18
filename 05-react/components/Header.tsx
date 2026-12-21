import Link from "next/link";

interface HeaderProps {
    titulo: string;
}

export default function Header({titulo}: HeaderProps) {
    return (
        <header className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-6 py-4 text-white">
            <Link href={"/"} className="text-lg font-bold tracking-tight">
            {titulo}</Link>
            <nav className="flex gap-6 text-sm text-zinc-300">
                <Link href="/" className="transition-colors hover:text-white">
                Home</Link>
                <Link href="/transpilacao" className="transition-colors hover:text-white">
                Transpilacao</Link>
                <Link href="/react-vite" className="transition-colors hover:text-white">
                React + Vite</Link>
                <Link href="/nextjs" className="transition-colors hover:text-white">
                NextJS</Link>
            </nav>
        </header>
    );
}