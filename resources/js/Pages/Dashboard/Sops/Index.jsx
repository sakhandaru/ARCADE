import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Search, Plus, Filter, BookOpen, Clock, Tag, ChevronRight } from 'lucide-react';

export default function Index({ sops }) {
    return (
        <DashboardLayout>
            <Head title="SOPs - ARCADE" />
            
            <div className="space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight">Standard Operating Procedures</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Internal knowledge base and process engineering.</p>
                    </div>
                    <button className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all font-azeret text-[10px] uppercase tracking-[0.2em] font-bold border border-white/5">
                        <Plus className="w-4 h-4" />
                        <span>Create New SOP</span>
                    </button>
                </header>

                {/* Categories / Search */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#FF6B00] transition-colors" />
                        <input 
                            type="text" 
                            placeholder="SEARCH PROCEDURES..." 
                            className="w-full bg-white/2 border border-white/5 rounded-xl py-3 pl-12 pr-4 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        />
                    </div>
                </div>

                {/* SOP Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sops.map((sop) => (
                        <div key={sop.id} className="group p-8 rounded-3xl bg-white/1 border border-white/5 hover:border-[#FF6B00]/30 transition-all duration-500 cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ChevronRight className="w-5 h-5 text-[#FF6B00]" />
                            </div>
                            
                            <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 flex items-center justify-center mb-6 border border-[#FF6B00]/20">
                                <BookOpen className="w-5 h-5 text-[#FF6B00]" />
                            </div>

                            <h3 className="text-xl font-bold mb-4 group-hover:text-[#FF6B00] transition-colors leading-tight">{sop.title}</h3>
                            
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-white/40">
                                    <Tag className="w-3.5 h-3.5" />
                                    <span className="text-[10px] font-azeret uppercase tracking-widest">{sop.category}</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/40">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span className="text-[10px] font-azeret uppercase tracking-widest">Updated {sop.updated_at}</span>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
                                <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-azeret text-white/40 uppercase tracking-widest">{sop.version}</span>
                                <span className="text-[9px] font-azeret text-[#FF6B00] uppercase tracking-[0.2em] font-bold opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">View Doc</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
