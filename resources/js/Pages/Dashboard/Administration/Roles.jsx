import React, { useMemo, useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import AdminTabs from '@/Components/AdminTabs';
import { Plus, Shield, Settings, Trash2, Check, Save } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import RoleForm from './Partials/RoleForm';

export default function Roles({ roles, permissions }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState(null);

    const initialRolePermissions = useMemo(() => {
        const mapping = {};
        roles.forEach((role) => {
            mapping[role.id] = role.permissions?.map((p) => p.id) ?? [];
        });
        return mapping;
    }, [roles]);

    const [rolePermissions, setRolePermissions] = useState(initialRolePermissions);
    const { delete: destroy } = useForm();

    const openCreate = () => {
        setSelectedRole(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (role) => {
        setSelectedRole(role);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (role) => {
        if (confirm(`Purge role "${role.name}" and all associated permissions?`)) {
            destroy(`/admin/roles/${role.id}`);
        }
    };

    const togglePermission = (roleId, permissionId) => {
        setRolePermissions((prev) => {
            const current = new Set(prev[roleId] ?? []);
            if (current.has(permissionId)) {
                current.delete(permissionId);
            } else {
                current.add(permissionId);
            }
            return { ...prev, [roleId]: Array.from(current) };
        });
    };

    const savePermissions = (roleId) => {
        router.put(`/admin/roles/${roleId}/permissions`, {
            permissions: rolePermissions[roleId] ?? [],
        }, {
            preserveScroll: true,
        });
    };

    return (
        <DashboardLayout>
            <Head title="Roles - ARCADE" />

            <div className="space-y-10">
                <header className="flex justify-between items-end">
                    <div className="space-y-4">
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Protocol Segregation</h1>
                        <p className="text-white/40 text-xs font-azeret uppercase tracking-widest">
                            Define capability sets and authorization clusters.
                        </p>
                        <AdminTabs />
                    </div>
                    <button 
                        onClick={openCreate}
                        className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        Define Role
                    </button>
                </header>

                <div className="grid grid-cols-1 gap-8">
                    {roles.map((role) => (
                        <div key={role.id} className="bg-neutral-900/60 border border-white/5 rounded-3xl overflow-hidden group">
                            <div className="px-8 py-6 border-b border-white/5 bg-white/2 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 flex items-center justify-center text-[#FF6B00]">
                                        <Shield className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-creato uppercase tracking-wider text-white group-hover:text-[#FF6B00] transition-colors">{role.name}</h2>
                                        <p className="text-[10px] font-azeret uppercase tracking-widest text-white/30 mt-0.5">
                                            {rolePermissions[role.id]?.length ?? 0} active capabilities
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => openEdit(role)}
                                        className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-white/10 hover:text-white transition-all border border-white/5"
                                    >
                                        <Settings className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(role)}
                                        className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-red-500/10 hover:text-red-500 transition-all border border-white/5"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                    <div className="w-px h-8 bg-white/5 mx-2"></div>
                                    <button
                                        onClick={() => savePermissions(role.id)}
                                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white text-black font-azeret text-[10px] uppercase tracking-widest font-bold hover:bg-[#FF6B00] hover:text-white transition-all shadow-xl shadow-black/20"
                                    >
                                        <Save className="w-3.5 h-3.5" />
                                        Commit
                                    </button>
                                </div>
                            </div>
                            <div className="p-8">
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {permissions.map((permission) => {
                                        const isChecked = (rolePermissions[role.id] ?? []).includes(permission.id);
                                        return (
                                            <button
                                                key={permission.id}
                                                onClick={() => togglePermission(role.id, permission.id)}
                                                className={`flex items-center gap-3 border rounded-2xl px-5 py-4 text-[10px] font-azeret uppercase tracking-widest transition-all duration-300 ${
                                                    isChecked 
                                                        ? 'bg-[#FF6B00]/10 border-[#FF6B00]/40 text-[#FF6B00] shadow-inner shadow-[#FF6B00]/5' 
                                                        : 'bg-black/20 border-white/5 text-white/40 hover:border-white/20 hover:text-white/60'
                                                }`}
                                            >
                                                <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                                                    isChecked ? 'bg-[#FF6B00] border-[#FF6B00]' : 'bg-transparent border-white/10'
                                                }`}>
                                                    {isChecked && <Check className="w-3 h-3 text-white" />}
                                                </div>
                                                {permission.name}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedRole ? "Refine Protocol" : "Define Protocol Set"}
                maxWidth="sm"
            >
                <div className="space-y-2 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">
                        Core Identity Synchronization
                    </p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedRole 
                            ? "Modify the designation of this capability cluster. Warning: Change propagates to all authorized users."
                            : "Initialize a new authorization cluster to aggregate atomic permissions."
                        }
                    </p>
                </div>
                
                <RoleForm 
                    role={selectedRole}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
