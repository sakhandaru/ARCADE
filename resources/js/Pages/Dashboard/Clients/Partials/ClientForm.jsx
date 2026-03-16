import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';

export default function ClientForm({ client = null, onSuccess }) {
    const isEdit = !!client;

    const { data, setData, post, patch, processing, errors, reset } = useForm({
        company_name: client?.company_name ?? '',
        contact_person: client?.contact_person ?? '',
        email: client?.email ?? '',
        phone: client?.phone ?? '',
        notes: client?.notes ?? '',
        status: client?.status ?? 'prospect',
    });

    useEffect(() => {
        if (client) {
            setData({
                company_name: client.company_name ?? '',
                contact_person: client.contact_person ?? '',
                email: client.email ?? '',
                phone: client.phone ?? '',
                notes: client.notes ?? '',
                status: client.status ?? 'prospect',
            });
        } else {
            reset();
        }
    }, [client]);

    const submit = (e) => {
        e.preventDefault();
        if (isEdit) {
            patch(`/admin/clients/${client.id}`, {
                onSuccess: () => {
                    onSuccess();
                },
            });
        } else {
            post('/admin/clients', {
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
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Company Name</label>
                    <input 
                        type="text"
                        value={data.company_name}
                        onChange={e => setData('company_name', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                        placeholder="e.g. Acme Intelligence Corp"
                    />
                    {errors.company_name && <div className="text-red-500 text-[10px] font-azeret uppercase">{errors.company_name}</div>}
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Contact Person</label>
                        <input 
                            type="text"
                            value={data.contact_person}
                            onChange={e => setData('contact_person', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                            placeholder="Full Name"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Status</label>
                        <select 
                            value={data.status}
                            onChange={e => setData('status', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none appearance-none"
                        >
                            <option value="prospect" className="bg-neutral-900">Prospect</option>
                            <option value="active" className="bg-neutral-900">Active</option>
                            <option value="inactive" className="bg-neutral-900">Inactive</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Email Address</label>
                        <input 
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                            placeholder="hello@company.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Phone / WhatsApp</label>
                        <input 
                            type="text"
                            value={data.phone}
                            onChange={e => setData('phone', e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none"
                            placeholder="+62..."
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-[10px] font-azeret text-white/40 uppercase tracking-widest">Internal Notes</label>
                    <textarea 
                        value={data.notes}
                        onChange={e => setData('notes', e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-azeret text-sm text-white focus:border-[#FF6B00] transition-colors outline-none min-h-[120px]"
                        placeholder="Add strategic context or relationship history..."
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
                    {processing ? (isEdit ? 'Syncing...' : 'Onboarding...') : (isEdit ? 'Update Client' : 'Onboard Client')}
                </button>
            </div>
        </form>
    );
}
