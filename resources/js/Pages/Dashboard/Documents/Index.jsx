import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Plus, FileText, Settings, Trash2, ExternalLink } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import DocumentForm from './Partials/DocumentForm';

export default function Index({ documents, clients, projects, categories }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedDocument, setSelectedDocument] = useState(null);

    const { delete: destroy } = useForm();

    const openCreate = () => {
        setSelectedDocument(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (doc) => {
        setSelectedDocument(doc);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (doc) => {
        if (confirm(`Are you sure you want to delete "${doc.title}"?`)) {
            destroy(`/admin/documents/${doc.id}`);
        }
    };

    return (
        <DashboardLayout>
            <Head title="Documents - ARCADE" />

            <div className="space-y-8">
                <header className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Archival Center</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                            Secure storage for contracts, proposals, and operational protocols.
                        </p>
                    </div>
                    <button 
                        onClick={openCreate}
                        className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        New Document
                    </button>
                </header>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Stored Entities</h2>
                        <span className="text-xs font-azeret text-white/30">{documents.length} entries</span>
                    </div>
                    <div className="divide-y divide-white/5">
                        {documents.map((doc) => (
                            <div key={doc.id} className="group px-8 py-6 flex items-center justify-between hover:bg-white/1 transition-colors">
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="p-3 rounded-xl bg-white/5 text-[#FF6B00]">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                                        <div className="md:col-span-1">
                                            <div className="text-white font-creato uppercase tracking-wide group-hover:text-[#FF6B00] transition-colors">{doc.title}</div>
                                            <div className="text-white/30 text-[9px] font-azeret uppercase tracking-widest mt-1">{doc.category}</div>
                                        </div>
                                        <div className="text-white/40 text-[10px] font-azeret uppercase tracking-widest flex items-center">
                                            {doc.client?.company_name || <span className="text-white/10 italic">Internal</span>}
                                        </div>
                                        <div className="text-white/40 text-[10px] font-azeret uppercase tracking-widest flex items-center">
                                            {doc.project?.name || <span className="text-white/10 italic">Global</span>}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 ml-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        onClick={() => openEdit(doc)}
                                        className="p-2 rounded-lg bg-white/5 text-white/20 hover:bg-white/10 hover:text-white transition-all"
                                        title="Edit Entry"
                                    >
                                        <Settings className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(doc)}
                                        className="p-2 rounded-lg bg-white/5 text-white/20 hover:bg-red-500/10 hover:text-red-500 transition-all"
                                        title="Delete Entry"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {documents.length === 0 && (
                            <div className="px-8 py-20 text-center flex flex-col items-center justify-center">
                                <FileText className="w-12 h-12 text-white/10 mb-4" />
                                <p className="text-white/20 font-azeret text-[10px] uppercase tracking-[0.2em]">Zero Records Detected</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedDocument ? "Refine Entry" : "Archive Entry"}
                maxWidth="md"
            >
                <div className="space-y-2 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">
                        {selectedDocument ? "Record Modification" : "Technical Archival"}
                    </p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedDocument 
                            ? "Modify the metadata and context for this specific archival unit."
                            : "Initialize a new archival entry with relevant corporate or project context."
                        }
                    </p>
                </div>
                
                <DocumentForm 
                    document={selectedDocument}
                    clients={clients}
                    projects={projects}
                    categories={categories}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
