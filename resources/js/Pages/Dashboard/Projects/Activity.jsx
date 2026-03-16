import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import ProjectTabs from '@/Components/ProjectTabs';

export default function Activity({ project, activities }) {
    return (
        <DashboardLayout>
            <Head title={`Activity - ${project.name}`} />

            <div className="space-y-10">
                <div className="flex flex-col gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">{project.name}</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                            {project.client?.company_name || 'Internal'} • Activity
                        </p>
                    </div>
                    <ProjectTabs projectId={project.id} />
                </div>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Recent Activity</h2>
                        <span className="text-xs font-azeret text-white/30">{activities.length} entries</span>
                    </div>
                    <div className="divide-y divide-white/5">
                        {activities.map((activity) => (
                            <div key={activity.id} className="px-8 py-5">
                                <div className="text-white/70 text-xs font-azeret uppercase tracking-widest">
                                    {activity.user?.name || 'System'} • {activity.type}
                                </div>
                                <div className="text-white mt-2">{activity.description}</div>
                                {activity.task && (
                                    <div className="text-white/40 text-xs mt-2">
                                        Task: {activity.task.title}
                                    </div>
                                )}
                            </div>
                        ))}
                        {activities.length === 0 && (
                            <div className="px-8 py-10 text-white/30 font-azeret text-xs uppercase tracking-widest">
                                No activity logged yet.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
