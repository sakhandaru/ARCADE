import React, { useState, useMemo } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Plus, Briefcase, Calendar, Users, ExternalLink, Settings, Trash2, Search, Filter, CheckCircle2 } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import ProjectForm from './Partials/ProjectForm';

export default function Index({ projects, clients }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('all');

    const { delete: destroy } = useForm();

    const openCreate = () => {
        setSelectedProject(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (project) => {
        setSelectedProject(project);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (project) => {
        if (confirm(`Are you sure you want to delete "${project.name}"? This action is irreversible.`)) {
            destroy(`/admin/projects/${project.id}`, { preserveScroll: true });
        }
    };

    const filteredProjects = useMemo(() => {
        return projects.filter(project => {
            const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                project.client?.company_name?.toLowerCase().includes(searchQuery.toLowerCase());
            
            const matchesFilter = activeFilter === 'all' || project.status === activeFilter;
            
            return matchesSearch && matchesFilter;
        });
    }, [projects, searchQuery, activeFilter]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'active': return 'text-[#25D366] bg-[#25D366]/10';
            case 'completed': return 'text-blue-400 bg-blue-400/10';
            case 'on_hold': return 'text-amber-400 bg-amber-400/10';
            default: return 'text-white/40 bg-white/5';
        }
    };

    return (
        <DashboardLayout>
            <Head title="Projects - ARCADE" />

            <div className="space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Operation Center</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Active development pipelines and project health monitoring.</p>
                    </div>
                    <button 
                        onClick={openCreate}
                        className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        New Project
                    </button>
                </header>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#FF6B00] transition-colors" />
                        <input 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="SEARCH PIPELINES..." 
                            className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-12 pr-4 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all font-light placeholder:text-white/10 text-white"
                        />
                    </div>
                    <div className="flex gap-2">
                        {['all', 'active', 'on_hold', 'completed'].map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-4 py-2 rounded-xl text-[10px] font-azeret uppercase tracking-widest transition-all ${
                                    activeFilter === filter 
                                    ? 'bg-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/20' 
                                    : 'bg-white/2 border border-white/5 text-white/40 hover:text-white'
                                }`}
                            >
                                {filter.replace('_', ' ')}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Data Table */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/1">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/2">
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Project Pipeline</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Client Authority</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Completion</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Status</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Deadline</th>
                                <th className="p-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredProjects.length > 0 ? (
                                filteredProjects.map((project) => (
                                    <tr key={project.id} className="hover:bg-white/2 transition-colors group">
                                        <td className="p-6">
                                            <Link
                                                href={`/admin/projects/${project.id}/tasks`}
                                                className="flex items-center gap-3 group-hover:text-[#FF6B00]"
                                            >
                                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-[#FF6B00]">
                                                    <Briefcase className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <span className="text-sm font-bold font-creato tracking-tight text-white/90 group-hover:text-[#FF6B00] transition-colors">{project.name}</span>
                                                    <div className="text-[10px] font-azeret text-white/40 uppercase tracking-widest mt-1">CODE: {project.id.substring(0, 8)}</div>
                                                </div>
                                            </Link>
                                        </td>
                                        <td className="p-6">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-white uppercase tracking-widest font-creato font-bold">
                                                    {project.client?.company_name || 'Individual'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <div className="flex flex-col gap-2 w-32">
                                                <div className="flex justify-between items-center text-[9px] font-azeret uppercase tracking-widest">
                                                    <span className="text-white/40">Progress</span>
                                                    <span className="text-[#FF6B00]">{project.progress}%</span>
                                                </div>
                                                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                                                    <div 
                                                    className="h-full bg-[#FF6B00] bg-linear-to-r from-[#FF6900] to-[#FF8533] transition-all duration-1000" 
                                                        style={{ width: `${project.progress}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <span className={`px-3 py-1 rounded-full text-[9px] font-bold font-azeret uppercase tracking-widest ${getStatusColor(project.status)}`}>
                                                {project.status}
                                            </span>
                                        </td>
                                        <td className="p-6">
                                            <div className="flex items-center gap-2 text-[10px] font-azeret text-white/40 uppercase tracking-widest">
                                                <Calendar className="w-3 h-3" />
                                                {project.deadline || 'TBD'}
                                            </div>
                                        </td>
                                        <td className="p-6 text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button 
                                                    onClick={() => openEdit(project)}
                                                    className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-white/10 hover:text-white transition-all border border-white/5"
                                                >
                                                    <Settings className="w-3.5 h-3.5" />
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(project)}
                                                    className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-red-500/10 hover:text-red-500 transition-all border border-white/5"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                                <div className="w-px h-8 bg-white/5 mx-1"></div>
                                                <Link 
                                                    href={`/admin/projects/${project.id}/tasks`}
                                                    className="p-2.5 rounded-xl bg-[#FF6B00]/10 text-[#FF6B00] hover:bg-[#FF6B00] hover:text-white transition-all border border-[#FF6B00]/20"
                                                >
                                                    <ExternalLink className="w-3.5 h-3.5" />
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="p-20 text-center">
                                        <Briefcase className="w-12 h-12 text-white/5 mx-auto mb-4" />
                                        <p className="font-azeret text-xs text-white/20 uppercase tracking-[0.2em]">Zero Operational Pipelines</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedProject ? "Update Pipeline" : "Initiate Pipeline"}
                maxWidth="md"
            >
                <div className="space-y-2 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">
                        {selectedProject ? "Edit Configuration" : "New Configuration"}
                    </p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedProject 
                            ? "Modify the operational constraints of this developmental unit."
                            : "Define a new developmental unit and assign operational constraints."
                        }
                    </p>
                </div>
                
                <ProjectForm 
                    clients={clients} 
                    project={selectedProject}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
