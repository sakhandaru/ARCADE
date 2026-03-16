import React from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Building2, Mail, Phone, Briefcase } from 'lucide-react';

export default function Show({ client }) {
    return (
        <DashboardLayout>
            <Head title={`${client.company_name} - Client`} />

            <div className="space-y-10">
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-[#FF6B00]" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">
                                {client.company_name}
                            </h1>
                            <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-1">
                                Status: {client.status}
                            </p>
                        </div>
                    </div>
                    <div className="text-white/40 font-azeret text-xs uppercase tracking-widest">
                        Primary contact: {client.contact_person || 'N/A'}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 p-8 rounded-2xl bg-white/2 border border-white/5 space-y-4">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Contact</h2>
                        <div className="flex items-center gap-3 text-white/70">
                            <Mail className="w-4 h-4" />
                            <span className="text-sm">{client.email || 'No email provided'}</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/70">
                            <Phone className="w-4 h-4" />
                            <span className="text-sm">{client.phone || 'No phone provided'}</span>
                        </div>
                    </div>
                    <div className="p-8 rounded-2xl bg-white/2 border border-white/5">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50 mb-4">Notes</h2>
                        <p className="text-white/60 text-sm leading-relaxed">
                            {client.notes || 'No notes yet.'}
                        </p>
                    </div>
                </div>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Projects</h2>
                        <span className="text-xs font-azeret text-white/30">{client.projects.length} total</span>
                    </div>
                    <div className="divide-y divide-white/5">
                        {client.projects.map((project) => (
                            <div key={project.id} className="px-8 py-5 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Briefcase className="w-4 h-4 text-white/40" />
                                    <div>
                                        <div className="text-white font-creato uppercase tracking-wide">{project.name}</div>
                                        <div className="text-white/40 text-xs mt-2">{project.status}</div>
                                    </div>
                                </div>
                                <Link
                                    href={`/admin/projects/${project.id}`}
                                    className="text-[10px] font-azeret uppercase tracking-widest text-[#FF6B00] hover:text-[#FF8533]"
                                >
                                    Open
                                </Link>
                            </div>
                        ))}
                        {client.projects.length === 0 && (
                            <div className="px-8 py-10 text-white/30 font-azeret text-xs uppercase tracking-widest">
                                No projects for this client yet.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
