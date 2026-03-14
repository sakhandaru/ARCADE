import React from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Plus, Building2, Mail, Phone, ExternalLink } from 'lucide-react';

export default function Index({ clients }) {
    return (
        <DashboardLayout>
            <Head title="Clients - ARCADE" />

            <div className="space-y-8">
                <header className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Client Database</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">Manage your corporate relationships and project origins.</p>
                    </div>
                    <Link 
                        href="/admin/clients/create"
                        className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-azeret text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all shadow-lg shadow-[#FF6B00]/20"
                    >
                        <Plus className="w-4 h-4" />
                        Add Client
                    </Link>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {clients.length > 0 ? (
                        clients.map((client) => (
                            <div key={client.id} className="group p-8 rounded-3xl bg-white/2 border border-white/5 hover:border-white/10 transition-all duration-500 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Building2 className="w-12 h-12 text-[#FF6B00]" />
                                </div>
                                
                                <div className="relative z-10">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`w-2 h-2 rounded-full ${client.status === 'active' ? 'bg-[#25D366]' : client.status === 'prospect' ? 'bg-amber-400' : 'bg-white/20'}`} />
                                        <span className="text-[10px] font-azeret text-white/40 uppercase tracking-widest">{client.status}</span>
                                    </div>
                                    <h3 className="text-xl font-bold font-creato tracking-tight mb-6">{client.company_name}</h3>
                                    
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 text-white/60">
                                            <div className="p-2 rounded-lg bg-white/5">
                                                <Mail className="w-4 h-4" />
                                            </div>
                                            <span className="text-xs font-azeret">{client.email || 'No email provided'}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-white/60">
                                            <div className="p-2 rounded-lg bg-white/5">
                                                <Phone className="w-4 h-4" />
                                            </div>
                                            <span className="text-xs font-azeret">{client.phone || 'No phone provided'}</span>
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[10px] font-azeret uppercase tracking-widest text-white/20 group-hover:text-white/40 transition-colors">
                                        <span>Primary: {client.contact_person || 'N/A'}</span>
                                        <Link href="#" className="flex items-center gap-1 hover:text-[#FF6B00] transition-colors">
                                            Details <ExternalLink className="w-3 h-3" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 rounded-3xl bg-white/1 border border-dashed border-white/10 flex flex-col items-center justify-center">
                            <Building2 className="w-12 h-12 text-white/10 mb-4" />
                            <p className="font-azeret text-xs text-white/20 uppercase tracking-[0.2em]">Zero Data Synchronized</p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
