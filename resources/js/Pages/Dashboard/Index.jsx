import React from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { ArrowUpRight, TrendingUp } from 'lucide-react';

export default function Index({ stats, activity, projectActivity, analytics, moduleSummary }) {
    const analyticsCards = [
        { label: 'Projects Total', value: analytics.projectsTotal },
        { label: 'Active Projects', value: analytics.projectsActive },
        { label: 'Tasks Total', value: analytics.tasksTotal },
        { label: 'Completion Rate', value: `${analytics.completionRate}%` },
        { label: 'Avg Tasks/Project', value: analytics.avgTasksPerProject },
        { label: 'Open PRs', value: analytics.openPullRequests },
    ];

    return (
        <DashboardLayout>
            <Head title="Dashboard Overview - ARCADE" />
            
            <div className="space-y-10">
                <header>
                    <h1 className="text-3xl font-bold font-creato uppercase tracking-tight">Dashboard Overview</h1>
                    <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} — Welcome back, Commander.</p>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat) => (
                        <div key={stat.name} className="p-8 rounded-2xl bg-white/2 border border-white/5 hover:border-white/10 transition-all duration-500 group">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] font-azeret text-white/40 uppercase tracking-[0.2em]">{stat.name}</span>
                                <div className="p-2 rounded-lg bg-[#FF6B00]/10 text-[#FF6B00]">
                                    <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="flex items-baseline gap-3">
                                <span className="text-3xl font-bold font-creato tracking-tighter">{stat.value}</span>
                                <span className="text-[#25D366] text-xs font-azeret uppercase flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3" />
                                    {stat.change}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="rounded-3xl bg-white/1 border border-white/5 p-8 space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-[10px] font-azeret text-white/20 uppercase tracking-[0.3em]">Analytics Snapshot</div>
                            <div className="text-white/60 text-xs mt-2 font-azeret uppercase tracking-widest">Key operational metrics</div>
                        </div>
                        <div className="text-[10px] font-azeret uppercase tracking-widest text-[#FF6B00]">System Wide</div>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                        {analyticsCards.map((stat) => (
                            <div key={stat.label} className="p-6 rounded-2xl bg-white/2 border border-white/5">
                                <div className="text-[10px] font-azeret uppercase tracking-widest text-white/40">{stat.label}</div>
                                <div className="mt-3 text-2xl font-creato text-white">{stat.value}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 rounded-3xl bg-white/1 border border-white/5 p-8 space-y-4">
                        <div className="text-[10px] font-azeret text-white/20 uppercase tracking-[0.3em]">Company Dashboard</div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs font-azeret text-white/60">
                            <div>Tasks Today: <span className="text-white">{activity.tasksToday}</span></div>
                            <div>Open PRs: <span className="text-white">{activity.openPullRequests}</span></div>
                            <div>Recent Commits: <span className="text-white">{activity.recentCommits}</span></div>
                            <div>Deadlines: <span className="text-white">{activity.deadlines}</span></div>
                            <div>Hunter Activity: <span className="text-white">{activity.hunterActivity}</span></div>
                        </div>
                    </div>
                    <div className="rounded-3xl bg-white/1 border border-white/5 p-8 space-y-4">
                        <div className="text-[10px] font-azeret text-white/20 uppercase tracking-[0.3em]">Project Activity</div>
                        <div className="space-y-3 text-xs text-white/60">
                            {projectActivity.map((project) => (
                                <div key={project.id} className="flex items-center justify-between">
                                    <span className="uppercase font-azeret">{project.name}</span>
                                    <span>{project.tasks_count} tasks</span>
                                </div>
                            ))}
                            {projectActivity.length === 0 && (
                                <div className="text-white/30">No project activity yet.</div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="text-[10px] font-azeret text-white/20 uppercase tracking-[0.3em]">Admin Functions Summary</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {moduleSummary.map((module) => (
                            <Link
                                key={module.name}
                                href={module.href}
                                className="group p-6 rounded-2xl bg-white/1 border border-white/5 hover:border-[#FF6B00]/40 transition-all"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <div className="text-[10px] font-azeret uppercase tracking-widest text-white/40">{module.name}</div>
                                        <div className="mt-3 text-2xl font-creato text-white">{module.value}</div>
                                        <div className="mt-2 text-[10px] font-azeret uppercase tracking-widest text-white/40">{module.meta}</div>
                                    </div>
                                    <div className="p-2 rounded-lg bg-[#FF6B00]/10 text-[#FF6B00] opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowUpRight className="w-4 h-4" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
