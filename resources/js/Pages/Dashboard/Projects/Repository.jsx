import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import ProjectTabs from '@/Components/ProjectTabs';

export default function Repository({ project, repositories }) {
    return (
        <DashboardLayout>
            <Head title={`Repository - ${project.name}`} />

            <div className="space-y-10">
                <div className="flex flex-col gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">{project.name}</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                            {project.client?.company_name || 'Internal'} • Repositories
                        </p>
                    </div>
                    <ProjectTabs projectId={project.id} />
                </div>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Tracked Repositories</h2>
                        <span className="text-xs font-azeret text-white/30">{repositories.length} total</span>
                    </div>
                    <div className="divide-y divide-white/5">
                        {repositories.map((repo) => (
                            <div key={repo.id} className="px-8 py-5 flex items-center justify-between">
                                <div>
                                    <div className="text-white font-azeret text-xs uppercase tracking-widest">{repo.repo_name}</div>
                                    <div className="text-white/40 text-xs mt-2">{repo.repo_url}</div>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-white/5 text-[9px] font-azeret uppercase tracking-widest border border-white/10 text-white/60">
                                    {repo.provider}
                                </span>
                            </div>
                        ))}
                        {repositories.length === 0 && (
                            <div className="px-8 py-10 text-white/30 font-azeret text-xs uppercase tracking-widest">
                                No repositories connected yet.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
