import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import ProjectTabs from '@/Components/ProjectTabs';

export default function Documents({ project, documents = [] }) {
    return (
        <DashboardLayout>
            <Head title={`Documents - ${project.name}`} />

            <div className="space-y-10">
                <div className="flex flex-col gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">{project.name}</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                            {project.client?.company_name || 'Internal'} • Documents
                        </p>
                    </div>
                    <ProjectTabs projectId={project.id} />
                </div>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Project Documents</h2>
                        <span className="text-xs font-azeret text-white/30">{documents.length} total</span>
                    </div>
                    <div className="divide-y divide-white/5">
                        {documents.map((doc) => (
                            <div key={doc.id} className="px-8 py-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
                                <div className="lg:col-span-2">
                                    <div className="text-white font-creato uppercase tracking-wide">{doc.title}</div>
                                    <div className="text-white/40 text-xs mt-2">{doc.category}</div>
                                </div>
                                <div className="text-white/60 text-xs">{doc.notes || '—'}</div>
                            </div>
                        ))}
                        {documents.length === 0 && (
                            <div className="px-8 py-10 text-white/30 font-azeret text-xs uppercase tracking-widest">
                                No documents for this project yet.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
