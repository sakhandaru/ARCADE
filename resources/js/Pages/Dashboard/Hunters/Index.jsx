import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Search, Plus, Filter, MoreHorizontal, UserPlus } from 'lucide-react';

export default function Index({ hunters }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'hot': return 'text-[#FF6B00] bg-[#FF6B00]/10';
            case 'project': return 'text-[#25D366] bg-[#25D366]/10';
            case 'lead': return 'text-white/60 bg-white/5';
            case 'lost': return 'text-red-400 bg-red-400/10';
            default: return 'text-white/40 bg-white/5';
        }
    };

    return (
        <DashboardLayout>
            <Head title="Hunters - ARCADE" />
            
            <div className="space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight">Hunters Management</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Managing leads, clients, and opportunities.</p>
                    </div>
                    <button className="flex items-center gap-2 px-6 py-3 bg-[#FF6B00] hover:bg-[#FF8533] text-white rounded-xl transition-all font-azeret text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-[#FF6B00]/20">
                        <UserPlus className="w-4 h-4" />
                        <span>Add New Hunter</span>
                    </button>
                </header>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#FF6B00] transition-colors" />
                        <input 
                            type="text" 
                            placeholder="SEARCH HUNTERS..." 
                            className="w-full bg-white/2 border border-white/5 rounded-xl py-3 pl-12 pr-4 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-6 py-3 bg-white/2 border border-white/5 rounded-xl text-white/60 hover:text-white hover:border-white/10 transition-all font-azeret text-[10px] uppercase tracking-widest">
                        <Filter className="w-4 h-4" />
                        <span>Filters</span>
                    </button>
                </div>

                {/* Data Table */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/1">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/2">
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Contact</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Company</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Status</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Value</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Source</th>
                                <th className="p-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {hunters.map((hunter) => (
                                <tr key={hunter.id} className="hover:bg-white/2 transition-colors group cursor-pointer">
                                    <td className="p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#FF6B00]/20 to-transparent flex items-center justify-center border border-white/5">
                                                <span className="text-[10px] font-bold text-[#FF6B00]">{hunter.name.charAt(0)}</span>
                                            </div>
                                            <span className="text-sm font-medium">{hunter.name}</span>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-xs text-white/60 font-azeret uppercase tracking-widest">{hunter.company}</span>
                                    </td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-bold font-azeret uppercase tracking-widest ${getStatusColor(hunter.status)}`}>
                                            {hunter.status}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-sm font-creato font-bold">{hunter.value}</span>
                                    </td>
                                    <td className="p-6 text-xs text-white/40 font-azeret uppercase tracking-widest">
                                        {hunter.source}
                                    </td>
                                    <td className="p-6 text-right">
                                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/20 hover:text-white">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
}
