import React from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Plus, Briefcase, Calendar, Users, ExternalLink } from 'lucide-react';

export default function Index({ projects }) {
    return (
        <DashboardLayout>
            <Head title="Projects - ARCADE" />

            <div className="space-y-8">
                <header className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Operation Center</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Active development pipelines and project health monitoring.</p>
                    </div>
                    <Link 
                        href="/admin/projects/create"
                        className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        New Project
                    </Link>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {projects.length > 0 ? (
                        projects.map((project) => (
                            <div key={project.id} className="group p-8 rounded-3xl bg-white/2 border border-white/5 hover:border-white/10 transition-all duration-500">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-azeret text-white/40 uppercase tracking-widest border border-white/5">
                                                {project.client?.company_name || 'Individual'}
                                            </span>
                                            <span className={`px-2 py-0.5 rounded text-[9px] font-azeret uppercase tracking-widest border border-white/5 
                                                ${project.status === 'active' ? 'bg-[#25D366]/10 text-[#25D366]' : 'bg-white/5 text-white/40'}`}>
                                                {project.status}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-bold font-creato tracking-tight group-hover:text-[#FF6B00] transition-colors">{project.name}</h3>
                                    </div>
                                    <div className="p-3 rounded-2xl bg-white/5 text-white/20 group-hover:bg-[#FF6B00]/10 group-hover:text-[#FF6B00] transition-all">
                                        <Briefcase className="w-5 h-5" />
                                    </div>
                                </div>
                                
                                <p className="text-white/40 text-xs font-azeret leading-relaxed mb-8 line-clamp-2">
                                    {project.description || 'No project technical overview provided for this operational unit.'}
                                </p>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="p-4 rounded-2xl bg-white/1 border border-white/5">
                                        <div className="flex items-center gap-2 text-white/20 mb-1">
                                            <Calendar className="w-3 h-3" />
                                            <span className="text-[9px] font-azeret uppercase tracking-widest">Deadline</span>
                                        </div>
                                        <div className="text-xs font-azeret text-white/60">{project.deadline || 'TBD'}</div>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/1 border border-white/5">
                                        <div className="flex items-center gap-2 text-white/20 mb-1">
                                            <Users className="w-3 h-3" />
                                            <span className="text-[9px] font-azeret uppercase tracking-widest">Team Size</span>
                                        </div>
                                        <div className="text-xs font-azeret text-[#FF6B00]">{project.progress}% Complete</div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                                    <div className="flex -space-x-3">
                                        {[1,2].map(i => (
                                            <div key={i} className="w-8 h-8 rounded-full bg-neutral-800 border-2 border-[#050505] flex items-center justify-center text-[8px] font-azeret text-white/20">
                                                ?
                                            </div>
                                        ))}
                                    </div>
                                    <Link href={`/admin/projects/${project.id}/kanban`} className="font-azeret text-[10px] uppercase tracking-widest text-[#FF6B00] hover:text-[#FF8533] flex items-center gap-2 transition-colors group/link">
                                        Open Workspace <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 rounded-3xl bg-white/1 border border-dashed border-white/10 flex flex-col items-center justify-center">
                            <Briefcase className="w-12 h-12 text-white/10 mb-4" />
                            <p className="font-azeret text-xs text-white/20 uppercase tracking-[0.2em]">Zero Operational Pipelines</p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
