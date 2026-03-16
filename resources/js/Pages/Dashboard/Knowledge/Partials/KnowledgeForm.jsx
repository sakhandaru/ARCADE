import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { BookOpen, Save } from 'lucide-react';

export default function KnowledgeForm({ article = null, categories, onSuccess }) {
    const isEdit = !!article;

    const { data, setData, post, patch, processing, errors, reset } = useForm({
        category: article?.category ?? categories?.[0] ?? 'Engineering',
        title: article?.title ?? '',
        content: article?.content ?? '',
    });

    useEffect(() => {
        if (article) {
            setData({
                category: article.category ?? categories?.[0] ?? 'Engineering',
                title: article.title ?? '',
                content: article.content ?? '',
            });
        } else {
            reset();
        }
    }, [article]);

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            patch(`/admin/knowledge/${article.id}`, {
                onSuccess: () => onSuccess(),
            });
        } else {
            post('/admin/knowledge', {
                onSuccess: () => {
                    reset();
                    onSuccess();
                },
            });
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 p-6 rounded-2xl bg-white/2 border border-white/5">
                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Article Title</label>
                    <input 
                        type="text"
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        placeholder="e.g. Deployment Protocol: Production v4"
                    />
                    {errors.title && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.title}</div>}
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Knowledge Domain</label>
                    <select 
                        value={data.category}
                        onChange={e => setData('category', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat} className="bg-neutral-900">{cat}</option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Article Content</label>
                    <textarea 
                        value={data.content}
                        onChange={e => setData('content', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none min-h-[250px] leading-relaxed"
                        placeholder="Systematic documentation of protocols, findings, or checklists..."
                    />
                    {errors.content && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.content}</div>}
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button 
                    type="submit"
                    disabled={processing}
                    className="w-full bg-[#FF6B00] text-white px-8 py-4 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#FF8533] transition-all shadow-xl shadow-[#FF6B00]/20 disabled:opacity-50"
                >
                    <Save className="w-4 h-4" />
                    {processing ? (isEdit ? 'Syncing...' : 'Documenting...') : (isEdit ? 'Update Article' : 'Document Article')}
                </button>
            </div>
        </form>
    );
}
