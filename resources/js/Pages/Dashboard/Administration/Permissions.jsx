import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import AdminTabs from '@/Components/AdminTabs';
import { Plus, Key, Settings, Trash2, Search } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import PermissionForm from './Partials/PermissionForm';

export default function Permissions({ permissions }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedPermission, setSelectedPermission] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const { delete: destroy } = useForm();

    const openCreate = () => {
        setSelectedPermission(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (permission) => {
        setSelectedPermission(permission);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (permission) => {
        if (confirm(`Deprovision atomic permission "${permission.name}"? This will be revoked from all roles.`)) {
            destroy(`/admin/permissions/${permission.id}`);
        }
    };

    const filteredPermissions = permissions.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <DashboardLayout>
            <Head title="Permissions - ARCADE" />

            <div className="space-y-10">
                <header className="flex justify-between items-end">
                    <div className="space-y-4">
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Atomic Access</h1>
                        <p className="text-white/40 text-xs font-azeret uppercase tracking-widest">
                            Granular cryptographic permission keys management.
                        </p>
                        <AdminTabs />
                    </div>
                    <button 
                        onClick={openCreate}
                        className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        Provision Key
                    </button>
                </header>

                <div className="flex items-center gap-4 bg-neutral-900/60 border border-white/5 rounded-2xl px-6 py-4">
                    <Search className="w-4 h-4 text-white/20" />
                    <input 
                        type="text"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        placeholder="SEARCH PROTOCOL KEYS..."
                        className="bg-transparent border-none outline-none flex-1 font-azeret text-[10px] uppercase tracking-widest text-white placeholder:text-white/10"
                    />
                    <span className="text-[9px] font-azeret text-white/10 uppercase tracking-widest">
                        {filteredPermissions.length} / {permissions.length} total
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredPermissions.map((permission) => (
                        <div key={permission.id} className="group bg-neutral-900/60 border border-white/5 rounded-2xl p-5 hover:border-[#FF6B00]/30 transition-all duration-300">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#FF6B00]/60 group-hover:text-[#FF6B00] transition-colors">
                                        <Key className="w-3.5 h-3.5" />
                                    </div>
                                    <div className="text-[10px] font-azeret uppercase tracking-widest text-white group-hover:text-[#FF6B00] transition-colors">
                                        {permission.name}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        onClick={() => openEdit(permission)}
                                        className="p-2 text-white/20 hover:text-white transition-colors"
                                    >
                                        <Settings className="w-3.5 h-3.5" />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(permission)}
                                        className="p-2 text-white/20 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedPermission ? "Refine Access Key" : "Provision Access Key"}
                maxWidth="sm"
            >
                <div className="space-y-2 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">
                        Atomic Protocol Synchronization
                    </p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedPermission 
                            ? "Modify the designation of this atomic permission key. Propagates across all associated authorization clusters."
                            : "Initialize a new atomic authorization key. This key can then be aggregated into protocol sets."
                        }
                    </p>
                </div>
                
                <PermissionForm 
                    permission={selectedPermission}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
