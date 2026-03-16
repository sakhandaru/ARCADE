import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import ProjectTabs from '@/Components/ProjectTabs';

export default function Overview({ project, stats }) {
    return (
        <DashboardLayout>
            <Head title={`Overview - ${project.name}`} />

            <div className="space-y-10">
                <div className="flex flex-col gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">{project.name}</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                            {project.client?.company_name || 'Internal'} • {project.status}
                        </p>
                    </div>
                    <ProjectTabs projectId={project.id} />
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Tasks', value: stats.tasks },
                        { label: 'Milestones', value: stats.milestones },
                        { label: 'Repositories', value: stats.repositories },
                        { label: 'Members', value: stats.members },
                    ].map((item) => (
                        <div key={item.label} className="p-6 rounded-2xl bg-white/2 border border-white/5">
                            <div className="text-[10px] font-azeret uppercase tracking-widest text-white/40">{item.label}</div>
                            <div className="mt-3 text-2xl font-creato text-white">{item.value}</div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 p-8 rounded-2xl bg-white/2 border border-white/5">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50 mb-4">Project Overview</h2>
                        <p className="text-white/60 font-azeret text-sm leading-relaxed">
                            {project.description || 'No overview description provided yet.'}
                        </p>
                    </div>
                    <div className="p-8 rounded-2xl bg-white/2 border border-white/5 space-y-4">
                        <div>
                            <div className="text-[10px] font-azeret uppercase tracking-widest text-white/40">Deadline</div>
                            <div className="text-white/70 text-sm mt-2">{project.deadline || 'TBD'}</div>
                        </div>
                        <div>
                            <div className="text-[10px] font-azeret uppercase tracking-widest text-white/40">Start Date</div>
                            <div className="text-white/70 text-sm mt-2">{project.start_date || 'TBD'}</div>
                        </div>
                        <div>
                            <div className="text-[10px] font-azeret uppercase tracking-widest text-white/40">Owner</div>
                            <div className="text-white/70 text-sm mt-2">{project.creator?.name || 'Unknown'}</div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
