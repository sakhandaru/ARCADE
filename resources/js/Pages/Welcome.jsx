import React from 'react';
import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';

export default function Welcome() {
    return (
        <MainLayout>
            <Head title="ARCADE - Arcipta Company OS" />
            
            <div className="min-h-screen bg-background text-white flex flex-col items-center justify-center p-6 selection:bg-[#FF6B00] selection:text-white">
                <div className="max-w-4xl w-full text-center space-y-8">
                    <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium tracking-wider text-white/60 mb-4 uppercase">
                        ARCADE SYSTEM v1.0
                    </div>
                    
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none">
                        ENGINEERING <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-white to-white/40">
                            THE FUTURE
                        </span>
                    </h1>
                    
                    <p className="max-w-2xl mx-auto text-xl text-white/50 leading-relaxed font-light uppercase tracking-wide">
                        Arcipta's internal OS developed to manage clients, finance, and hunter operations with precision and speed.
                    </p>

                    <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
                        {[
                            { name: 'Hunters', desc: 'CRM & Lead Management' },
                            { name: 'Finance', desc: 'Payroll & Invoicing' },
                            { name: 'SOP', desc: 'Internal Knowledge Base' }
                        ].map((module) => (
                            <div key={module.name} className="p-8 rounded-2xl border border-white/5 bg-white/2 backdrop-blur-xs hover:bg-white/5 transition-all duration-500 group cursor-pointer hover:border-white/20">
                                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#FF6B00] transition-colors">{module.name}</h3>
                                <p className="text-xs text-white/40 uppercase tracking-widest">{module.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
