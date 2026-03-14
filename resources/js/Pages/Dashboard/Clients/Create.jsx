import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { ChevronLeft, Save, Building2 } from 'lucide-react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        company_name: '',
        contact_person: '',
        email: '',
        phone: '',
        notes: '',
        status: 'prospect',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/clients');
    };

    return (
        <DashboardLayout>
            <Head title="Add Client - ARCADE" />

            <div className="max-w-2xl">
                <Link 
                    href="/admin/clients"
                    className="flex items-center gap-2 text-white/40 hover:text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest transition-colors mb-6"
                >
                    <ChevronLeft className="w-3 h-3" />
                    Back to Database
                </Link>

                <header className="mb-10">
                    <h1 className="text-3xl font-bold font-creato uppercase tracking-tight">Onboard New Client</h1>
                    <p className="text-[#FF6B00] font-azeret text-xs uppercase tracking-widest mt-2">Establish a new corporate entity in the system.</p>
                </header>

                <form onSubmit={submit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 p-8 rounded-3xl bg-white/2 border border-white/5">
                        <div className="space-y-2">
                            <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Company Name</label>
                            <input 
                                type="text"
                                value={data.company_name}
                                onChange={e => setData('company_name', e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none"
                                placeholder="e.g. Acme Intelligence Corp"
                            />
                            {errors.company_name && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.company_name}</div>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Contact Person</label>
                                <input 
                                    type="text"
                                    value={data.contact_person}
                                    onChange={e => setData('contact_person', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none"
                                    placeholder="Full Name"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Status</label>
                                <select 
                                    value={data.status}
                                    onChange={e => setData('status', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none appearance-none"
                                >
                                    <option value="prospect">Prospect</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Email Address</label>
                                <input 
                                    type="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Phone / WhatsApp</label>
                                <input 
                                    type="text"
                                    value={data.phone}
                                    onChange={e => setData('phone', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm focus:border-[#FF6B00] transition-colors outline-none"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Internal Notes</label>
                            <textarea 
                                value={data.notes}
                                onChange={e => setData('notes', e.target.value)}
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
                            Submit to Archive
                        </button>
                    </div>
                </form>
            </div>
        </DashboardLayout>
    );
}
