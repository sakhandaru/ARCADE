import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';

export default function Index({ summary, taskStatus, hunterStatus, prStatus, topCommitters }) {
    const statCards = [
        { label: 'Projects Total', value: summary.projectsTotal },
        { label: 'Active Projects', value: summary.projectsActive },
        { label: 'Tasks Total', value: summary.tasksTotal },
        { label: 'Completion Rate', value: `${summary.completionRate}%` },
        { label: 'Avg Tasks/Project', value: summary.avgTasksPerProject },
        { label: 'Open PRs', value: summary.openPullRequests },
    ];

    const listBlock = (title, items, valueKey = 'total') => (
        <div className="bg-neutral-900/60 border border-white/5 rounded-2xl p-6">
            <div className="text-[10px] font-azeret uppercase tracking-widest text-white/40 mb-4">{title}</div>
            <div className="space-y-3 text-xs text-white/70">
                {items.map((item) => (
                    <div key={item.status || item.author_email} className="flex items-center justify-between">
                        <span className="uppercase font-azeret">{item.status || item.author_name || 'Unknown'}</span>
                        <span>{item[valueKey]}</span>
                    </div>
                ))}
                {items.length === 0 && <div className="text-white/30">No data.</div>}
            </div>
        </div>
    );

    return (
        <DashboardLayout>
            <Head title="Analytics - ARCADE" />

            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Analytics</h1>
                    <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                        Project, task, and delivery insights.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                    {statCards.map((stat) => (
                        <div key={stat.label} className="p-6 rounded-2xl bg-white/2 border border-white/5">
                            <div className="text-[10px] font-azeret uppercase tracking-widest text-white/40">{stat.label}</div>
                            <div className="mt-3 text-2xl font-creato text-white">{stat.value}</div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {listBlock('Task Status', taskStatus)}
                    {listBlock('Hunter Status', hunterStatus)}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {listBlock('PR Status', prStatus)}
                    <div className="bg-neutral-900/60 border border-white/5 rounded-2xl p-6">
                        <div className="text-[10px] font-azeret uppercase tracking-widest text-white/40 mb-4">Top Committers</div>
                        <div className="space-y-3 text-xs text-white/70">
                            {topCommitters.map((item) => (
                                <div key={item.author_email} className="flex items-center justify-between">
                                    <span className="uppercase font-azeret">{item.author_name || item.author_email}</span>
                                    <span>{item.total}</span>
                                </div>
                            ))}
                            {topCommitters.length === 0 && <div className="text-white/30">No data.</div>}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
