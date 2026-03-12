import React from 'react';
import { Link } from '@inertiajs/react';

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 p-6 mix-blend-difference text-white pointer-events-none">
            <div className="flex justify-between items-center max-w-[1440px] mx-auto w-full">
                <Link
                    href="/"
                    className="text-xl font-bold uppercase tracking-wider font-creato pointer-events-auto"
                >
                    Arcipta.com
                </Link>

                <nav className="hidden md:flex gap-8 pointer-events-auto">
                    <Link href="/about" className="hover:opacity-70 font-azeret text-sm uppercase tracking-widest">
                        About
                    </Link>
                    <Link
                        href="/growth-compass"
                        className="hover:opacity-70 font-azeret text-sm uppercase tracking-widest"
                    >
                        Growth Compass
                    </Link>
                    <Link
                        href="/portfolio"
                        className="hover:opacity-70 font-azeret text-sm uppercase tracking-widest"
                    >
                        Portfolio
                    </Link>
                </nav>
            </div>
        </header>
    );
}
