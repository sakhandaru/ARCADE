import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';

export default function ProjectForm({ clients, project = null, onSuccess }) {
    const isEdit = !!project;
    
    const { data, setData, post, patch, processing, errors, reset } = useForm({
        client_id: project?.client_id ?? '',
        name: project?.name ?? '',
        description: project?.description ?? '',
        status: project?.status ?? 'draft',
        start_date: project?.start_date ?? '',
        deadline: project?.deadline ?? '',
    });

    // Reset form when project changes (for editing different projects)
    useEffect(() => {
        if (project) {
            setData({
                client_id: project.client_id ?? '',
                name: project.name ?? '',
                description: project.description ?? '',
                status: project.status ?? 'draft',
                start_date: project.start_date ?? '',
                deadline: project.deadline ?? '',
            });
        } else {
            reset();
        }
    }, [project]);

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            patch(`/admin/projects/${project.id}`, {
                onSuccess: () => {
                    onSuccess();
                },
            });
        } else {
            post('/admin/projects', {
                onSuccess: () => {
                    reset();
                    onSuccess();
                },
            });
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 p-6 rounded-2xl bg-white/2 border border-white/5">
                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Attached Client</label>
                    <select 
                        value={data.client_id}
                        onChange={e => setData('client_id', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                    >
                        <option value="" className="bg-neutral-900">Select Origin Entity...</option>
                        {clients.map(client => (
                            <option key={client.id} value={client.id} className="bg-neutral-900">{client.company_name}</option>
                        ))}
                    </select>
                    {errors.client_id && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.client_id}</div>}
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Project Name</label>
                    <input 
                        type="text"
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        placeholder="e.g. Neural Nexus Expansion"
                    />
                    {errors.name && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.name}</div>}
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Operational Status</label>
                    <select 
                        value={data.status}
                        onChange={e => setData('status', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                    >
                        <option value="draft" className="bg-neutral-900">Draft</option>
                        <option value="active" className="bg-neutral-900">Active</option>
                        <option value="on_hold" className="bg-neutral-900">On Hold</option>
                        <option value="maintenance" className="bg-neutral-900">Maintenance</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Deployment Start</label>
                        <input 
                            type="date"
                            value={data.start_date}
                            onChange={e => setData('start_date', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none color-scheme-dark"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Hard Deadline</label>
                        <input 
                            type="date"
                            value={data.deadline}
                            onChange={e => setData('deadline', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none color-scheme-dark"
                        />
                        {errors.deadline && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.deadline}</div>}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Strategic Overview</label>
                    <textarea 
                        value={data.description}
                        onChange={e => setData('description', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none min-h-[120px]"
                        placeholder="Define the scope and strategic objectives..."
                    />
                </div>
            </div>

            <div className="flex justify-end">
                <button 
                    type="submit"
                    disabled={processing}
                    className="w-full bg-[#FF6B00] text-white px-8 py-4 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#FF8533] transition-all shadow-xl shadow-[#FF6B00]/20 disabled:opacity-50"
                >
                    <Save className="w-4 h-4" />
                    {processing ? (isEdit ? 'Syncing...' : 'Initialising...') : (isEdit ? 'Update Pipeline' : 'Initialize Pipeline')}
                </button>
            </div>
        </form>
    );
}
