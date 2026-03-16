import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import ProjectTabs from '@/Components/ProjectTabs';
import { Plus, Trash2 } from 'lucide-react';

export default function Team({ project, members, users }) {
    const { data, setData, post, processing, reset, errors, delete: destroy } = useForm({
        user_id: '',
        role: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(`/admin/projects/${project.id}/members`, {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const removeMember = (memberId) => {
        if (!confirm('Remove this member from the project?')) return;
        destroy(`/admin/projects/${project.id}/members/${memberId}`, { preserveScroll: true });
    };

    const roleOptions = [
        'Project Manager',
        'Tech Lead',
        'Developer',
        'Designer',
        'QA',
        'DevOps',
        'Research',
        'Hunter',
    ];

    return (
        <DashboardLayout>
            <Head title={`Team - ${project.name}`} />

            <div className="space-y-10">
                <div className="flex flex-col gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">{project.name}</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                            {project.client?.company_name || 'Internal'} • Team
                        </p>
                    </div>
                    <ProjectTabs projectId={project.id} />
                </div>

                <form onSubmit={submit} className="rounded-2xl border border-white/5 bg-white/1 p-6 flex flex-col lg:flex-row gap-4 items-end">
                    <div className="flex-1 space-y-2">
                        <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40">Team Member</label>
                        <select
                            value={data.user_id}
                            onChange={(e) => setData('user_id', e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all text-white"
                        >
                            <option value="" className="bg-black">Select user</option>
                            {users.map((user) => (
                                <option key={user.id} value={user.id} className="bg-black">
                                    {user.name} • {user.email}
                                </option>
                            ))}
                        </select>
                        {errors.user_id && <div className="text-red-400 text-[10px] font-azeret uppercase tracking-widest">{errors.user_id}</div>}
                    </div>
                    <div className="flex-1 space-y-2">
                        <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40">Project Role</label>
                        <select
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all text-white"
                        >
                            <option value="" className="bg-black">Select role</option>
                            {roleOptions.map((role) => (
                                <option key={role} value={role} className="bg-black">{role}</option>
                            ))}
                        </select>
                        {errors.role && <div className="text-red-400 text-[10px] font-azeret uppercase tracking-widest">{errors.role}</div>}
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF6B00] hover:bg-[#FF8533] text-white rounded-xl transition-all font-azeret text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-[#FF6B00]/20 disabled:opacity-60"
                    >
                        <Plus className="w-4 h-4" />
                        Assign Member
                    </button>
                </form>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Project Members</h2>
                        <span className="text-xs font-azeret text-white/30">{members.length} total</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-left text-sm">
                            <thead className="text-[10px] font-azeret uppercase tracking-widest text-white/40">
                                <tr>
                                    <th className="px-8 py-4">Name</th>
                                    <th className="px-8 py-4">Role</th>
                                    <th className="px-8 py-4">Email</th>
                                    <th className="px-8 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {members.map((member) => (
                                    <tr key={member.id} className="text-white/80">
                                        <td className="px-8 py-4 font-creato uppercase tracking-wide text-white">{member.name}</td>
                                        <td className="px-8 py-4 text-white/50">{member.role?.name || member.pivot?.role || 'member'}</td>
                                        <td className="px-8 py-4 text-white/50">{member.email}</td>
                                        <td className="px-8 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() => removeMember(member.id)}
                                                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 text-white/40 hover:bg-red-500/10 hover:text-red-500 transition-all border border-white/5"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {members.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-8 py-8 text-white/30 font-azeret text-xs uppercase tracking-widest">
                                            No members assigned yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
