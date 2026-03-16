import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { FileText, Save } from 'lucide-react';

export default function DocumentForm({ document = null, clients, projects, categories, onSuccess }) {
    const isEdit = !!document;

    const { data, setData, post, patch, processing, errors, reset } = useForm({
        title: document?.title ?? '',
        category: document?.category ?? categories?.[0] ?? 'Contracts',
        client_id: document?.client_id ?? '',
        project_id: document?.project_id ?? '',
        notes: document?.notes ?? '',
    });

    useEffect(() => {
        if (document) {
            setData({
                title: document.title ?? '',
                category: document.category ?? categories?.[0] ?? 'Contracts',
                client_id: document.client_id ?? '',
                project_id: document.project_id ?? '',
                notes: document.notes ?? '',
            });
        } else {
            reset();
        }
    }, [document]);

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            patch(`/admin/documents/${document.id}`, {
                onSuccess: () => onSuccess(),
            });
        } else {
            post('/admin/documents', {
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
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Document Title</label>
                    <input 
                        type="text"
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        placeholder="e.g. Master Service Agreement v2"
                    />
                    {errors.title && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.title}</div>}
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Classification</label>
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
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Client Association</label>
                        <select 
                            value={data.client_id}
                            onChange={e => setData('client_id', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        >
                            <option value="" className="bg-neutral-900">None</option>
                            {clients.map(client => (
                                <option key={client.id} value={client.id} className="bg-neutral-900">{client.company_name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Project Association</label>
                        <select 
                            value={data.project_id}
                            onChange={e => setData('project_id', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        >
                            <option value="" className="bg-neutral-900">None</option>
                            {projects.map(project => (
                                <option key={project.id} value={project.id} className="bg-neutral-900">{project.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Internal Context</label>
                    <textarea 
                        value={data.notes}
                        onChange={e => setData('notes', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none min-h-[120px]"
                        placeholder="Add summarizing notes or versioning history..."
                    />
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <button 
                    type="submit"
                    disabled={processing}
                    className="w-full bg-[#FF6B00] text-white px-8 py-4 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-[#FF8533] transition-all shadow-xl shadow-[#FF6B00]/20 disabled:opacity-50"
                >
                    <Save className="w-4 h-4" />
                    {processing ? (isEdit ? 'Syncing...' : 'Archiving...') : (isEdit ? 'Update Entry' : 'Archive Entry')}
                </button>
            </div>
        </form>
    );
}
