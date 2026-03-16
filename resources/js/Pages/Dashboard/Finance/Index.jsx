import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Search, FileText, Download, ExternalLink, Pencil, Trash2 } from 'lucide-react';
import Slideover from '@/Components/Slideover';
import InvoiceForm from './Partials/InvoiceForm';

export default function Index({ invoices, hunters }) {
    const [isSlideoverOpen, setIsSlideoverOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState(null);

    const { delete: destroy } = useForm();

    const getStatusColor = (status) => {
        switch (status) {
            case 'paid': return 'text-[#25D366] bg-[#25D366]/10';
            case 'sent': return 'text-[#FF6B00] bg-[#FF6B00]/10';
            case 'overdue': return 'text-red-400 bg-red-400/10';
            default: return 'text-white/40 bg-white/5';
        }
    };

    const openCreate = () => {
        setSelectedInvoice(null);
        setIsSlideoverOpen(true);
    };

    const openEdit = (invoice) => {
        setSelectedInvoice(invoice);
        setIsSlideoverOpen(true);
    };

    const handleDelete = (invoice) => {
        if (confirm(`Expunge ledger record ${invoice.invoice_number}? This action propagates to all financial auditing.`)) {
            destroy(`/admin/invoices/${invoice.id}`, { preserveScroll: true });
        }
    };

    return (
        <DashboardLayout>
            <Head title="Finance - ARCADE" />
            
            <div className="space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Financial Ledger</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Executive billing synchronization & audit trails.</p>
                    </div>
                    <button
                        onClick={openCreate}
                        className="flex items-center gap-2 px-6 py-3 bg-[#FF6B00] hover:bg-[#FF8533] text-white rounded-xl transition-all font-azeret text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-[#FF6B00]/20"
                    >
                        <FileText className="w-4 h-4" />
                        <span>Provision Invoice</span>
                    </button>
                </header>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#FF6B00] transition-colors" />
                        <input 
                            type="text" 
                            placeholder="SEARCH FINANCIAL RECORDS..." 
                            className="w-full bg-black/60 border border-white/10 rounded-xl py-3 pl-12 pr-4 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all font-light placeholder:text-white/10 text-white"
                        />
                    </div>
                </div>

                {/* Data Table */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/1">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/2">
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Protocol Ref #</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Specialist Identity</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Billing Status</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Crypto Value</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Audit Deadline</th>
                                <th className="p-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {invoices.map((inv) => (
                                <tr key={inv.id} className="hover:bg-white/2 transition-colors group">
                                    <td className="p-6">
                                        <span className="text-sm font-medium font-azeret tracking-tighter text-white/90">{inv.invoice_number}</span>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-xs text-white uppercase tracking-widest font-creato font-bold">{inv.hunter?.name || '—'}</span>
                                    </td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-bold font-azeret uppercase tracking-widest ${getStatusColor(inv.status)}`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-sm font-creato font-bold text-white/90">{inv.amount}</span>
                                    </td>
                                    <td className="p-6 text-xs text-white/40 font-azeret uppercase tracking-widest">
                                        {inv.due_date}
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button 
                                                onClick={() => openEdit(inv)}
                                                className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-white/10 hover:text-white transition-all border border-white/5"
                                            >
                                                <Pencil className="w-3.5 h-3.5" />
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(inv)}
                                                className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-red-500/10 hover:text-red-500 transition-all border border-white/5"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                            <div className="w-px h-8 bg-white/5 mx-1"></div>
                                            <button className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-[#FF6B00]/10 hover:text-[#FF6B00] transition-all border border-white/5">
                                                <Download className="w-3.5 h-3.5" />
                                            </button>
                                            <button className="p-2.5 rounded-xl bg-white/5 text-white/20 hover:bg-white/10 hover:text-white transition-all border border-white/5">
                                                <ExternalLink className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Slideover 
                show={isSlideoverOpen} 
                onClose={() => setIsSlideoverOpen(false)} 
                title={selectedInvoice ? "Refine Ledger Record" : "Provision Ledger Record"}
                maxWidth="2xl"
            >
                <div className="space-y-1 mb-8">
                    <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">Financial Synchronization Protocol</p>
                    <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                        {selectedInvoice 
                            ? "Updating specialized labor billing record. Warning: Financial deltas propagate to aggregate balance sheets."
                            : "Initializing new billing record for specialized labor allocation within the ARCADE ledger."
                        }
                    </p>
                </div>
                
                <InvoiceForm 
                    invoice={selectedInvoice}
                    hunters={hunters}
                    onSuccess={() => setIsSlideoverOpen(false)} 
                />
            </Slideover>
        </DashboardLayout>
    );
}
