import React, { useState, useMemo } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Plus, Building2, Mail, Phone, ExternalLink, Settings, Trash2, Search, Filter } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import ClientForm from './Partials/ClientForm';

export default function Index({ clients }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedClient, setSelectedClient] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');

    const { delete: destroy } = useForm();

    const openCreate = () => {
        setSelectedClient(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (client) => {
        setSelectedClient(client);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (client) => {
        if (confirm(`Are you sure you want to delete "${client.company_name}"? This will also remove associated projects.`)) {
            destroy(`/admin/clients/${client.id}`, { preserveScroll: true });
        }
    };

    const filteredClients = useMemo(() => {
        return clients.filter(client => {
            const matchesSearch = client.company_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                client.contact_person?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                client.email?.toLowerCase().includes(searchQuery.toLowerCase());
            
            const matchesFilter = activeFilter === 'all' || client.status === activeFilter;
            
            return matchesSearch && matchesFilter;
        });
    }, [clients, searchQuery, activeFilter]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'text-[#25D366] bg-[#25D366]/10';
            case 'prospect': return 'text-amber-400 bg-amber-400/10';
            case 'inactive': return 'text-white/20 bg-white/5';
            default: return 'text-white/40 bg-white/5';
        }
    };

    return (
        <DashboardLayout>
            <Head title="Clients - ARCADE" />

            <div className="space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Client Database</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Manage your corporate relationships and project origins.</p>
                    </div>
                    <button 
                        onClick={openCreate}
                        className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        Add Client
                    </button>
                </header>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#FF6B00] transition-colors" />
                        <input 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="SEARCH ENTITIES..." 
                            className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-12 pr-4 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all font-light placeholder:text-white/10 text-white"
                        />
                    </div>
                    <div className="flex gap-2">
                        {['all', 'active', 'prospect', 'inactive'].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-4 py-2 rounded-xl text-[10px] font-azeret uppercase tracking-widest transition-all ${
                                    activeFilter === filter 
                                    ? 'bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/20' 
                                    : 'bg-white/2 border border-white/5 text-white/40 hover:text-white'
                                }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Data Table */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/1">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/2">
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Company Entity</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Primary Contact</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Communication</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Status</th>
                                <th className="p-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredClients.length > 0 ? (
                                filteredClients.map((client) => (
                                    <tr key={client.id} className="hover:bg-white/2 transition-colors group">
                                        <td className="p-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-[#FF6B00]">
                                                    <Building2 className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <span className="text-sm font-bold font-creato tracking-tight text-white/90">{client.company_name}</span>
                                                    <div className="text-[10px] font-azeret text-white/40 uppercase tracking-widest mt-1">ID: {client.id.substring(0, 8)}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <span className="text-xs text-white/60 font-azeret uppercase tracking-widest">{client.contact_person || '—'}</span>
                                        </td>
                                        <td className="p-6 space-y-1">
                                            <div className="flex items-center gap-2 text-[10px] font-azeret text-white/40">
                                                <Mail className="w-3 h-3" /> {client.email || '—'}
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-azeret text-white/40">
                                                <Phone className="w-3 h-3" /> {client.phone || '—'}
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <span className={`px-3 py-1 rounded-full text-[9px] font-bold font-azeret uppercase tracking-widest ${getStatusColor(client.status)}`}>
                                                {client.status}
                                            </span>
                                        </td>
                                        <td className="p-6 text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button 
                                                    onClick={() => openEdit(client)}
                                                    className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-white/10 hover:text-white transition-all border border-white/5"
                                                >
                                                    <Settings className="w-3.5 h-3.5" />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(client)}
                                                    className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-red-500/10 hover:text-red-500 transition-all border border-white/5"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                                <div className="w-px h-8 bg-white/5 mx-1"></div>
                                                <Link 
                                                    href={`/admin/clients/${client.id}`}
                                                    className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-[#FF6B00]/10 hover:text-[#FF6B00] transition-all border border-white/5"
                                                >
                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-20 text-center">
                                        <Building2 className="w-12 h-12 text-white/5 mx-auto mb-4" />
                                        <p className="font-azeret text-xs text-white/20 uppercase tracking-[0.2em]">Zero Entities Synchronized</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedClient ? "Refine Client" : "Onboard Client"}
                maxWidth="md"
            >
                <div className="space-y-2 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">
                        {selectedClient ? "Entity Modification" : "Client Identification"}
                    </p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedClient 
                            ? "Adjust the corporate profile and relationship parameters for this entity."
                            : "Establish a new corporate entity and define relationship parameters."
                        }
                    </p>
                </div>
                
                <ClientForm 
                    client={selectedClient}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
