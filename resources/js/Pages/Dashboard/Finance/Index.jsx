import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Search, Plus, Filter, MoreHorizontal, FileText, Download, ExternalLink } from 'lucide-react';

export default function Index({ invoices }) {
    const getStatusColor = (status) => {
        switch (status) {
            case 'paid': return 'text-[#25D366] bg-[#25D366]/10';
            case 'sent': return 'text-[#FF6B00] bg-[#FF6B00]/10';
            case 'overdue': return 'text-red-400 bg-red-400/10';
            default: return 'text-white/40 bg-white/5';
        }
    };

    return (
        <DashboardLayout>
            <Head title="Finance - ARCADE" />
            
            <div className="space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight">Finance / Invoices</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Executive billing and financial overview.</p>
                    </div>
                    <button className="flex items-center gap-2 px-6 py-3 bg-[#FF6B00] hover:bg-[#FF8533] text-white rounded-xl transition-all font-azeret text-[10px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-[#FF6B00]/20">
                        <FileText className="w-4 h-4" />
                        <span>Create Invoice</span>
                    </button>
                </header>

                {/* Filters & Search */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 group-focus-within:text-[#FF6B00] transition-colors" />
                        <input 
                            type="text" 
                            placeholder="FIND INVOICE..." 
                            className="w-full bg-white/2 border border-white/5 rounded-xl py-3 pl-12 pr-4 font-azeret text-xs uppercase tracking-widest focus:outline-none focus:border-[#FF6B00]/50 transition-all font-light"
                        />
                    </div>
                </div>

                {/* Data Table */}
                <div className="overflow-hidden rounded-2xl border border-white/5 bg-white/1">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/2">
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Invoice #</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Client</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Status</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Amount</th>
                                <th className="p-6 font-azeret text-[10px] text-white/20 uppercase tracking-[0.2em]">Due Date</th>
                                <th className="p-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {invoices.map((inv) => (
                                <tr key={inv.id} className="hover:bg-white/2 transition-colors group cursor-pointer">
                                    <td className="p-6">
                                        <span className="text-sm font-medium font-azeret tracking-tighter">{inv.number}</span>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-xs text-white uppercase tracking-widest font-creato font-bold">{inv.client}</span>
                                    </td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-bold font-azeret uppercase tracking-widest ${getStatusColor(inv.status)}`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <span className="text-sm font-creato font-bold">{inv.amount}</span>
                                    </td>
                                    <td className="p-6 text-xs text-white/40 font-azeret uppercase tracking-widest">
                                        {inv.due}
                                    </td>
                                    <td className="p-6 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 hover:bg-[#FF6B00]/20 rounded-lg transition-colors text-white/40 hover:text-[#FF6B00]">
                                                <Download className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white">
                                                <ExternalLink className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
}
