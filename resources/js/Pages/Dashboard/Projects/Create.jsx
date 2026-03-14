import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { ChevronLeft, Save, Briefcase } from 'lucide-react';

export default function Create({ clients }) {
    const { data, setData, post, processing, errors } = useForm({
        client_id: '',
        name: '',
        description: '',
        status: 'draft',
        start_date: '',
        deadline: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/projects');
    };

    return (
        <DashboardLayout>
            <Head title="New Project - ARCADE" />

            <div className="max-w-2xl">
                <Link 
                    href="/admin/projects"
                    className="flex items-center gap-2 text-white/40 hover:text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest transition-colors mb-6"
                >
                    <ChevronLeft className="w-3 h-3" />
                    Back to Operations
                </Link>

                <header className="mb-10">
                    <h1 className="text-3xl font-bold font-creato uppercase tracking-tight">Initiate Pipeline</h1>
                    <p className="text-[#FF6B00] font-azeret text-xs uppercase tracking-widest mt-2">Define a new developmental unit and assign constraints.</p>
                </header>

                <form onSubmit={submit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 p-8 rounded-3xl bg-white/2 border border-white/5">
                        <div className="space-y-2">
                            <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Attached Client</label>
                            <select 
                                value={data.client_id}
                                onChange={e => setData('client_id', e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none"
                            >
                                <option value="">Select Origin Entity...</option>
                                {clients.map(client => (
                                    <option key={client.id} value={client.id}>{client.company_name}</option>
                                ))}
                            </select>
                            {errors.client_id && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.client_id}</div>}
                        </div>

                        <div className="space-y-2">
                            <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Project Name</label>
                            <input 
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none"
                                placeholder="e.g. Neural Nexus Expansion"
                            />
                            {errors.name && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.name}</div>}
                        </div>

                        <div className="space-y-2">
                            <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Operational Status</label>
                            <select 
                                value={data.status}
                                onChange={e => setData('status', e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none"
                            >
                                <option value="draft">Draft</option>
                                <option value="active">Active</option>
                                <option value="on_hold">On Hold</option>
                                <option value="maintenance">Maintenance</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Deployment Start</label>
                                <input 
                                    type="date"
                                    value={data.start_date}
                                    onChange={e => setData('start_date', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Hard Deadline</label>
                                <input 
                                    type="date"
                                    value={data.deadline}
                                    onChange={e => setData('deadline', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none"
                                />
                                {errors.deadline && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.deadline}</div>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Strategic Overview</label>
                            <textarea 
                                value={data.description}
                                onChange={e => setData('description', e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none min-h-[100px]"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button 
                            type="submit"
                            disabled={processing}
                            className="bg-[#FF6B00] text-white px-10 py-4 rounded-2xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-xl shadow-[#FF6B00]/30 disabled:opacity-50"
                        >
                            <Save className="w-4 h-4" />
                            Initialize Pipeline
                        </button>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
}
