import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Save, AlertCircle, Clock, Tag, User } from 'lucide-react';

export default function TaskForm({ project, task = null, milestones = [], onSuccess }) {
    const { data, setData, post, patch, processing, errors, reset } = useForm({
        title: task?.title || '',
        description: task?.description || '',
        milestone_id: task?.milestone_id || '',
        priority: task?.priority || 'medium',
        status: task?.status || 'backlog',
        deadline: task?.deadline || '',
    });

    useEffect(() => {
        if (task) {
            setData({
                title: task.title,
                description: task.description,
                milestone_id: task.milestone_id,
                priority: task.priority,
                status: task.status,
                deadline: task.deadline,
            });
        }
    }, [task]);

    const submit = (e) => {
        e.preventDefault();
        const url = task 
            ? `/admin/tasks/${task.id}` 
            : `/admin/projects/${project.id}/tasks`;
        
        const options = {
            onSuccess: () => {
                reset();
                onSuccess?.();
            },
        };

        if (task) {
            patch(url, options);
        } else {
            post(url, options);
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="space-y-4">
                {/* Title */}
                <div className="space-y-2">
                    <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40 ml-1">Task Designation</label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        placeholder="ENTER OBJECTIVE NAME"
                        className={`w-full bg-black/60 border ${errors.title ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all placeholder:text-white/10 text-white`}
                        required
                    />
                    {errors.title && <p className="text-[10px] text-red-500 font-azeret uppercase tracking-tighter mt-1">{errors.title}</p>}
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40 ml-1">Technical Specifications</label>
                    <textarea
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        placeholder="DETAILED OPERATIONAL INSTRUCTIONS..."
                        className={`w-full bg-black/60 border ${errors.description ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all min-h-[120px] placeholder:text-white/10 text-white`}
                    />
                    {errors.description && <p className="text-[10px] text-red-500 font-azeret uppercase tracking-tighter mt-1">{errors.description}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {/* Priority */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40 ml-1">Criticality level</label>
                        <select
                            value={data.priority}
                            onChange={(e) => setData('priority', e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all text-white"
                        >
                            <option value="low" className="bg-neutral-900">LOW</option>
                            <option value="medium" className="bg-neutral-900">MEDIUM</option>
                            <option value="high" className="bg-neutral-900">HIGH</option>
                            <option value="urgent" className="bg-neutral-900">URGENT</option>
                        </select>
                    </div>

                    {/* Milestone */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40 ml-1">Strategic Milestone</label>
                        <select
                            value={data.milestone_id}
                            onChange={(e) => setData('milestone_id', e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all text-white"
                        >
                            <option value="" className="bg-neutral-900">NO MILESTONE</option>
                            {milestones.map(m => (
                                <option key={m.id} value={m.id} className="bg-neutral-900">{m.title.toUpperCase()}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {/* Status */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40 ml-1">Execution Status</label>
                        <select
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all text-white"
                        >
                            <option value="backlog" className="bg-neutral-900">BACKLOG</option>
                            <option value="ready" className="bg-neutral-900">READY</option>
                            <option value="in_progress" className="bg-neutral-900">IN PROGRESS</option>
                            <option value="review" className="bg-neutral-900">REVIEW</option>
                            <option value="testing" className="bg-neutral-900">TESTING</option>
                            <option value="done" className="bg-neutral-900">DONE</option>
                            <option value="blocked" className="bg-neutral-900">BLOCKED</option>
                        </select>
                    </div>

                    {/* Deadline */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40 ml-1">Target Completion</label>
                        <input
                            type="date"
                            value={data.deadline}
                            onChange={(e) => setData('deadline', e.target.value)}
                            className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all text-white/70"
                        />
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex gap-3">
                <button
                    type="submit"
                    disabled={processing}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-[#FF6B00] hover:bg-[#FF8533] disabled:opacity-50 text-white rounded-xl transition-all font-azeret text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-[#FF6B00]/20"
                >
                    <Save className="w-4 h-4" />
                    <span>{task ? 'Update Objective' : 'Deploy Objective'}</span>
                </button>
            </div>
        </form>
    );
}
