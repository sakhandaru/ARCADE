import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import AdminTabs from '@/Components/AdminTabs';
import { Plus, User, Settings, Trash2, ShieldCheck, Mail } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import UserForm from './Partials/UserForm';

export default function Users({ users, roles }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const { delete: destroy, patch } = useForm();

    const openCreate = () => {
        setSelectedUser(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (user) => {
        setSelectedUser(user);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (user) => {
        if (confirm(`Are you sure you want to delete user "${user.name}"?`)) {
            destroy(`/admin/users/${user.id}`);
        }
    };

    const updateRole = (userId, roleId) => {
        patch(`/admin/users/${userId}/role`, {
            role_id: roleId || '',
            preserveScroll: true,
        });
    };

    return (
        <DashboardLayout>
            <Head title="Users - ARCADE" />

            <div className="space-y-10">
                <header className="flex justify-between items-end">
                    <div className="space-y-4">
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Identity Access</h1>
                        <p className="text-white/40 text-xs font-azeret uppercase tracking-widest">
                            Global account management and cryptographic role synchronization.
                        </p>
                        <AdminTabs />
                    </div>
                    <button 
                        onClick={openCreate}
                        className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        Provision User
                    </button>
                </header>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Identities Authorized</h2>
                        <span className="text-xs font-azeret text-white/30">{users.length} units</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left text-sm border-spacing-0 border-collapse">
                            <thead className="text-[10px] font-azeret uppercase tracking-widest text-white/40">
                                <tr className="border-b border-white/5 bg-white/2">
                                    <th className="px-8 py-5 font-bold">Identity</th>
                                    <th className="px-8 py-5 font-bold">Contact Vector</th>
                                    <th className="px-8 py-5 font-bold">Protocol Role</th>
                                    <th className="px-8 py-5 font-bold text-right">Synchronization</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {users.map((user) => (
                                    <tr key={user.id} className="group hover:bg-white/1 transition-colors">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#FF6B00]">
                                                    <User className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <div className="text-white font-creato uppercase tracking-wide group-hover:text-[#FF6B00] transition-colors">{user.name}</div>
                                                    <div className="text-[8px] font-azeret uppercase tracking-widest text-white/20 mt-1 flex items-center gap-1.5">
                                                        <span className={`w-1 h-1 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                                                        {user.status}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-2 text-white/40 font-azeret text-[10px] uppercase tracking-wider">
                                                <Mail className="w-3 h-3 text-white/10" />
                                                {user.email}
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="relative inline-block">
                                                <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#FF6B00]/40 pointer-events-none" />
                                                <select
                                                    className="bg-white/5 border border-white/10 rounded-lg pl-9 pr-8 py-2 text-[10px] uppercase tracking-widest font-azeret text-white focus:border-[#FF6B00] outline-none transition-all appearance-none cursor-pointer"
                                                    value={user.role?.id ?? ''}
                                                    onChange={(e) => updateRole(user.id, e.target.value)}
                                                >
                                                    <option value="" className="bg-neutral-900">Unassigned</option>
                                                    {roles.map((role) => (
                                                        <option key={role.id} value={role.id} className="bg-neutral-900">
                                                            {role.name}
                                                        </option>
                                                    ))}
                                                </select>
                                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/20 text-[10px]">▼</div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button 
                                                    onClick={() => openEdit(user)}
                                                    className="p-2 rounded-lg bg-white/5 text-white/20 hover:bg-white/10 hover:text-white transition-all border border-white/5"
                                                    title="Refine Identity"
                                                >
                                                    <Settings className="w-4 h-4" />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(user)}
                                                    className="p-2 rounded-lg bg-white/5 text-white/20 hover:bg-red-500/10 hover:text-red-500 transition-all border border-white/5"
                                                    title="Purge Identity"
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
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedUser ? "Refine Identity" : "Provision Identity"}
                maxWidth="md"
            >
                <div className="space-y-2 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">
                        Protocol Authorized Synchronization
                    </p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedUser 
                            ? "Modify the primary cryptographic identity and access parameters for this authorized unit."
                            : "Initialize a new identity unit and establish initial security credentials."
                        }
                    </p>
                </div>
                
                <UserForm 
                    user={selectedUser}
                    roles={roles}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
