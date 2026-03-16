import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Plus, BookOpen, Settings, Trash2 } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import KnowledgeForm from './Partials/KnowledgeForm';

export default function Index({ articles, categories }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedArticle, setSelectedArticle] = useState(null);

    const { delete: destroy } = useForm();

    const openCreate = () => {
        setSelectedArticle(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (article) => {
        setSelectedArticle(article);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (article) => {
        if (confirm(`Are you sure you want to delete "${article.title}"?`)) {
            destroy(`/admin/knowledge/${article.id}`);
        }
    };

    return (
        <DashboardLayout>
            <Head title="Knowledge - ARCADE" />

            <div className="space-y-8">
                <header className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Nexus Intelligence</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                            Internal engineering blueprints and operational knowledge base.
                        </p>
                    </div>
                    <button 
                        onClick={openCreate}
                        className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        New Article
                    </button>
                </header>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Intelligence Units</h2>
                        <span className="text-xs font-azeret text-white/30">{articles.length} total</span>
                    </div>
                    <div className="divide-y divide-white/5">
                        {articles.map((article) => (
                            <div key={article.id} className="group px-8 py-6 flex items-center justify-between hover:bg-white/1 transition-colors">
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="p-3 rounded-xl bg-white/5 text-[#FF6B00]">
                                        <BookOpen className="w-5 h-5" />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                                        <div className="md:col-span-1">
                                            <div className="text-white font-creato uppercase tracking-wide group-hover:text-[#FF6B00] transition-colors">{article.title}</div>
                                            <div className="text-white/30 text-[9px] font-azeret uppercase tracking-widest mt-1">{article.category}</div>
                                        </div>
                                        <div className="md:col-span-2 text-white/40 text-[10px] font-azeret leading-relaxed line-clamp-2 pr-12">
                                            {article.content || <span className="text-white/10 italic">No conceptual data provided.</span>}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 ml-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                        onClick={() => openEdit(article)}
                                        className="p-2 rounded-lg bg-white/5 text-white/20 hover:bg-white/10 hover:text-white transition-all"
                                        title="Edit Intelligence"
                                    >
                                        <Settings className="w-4 h-4" />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(article)}
                                        className="p-2 rounded-lg bg-white/5 text-white/20 hover:bg-red-500/10 hover:text-red-500 transition-all"
                                        title="Purge Intelligence"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {articles.length === 0 && (
                            <div className="px-8 py-20 text-center flex flex-col items-center justify-center">
                                <BookOpen className="w-12 h-12 text-white/10 mb-4" />
                                <p className="text-white/20 font-azeret text-[10px] uppercase tracking-[0.2em]">Zero Conceptual Data</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedArticle ? "Refine Article" : "Document Article"}
                maxWidth="lg"
            >
                <div className="space-y-2 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">
                        {selectedArticle ? "Intelligence Refinement" : "Intelligence Capture"}
                    </p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed text-balance">
                        {selectedArticle 
                            ? "Modify the technical blueprint or operational protocol to match current standards."
                            : "Initialize a new conceptual unit for cross-team intelligence sharing."
                        }
                    </p>
                </div>
                
                <KnowledgeForm 
                    article={selectedArticle}
                    categories={categories}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
