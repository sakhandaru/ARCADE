import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Search, Plus, BookOpen, Clock, Tag, Pencil, Trash2 } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import SopForm from './Partials/SopForm';

export default function Index({ sops, categories }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedSop, setSelectedSop] = useState(null);

    const { delete: destroy } = useForm();

    const openCreate = () => {
        setSelectedSop(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (sop, e) => {
        if (e) {
            e.stopPropagation();
        }
        setSelectedSop(sop);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (sop, e) => {
        e.stopPropagation();
        if (confirm(`Decommission procedural protocol ${sop.title}? Warning: This record will be expunged from the internal knowledge base.`)) {
            destroy(`/admin/sops/${sop.id}`, { preserveScroll: true });
        }
    };

    return (
        <DashboardLayout>
            <Head title="SOPs - ARCADE" />
            
            <div className="space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Internal Protocols</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Executive process engineering & technical documentation.</p>
                    </div>
                    <button
                        onClick={openCreate}
                        className="flex items-center gap-2 px-6 py-3 bg-[#FF6B00] hover:bg-[#FF8533] text-white rounded-xl transition-all font-azeret text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Provision Protocol</span>
                    </button>
                </header>

                {/* Categories / Search */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#FF6B00] transition-colors" />
                        <input 
                            type="text" 
                            placeholder="SEARCH INTERNAL KNOWLEDGE..." 
                            className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-12 pr-4 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all font-light placeholder:text-white/10 text-white"
                        />
                    </div>
                </div>

                {/* SOP Table */}
                <div className="overflow-hidden rounded-3xl border border-white/5 bg-white/1">
                    <table className="w-full text-left">
                        <thead className="bg-white/2">
                            <tr className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-azeret">
                                <th className="px-6 py-4">Protocol</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Version</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sops.map((sop) => (
                                <tr 
                                    key={sop.id} 
                                    onClick={() => openEdit(sop)}
                                    className="group border-t border-white/5 hover:bg-white/2 transition-colors cursor-pointer"
                                >
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 flex items-center justify-center border border-[#FF6B00]/20 shrink-0">
                                                <BookOpen className="w-5 h-5 text-[#FF6B00]" />
                                            </div>
                                            <div>
                                                <div className="font-creato uppercase tracking-tight text-white group-hover:text-[#FF6B00] transition-colors">{sop.title}</div>
                                                <div className="text-[10px] font-azeret text-white/40 uppercase tracking-widest mt-1">Initialize Procedure</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2 text-white/50">
                                            <Tag className="w-3.5 h-3.5" />
                                            <span className="text-[10px] font-azeret uppercase tracking-widest">{sop.category}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2 text-white/50">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span className="text-[10px] font-azeret uppercase tracking-widest">Alpha • v{sop.version}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-[9px] font-azeret uppercase tracking-widest bg-white/5 text-white/50 border border-white/10">
                                            Active
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button 
                                                onClick={(e) => openEdit(sop, e)}
                                                className="p-2.5 rounded-xl bg-white/5 text-white/40 hover:bg-white/10 hover:text-white transition-all border border-white/5"
                                            >
                                                <Pencil className="w-3.5 h-3.5" />
                                            </button>
                                            <button 
                                                onClick={(e) => handleDelete(sop, e)}
                                                className="p-2.5 rounded-xl bg-white/5 text-white/40 hover:bg-red-500/10 hover:text-red-500 transition-all border border-white/5"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedSop ? "Refine Procedural Protocol" : "Deploy New Protocol"}
                maxWidth="3xl"
            >
                <div className="space-y-1 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">Technical Documentation Service</p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedSop 
                            ? "Revising internal operational procedures. Note: Version iterations are recorded in the global audit trail."
                            : "Developing new internal operational protocols. Ensure all technical specifications adhere to ARCADE core standards."
                        }
                    </p>
                </div>
                
                <SopForm 
                    sop={selectedSop}
                    categories={categories}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
