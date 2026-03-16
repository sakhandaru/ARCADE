import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Save, AlertCircle } from 'lucide-react';

export default function SopForm({ sop = null, categories, onSuccess }) {
    const { data, setData, post, patch, processing, errors, reset } = useForm({
        title: sop?.title || '',
        category: sop?.category || categories?.[0] || 'general',
        content: sop?.content || '',
    });

    useEffect(() => {
        if (sop) {
            setData({
                title: sop.title,
                category: sop.category,
                content: sop.content,
            });
        }
    }, [sop]);

    const submit = (e) => {
        e.preventDefault();
        const options = {
            onSuccess: () => {
                reset();
                onSuccess?.();
            },
        };

        if (sop) {
            patch(`/admin/sops/${sop.id}`, options);
        } else {
            post('/admin/sops', options);
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="space-y-4">
                {/* Title */}
                <div className="space-y-2">
                    <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40 ml-1">Procedure Designation</label>
                    <input
                        type="text"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        placeholder="ENTER PROTOCOL TITLE"
                        className={`w-full bg-black/60 border ${errors.title ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all placeholder:text-white/10 text-white`}
                    />
                    {errors.title && <p className="text-[10px] text-red-500 font-azeret uppercase tracking-tighter mt-1">{errors.title}</p>}
                </div>

                {/* Category */}
                <div className="space-y-2">
                    <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40 ml-1">Operational Domain</label>
                    <select
                        value={data.category}
                        onChange={(e) => setData('category', e.target.value)}
                        className={`w-full bg-black/60 border ${errors.category ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all text-white`}
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat} className="bg-neutral-900">{cat.toUpperCase()}</option>
                        ))}
                    </select>
                    {errors.category && <p className="text-[10px] text-red-500 font-azeret uppercase tracking-tighter mt-1">{errors.category}</p>}
                </div>

                {/* Content */}
                <div className="space-y-2">
                    <label className="text-[10px] font-azeret uppercase tracking-widest text-white/40 ml-1">Technical Documentation</label>
                    <textarea
                        value={data.content}
                        onChange={(e) => setData('content', e.target.value)}
                        placeholder="ENTER PROCEDURAL TECHNICAL SPECIFICATIONS..."
                        className={`w-full bg-black/60 border ${errors.content ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all min-h-[300px] leading-relaxed placeholder:text-white/10 text-white`}
                    />
                    {errors.content && <p className="text-[10px] text-red-500 font-azeret uppercase tracking-tighter mt-1">{errors.content}</p>}
                </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex gap-3">
                <button
                    type="submit"
                    disabled={processing}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-[#FF6B00] hover:bg-[#FF8533] disabled:opacity-50 text-white rounded-xl transition-all font-azeret text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-[#FF6B00]/20"
                >
                    <Save className="w-4 h-4" />
                    <span>{sop ? 'Update Procedure' : 'Protocol Deployment'}</span>
                </button>
            </div>
        </form>
    );
}
