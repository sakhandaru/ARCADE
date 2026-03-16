import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-6 py-16">
            <div className="w-full max-w-md">
                <div className="flex justify-center mb-8">
                    <Link href="/" className="text-xl font-bold font-creato uppercase tracking-widest text-white">
                        ARCADE
                    </Link>
                </div>
                <div className="bg-neutral-900/60 border border-white/10 rounded-2xl p-8 shadow-2xl">
                    {children}
                </div>
            </div>
        </div>
    );
}
