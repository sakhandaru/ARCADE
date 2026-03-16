import React, { useMemo, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Search, Filter, UserPlus, Pencil, Trash2 } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import HunterForm from './Partials/HunterForm';

export default function Index({ hunters }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'candidate': return 'text-white/60 bg-white/5';
            case 'approved': return 'text-[#25D366] bg-[#25D366]/10';
            case 'active': return 'text-[#FF6B00] bg-[#FF6B00]/10';
            case 'blacklisted': return 'text-red-400 bg-red-400/10';
            default: return 'text-white/40 bg-white/5';
        }
    };

    const tabs = [
        { id: 'all', label: 'All' },
        { id: 'candidate', label: 'Candidates' },
        { id: 'approved', label: 'Approved' },
        { id: 'active', label: 'Active' },
        { id: 'blacklisted', label: 'Blacklisted' },
    ];

    const [activeTab, setActiveTab] = useState('all');
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedHunter, setSelectedHunter] = useState(null);

    const filteredHunters = useMemo(() => {
        if (activeTab === 'all') return hunters;
        return hunters.filter((hunter) => hunter.status === activeTab);
    }, [hunters, activeTab]);

    const { delete: destroy } = useForm();

    const openCreate = () => {
        setSelectedHunter(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (hunter) => {
        setSelectedHunter(hunter);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (hunter) => {
        if (confirm(`Deprovision hunter "${hunter.name}"? This action is irreversible.`)) {
            destroy(`/admin/hunters/${hunter.id}`, { preserveScroll: true });
        }
    };

    return (
        <DashboardLayout>
            <Head title="Hunters - ARCADE" />
            
            <div className="space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight">Hunters Recruitment</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Specialist synchronization & talent pool.</p>
                    </div>
                    <button
                        onClick={openCreate}
                        className="flex items-center gap-2 px-6 py-3 bg-[#FF6B00] hover:bg-[#FF8533] text-white rounded-xl transition-all font-azeret text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-[#FF6B00]/20"
                    >
                        <UserPlus className="w-4 h-4" />
                        <span>Provision Hunter</span>
                    </button>
                </header>

                <div className="flex flex-wrap gap-3">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 rounded-xl text-[10px] font-azeret uppercase tracking-widest transition ${
                                activeTab === tab.id
                                    ? 'bg-[#FF6B00] text-white'
                                    : 'bg-white/5 text-white/50 hover:text-white'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#FF6B00] transition-colors" />
                        <input 
                            type="text" 
                            placeholder="SEARCH PROTOCOL POOL..." 
                            className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-12 pr-4 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all placeholder:text-white/10 text-white"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-6 py-3 bg-white/2 border border-white/5 rounded-xl text-white/60 hover:text-white hover:border-white/10 transition-all font-azeret text-[10px] uppercase tracking-widest">
                        <Filter className="w-4 h-4" />
                        <span>Advanced Filters</span>
                    </button>
                </div>

                {/* Data Table */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/1">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/2 font-medium">
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Contact Identity</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Affiliation</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Pool Status</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Protocol Source</th>
                                <th className="p-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredHunters.map((hunter) => (
                                <tr key={hunter.id} className="hover:bg-white/2 transition-colors group">
                                    <td className="p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-xl bg-linear-to-br from-[#FF6B00]/20 to-transparent flex items-center justify-center border border-white/5">
                                                <span className="text-[10px] font-bold text-[#FF6B00]">{hunter.name.charAt(0)}</span>
                                            </div>
                                            <div>
                                                <span className="text-sm font-medium text-white/90">{hunter.name}</span>
                                                <div className="text-[10px] font-azeret text-white/40 uppercase tracking-widest mt-1">{hunter.email || '—'}</div>
                                            </div>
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
                                    <td className="p-6 text-xs text-white/40 font-azeret uppercase tracking-widest">
                                        {hunter.source}
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => openEdit(hunter)}
                                                className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/20 hover:text-white"
                                            >
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(hunter)}
                                                className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/20 hover:text-red-400"
                                            >
                                                <Trash2 className="w-4 h-4" />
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
                title={selectedHunter ? "Refine Hunter Profile" : "Register New Hunter"}
                maxWidth="2xl"
            >
                <div className="space-y-1 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">Identity Provisioning Layer</p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedHunter 
                            ? "Synchronizing talent pool metadata and operational status for global hunter pool."
                            : "Initializing new specialist identity into the ARCADE recruitment protocol."
                        }
                    </p>
                </div>
                
                <HunterForm 
                    hunter={selectedHunter}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
