import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function InvoiceForm({ invoice = null, hunters, onSuccess }) {
    const { data, setData, post, patch, processing, errors, reset } = useForm({
        hunter_id: invoice?.hunter_id || (hunters?.[0]?.id ?? ''),
        invoice_number: invoice?.invoice_number || '',
        amount: invoice?.amount || '',
        status: invoice?.status || 'draft',
        due_date: invoice?.due_date || '',
        description: invoice?.description || '',
    });

    useEffect(() => {
        if (invoice) {
            setData({
                hunter_id: invoice.hunter_id || '',
                invoice_number: invoice.invoice_number || '',
                amount: invoice.amount || '',
                status: invoice.status || 'draft',
                due_date: invoice.due_date || '',
                description: invoice.description || '',
            });
        }
    }, [invoice]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (invoice) {
            patch(`/admin/invoices/${invoice.id}`, {
                onSuccess: () => onSuccess?.(),
            });
        } else {
            post('/admin/invoices', {
                onSuccess: () => {
                    reset();
                    onSuccess?.();
                },
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-xs">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Specialist (Hunter)</label>
                    <select 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all appearance-none cursor-pointer"
                        value={data.hunter_id} 
                        onChange={(e) => setData('hunter_id', e.target.value)}
                        required
                    >
                        {hunters.map((hunter) => (
                            <option key={hunter.id} value={hunter.id} className="bg-[#0D0D0D]">
                                {hunter.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Ref # / Invoice Number</label>
                    <input 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        placeholder="INV-2026-X"
                        value={data.invoice_number} 
                        onChange={(e) => setData('invoice_number', e.target.value)} 
                        required
                    />
                    {errors.invoice_number && <p className="text-red-400 text-[10px] mt-1">{errors.invoice_number}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Financial Amount</label>
                    <input 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all"
                        placeholder="0.00"
                        type="number"
                        step="0.01"
                        value={data.amount} 
                        onChange={(e) => setData('amount', e.target.value)} 
                        required
                    />
                    {errors.amount && <p className="text-red-400 text-[10px] mt-1">{errors.amount}</p>}
                </div>

                <div className="space-y-2 text-xs">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Billing Status</label>
                    <select 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all appearance-none cursor-pointer"
                        value={data.status} 
                        onChange={(e) => setData('status', e.target.value)}
                    >
                        <option value="draft" className="bg-[#0D0D0D]">Draft</option>
                        <option value="sent" className="bg-[#0D0D0D]">Sent</option>
                        <option value="paid" className="bg-[#0D0D0D]">Paid</option>
                        <option value="overdue" className="bg-[#0D0D0D]">Overdue</option>
                    </select>
                </div>

                <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Settlement Deadline (Due Date)</label>
                    <input 
                        type="date"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all text-white/60"
                        value={data.due_date} 
                        onChange={(e) => setData('due_date', e.target.value)} 
                        required
                    />
                </div>

                <div className="space-y-2 text-xs md:col-span-2">
                    <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest px-1">Line Item Description</label>
                    <textarea 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#FF6B00]/50 transition-all min-h-[100px] resize-none"
                        placeholder="Billing details for specialized hunter labor..."
                        value={data.description} 
                        onChange={(e) => setData('description', e.target.value)} 
                    />
                </div>
            </div>

            <button 
                type="submit" 
                disabled={processing}
                className="w-full px-6 py-4 rounded-xl bg-[#FF6B00] text-white font-azeret text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20 disabled:opacity-50"
            >
                {processing ? 'Synchronizing Ledger...' : invoice ? 'Refine Invoice Record' : 'Commit Invoice Record'}
            </button>
        </form>
    );
}
