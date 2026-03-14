import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { ArrowUpRight, TrendingUp } from 'lucide-react';

export default function Index({ stats }) {
    return (
        <DashboardLayout>
            <Head title="Dashboard - ARCADE" />
            
            <div className="space-y-10">
                <header>
                    <h1 className="text-3xl font-bold font-creato uppercase tracking-tight">Executive Summary</h1>
                    <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} — Welcome back, Commander.</p>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat) => (
                        <div key={stat.name} className="p-8 rounded-2xl bg-white/2 border border-white/5 hover:border-white/10 transition-all duration-500 group">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] font-azeret text-white/40 uppercase tracking-[0.2em]">{stat.name}</span>
                                <div className="p-2 rounded-lg bg-[#FF6B00]/10 text-[#FF6B00]">
                                    <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="flex items-baseline gap-3">
                                <span className="text-3xl font-bold font-creato tracking-tighter">{stat.value}</span>
                                <span className="text-[#25D366] text-xs font-azeret uppercase flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3" />
                                    {stat.change}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts Placeholder Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 aspect-video rounded-3xl bg-white/1 border border-dashed border-white/10 flex items-center justify-center group overflow-hidden relative">
                        <div className="absolute inset-0 bg-linear-to-br from-[#FF6B00]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <span className="font-azeret text-[10px] text-white/20 uppercase tracking-[0.3em] relative z-10">Revenue Intelligence Data Visualization Pipeline</span>
                    </div>
                    <div className="aspect-square lg:aspect-auto rounded-3xl bg-white/1 border border-dashed border-white/10 flex items-center justify-center group">
                         <span className="font-azeret text-[10px] text-white/20 uppercase tracking-[0.3em]">Hunters Activity</span>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
