import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Flag, Save } from 'lucide-react';

export default function MilestoneForm({ project, milestone = null, onSuccess }) {
    const isEdit = !!milestone;

    const { data, setData, post, patch, processing, errors, reset } = useForm({
        title: milestone?.title ?? '',
        description: milestone?.description ?? '',
        deadline: milestone?.deadline ?? '',
        status: milestone?.status ?? 'planned',
    });

    useEffect(() => {
        if (milestone) {
            setData({
                title: milestone.title ?? '',
                description: milestone.description ?? '',
                deadline: milestone.deadline ?? '',
                status: milestone.status ?? 'planned',
            });
        } else {
            reset();
        }
    }, [milestone]);

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            patch(`/admin/projects/${project.id}/milestones/${milestone.id}`, {
                onSuccess: () => onSuccess(),
            });
        } else {
            post(`/admin/projects/${project.id}/milestones`, {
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
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Milestone Title</label>
                    <input 
                        type="text"
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        placeholder="e.g. Beta Version Launch"
                    />
                    {errors.title && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.title}</div>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Target Deadline</label>
                        <input 
                            type="date"
                            value={data.deadline}
                            onChange={e => setData('deadline', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        />
                        {errors.deadline && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.deadline}</div>}
                    </div>
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Phase Status</label>
                        <select 
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        >
                            <option value="planned" className="bg-neutral-900">Planned</option>
                            <option value="active" className="bg-neutral-900">Active</option>
                            <option value="completed" className="bg-neutral-900">Completed</option>
                        </select>
                        {errors.status && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.status}</div>}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Phase Description</label>
                    <textarea 
                        value={data.description}
                        onChange={e => setData('description', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none min-h-[120px]"
                        placeholder="Define the scope and core deliverables for this milestone..."
                    />
                    {errors.description && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.description}</div>}
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button 
                    type="submit"
                    disabled={processing}
                    className="w-full bg-[#FF6B00] text-white px-8 py-4 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#FF8533] transition-all shadow-xl shadow-[#FF6B00]/20 disabled:opacity-50"
                >
                    <Save className="w-4 h-4" />
                    {processing ? (isEdit ? 'Syncing...' : 'Establishing...') : (isEdit ? 'Update Phase' : 'Establish Milestone')}
                </button>
            </div>
        </form>
    );
}
