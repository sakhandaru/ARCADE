import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { CreditCard, DollarSign, Calendar, CheckCircle2, Clock } from 'lucide-react';

export default function Index({ payrolls }) {
    return (
        <DashboardLayout>
            <Head title="Payroll - ARCADE" />
            
            <div className="space-y-10">
                <header>
                    <h1 className="text-3xl font-bold font-creato uppercase tracking-tight">Payroll Management</h1>
                    <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">March 2026 — Disbursement Pipeline</p>
                </header>

                {/* Payroll Banner */}
                <div className="p-8 rounded-3xl bg-linear-to-br from-[#FF6B00] to-[#FF8C33] text-white flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="space-y-2">
                        <span className="text-[10px] font-azeret opacity-70 uppercase tracking-[0.2em]">Next Pay Day</span>
                        <h2 className="text-4xl font-bold font-creato tracking-tighter">March 25, 2026</h2>
                    </div>
                    <div className="flex gap-4">
                        <div className="text-right">
                            <span className="text-[10px] font-azeret opacity-70 uppercase tracking-[0.2em]">Total Estimate</span>
                            <p className="text-2xl font-bold font-creato">Rp 145.8M</p>
                        </div>
                    </div>
                </div>

                {/* Payroll Table */}
                <div className="bg-white/2 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-xl">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5">
                                <th className="px-8 py-6 text-[10px] font-azeret text-white/40 uppercase tracking-[0.2em]">Employee</th>
                                <th className="px-8 py-6 text-[10px] font-azeret text-white/40 uppercase tracking-[0.2em]">Amount</th>
                                <th className="px-8 py-6 text-[10px] font-azeret text-white/40 uppercase tracking-[0.2em]">Status</th>
                                <th className="px-8 py-6 text-[10px] font-azeret text-white/40 uppercase tracking-[0.2em]">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {payrolls.map((payroll) => (
                                <tr key={payroll.id} className="hover:bg-white/2 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-creato text-sm">
                                                {payroll.name.charAt(0)}
                                            </div>
                                            <span className="font-creato text-sm group-hover:text-[#FF6B00] transition-colors">{payroll.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-azeret text-sm">{payroll.amount}</td>
                                    <td className="px-8 py-6">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-azeret uppercase tracking-widest ${
                                            payroll.status === 'paid' 
                                                ? 'bg-[#25D366]/10 text-[#25D366]' 
                                                : 'bg-yellow-500/10 text-yellow-500'
                                        }`}>
                                            {payroll.status === 'paid' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                                            {payroll.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-white/40 font-azeret text-xs">{payroll.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
}
