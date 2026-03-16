import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import ProjectTabs from '@/Components/ProjectTabs';
import { Plus, Flag, Settings, Trash2, Calendar } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import MilestoneForm from './Partials/MilestoneForm';

export default function Milestones({ project, milestones }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedMilestone, setSelectedMilestone] = useState(null);

    const { delete: destroy } = useForm();

    const openCreate = () => {
        setSelectedMilestone(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (milestone) => {
        setSelectedMilestone(milestone);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (milestone) => {
        if (confirm(`Are you sure you want to delete "${milestone.title}"?`)) {
            destroy(`/admin/projects/${project.id}/milestones/${milestone.id}`);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            case 'active': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
            default: return 'text-white/40 bg-white/5 border-white/10';
        }
    };

    return (
        <DashboardLayout>
            <Head title={`Milestones - ${project.name}`} />

            <div className="space-y-10">
                <div className="flex flex-col gap-6">
                    <header className="flex justify-between items-end">
                        <div>
                            <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">{project.name}</h1>
                            <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                                {project.client?.company_name || 'Internal'} • Strategic Phases
                            </p>
                        </div>
                        <button 
                            onClick={openCreate}
                            className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                        >
                            <Plus className="w-4 h-4" />
                            New Phase
                        </button>
                    </header>
                    <ProjectTabs projectId={project.id} />
                </div>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Project Roadmap</h2>
                        <span className="text-xs font-azeret text-white/30">{milestones.length} milestones</span>
                    </div>
                    <div className="divide-y divide-white/5">
                        {milestones.map((milestone) => (
                            <div key={milestone.id} className="group px-8 py-6 flex items-center justify-between hover:bg-white/1 transition-colors">
                                <div className="flex items-center gap-5 flex-1">
                                    <div className={`p-3 rounded-xl border ${getStatusColor(milestone.status)}`}>
                                        <Flag className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3">
                                            <div className="text-white font-creato uppercase tracking-wide group-hover:text-[#FF6B00] transition-colors">{milestone.title}</div>
                                            <span className={`text-[8px] font-azeret uppercase px-2 py-0.5 rounded-full border ${getStatusColor(milestone.status)}`}>
                                                {milestone.status}
                                            </span>
                                        </div>
                                        <div className="text-white/30 text-xs mt-2 font-azeret leading-relaxed max-w-2xl line-clamp-1">
                                            {milestone.description || 'No strategic overview provided for this phase.'}
                                        </div>
                                    </div>
                                    <div className="hidden md:flex items-center gap-6 px-8 border-x border-white/5">
                                        <div className="text-center min-w-[80px]">
                                            <div className="text-[10px] font-azeret uppercase tracking-widest text-white/20 mb-1">Timeline</div>
                                            <div className="text-white/60 text-[10px] font-azeret flex items-center gap-1.5 justify-center">
                                                <Calendar className="w-3 h-3 text-[#FF6B00]" />
                                                {milestone.deadline ? new Date(milestone.deadline).toLocaleDateString() : 'N/A'}
                                            </div>
                                        </div>
                                        <div className="text-center min-w-[80px]">
                                            <div className="text-[10px] font-azeret uppercase tracking-widest text-white/20 mb-1">Resources</div>
                                            <div className="text-white text-xs font-creato">{milestone.tasks_count || 0} tasks</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 ml-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        onClick={() => openEdit(milestone)}
                                        className="p-2 rounded-lg bg-white/5 text-white/20 hover:bg-white/10 hover:text-white transition-all"
                                        title="Modify Phase"
                                    >
                                        <Settings className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(milestone)}
                                        className="p-2 rounded-lg bg-white/5 text-white/20 hover:bg-red-500/10 hover:text-red-500 transition-all"
                                        title="Purge Phase"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {milestones.length === 0 && (
                            <div className="px-8 py-20 text-center flex flex-col items-center justify-center">
                                <Flag className="w-12 h-12 text-white/10 mb-4" />
                                <p className="text-white/20 font-azeret text-[10px] uppercase tracking-[0.2em]">Zero Strategic Phases Defined</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedMilestone ? "Refine Phase" : "Establish Milestone"}
                maxWidth="md"
            >
                <div className="space-y-2 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">
                        Strategic Alignment
                    </p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedMilestone 
                            ? "Modify the parameters and deliverables for this project phase."
                            : "Define a new strategic checkpoint to track project progression."
                        }
                    </p>
                </div>
                
                <MilestoneForm 
                    project={project}
                    milestone={selectedMilestone}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
