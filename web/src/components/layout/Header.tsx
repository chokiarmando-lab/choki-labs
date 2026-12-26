import Link from "next/link";
import Navbar from "./Navbar";

const Header = () => {
    return (
    <header className="border-b border-border bg-surface text-foreground">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
                <Link href="/" className="font-heading text-2xl font-bold">
                Choki<span className="text-accent"> Labs</span>
                </Link>

            <div className="hidden items-center gap-6 md:flex">
                <Navbar />
                <Link
                href="/contact"
                className="rounded-md bg-accent px-4 py-2 font-semibold text-background hover:opacity-90"
                >
                Hire me
                </Link>
            </div>
        </div>
    </header>
    );
};

export default Header;