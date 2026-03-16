import React from 'react';
import { Head } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';

export default function Index({ repositories }) {
    return (
        <DashboardLayout>
            <Head title="Repositories - ARCADE" />

            <div className="space-y-8">
                <div>
                    <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Repositories</h1>
                    <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                        GitHub activity feed for tracked projects.
                    </p>
                </div>

                <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-sm font-azeret uppercase tracking-widest text-white/50">Tracked Repositories</h2>
                        <span className="text-xs font-azeret text-white/30">{repositories.length} total</span>
                    </div>
                    <div className="divide-y divide-white/5">
                        {repositories.map((repo) => {
                            const latestCommit = repo.commits?.[0];
                            const latestPr = repo.pull_requests?.[0] ?? repo.pullRequests?.[0];
                            return (
                                <div key={repo.id} className="px-8 py-5 grid grid-cols-1 lg:grid-cols-4 gap-6">
                                    <div className="lg:col-span-2">
                                        <div className="text-white font-azeret text-xs uppercase tracking-widest">{repo.repo_name}</div>
                                        <div className="text-white/40 text-xs mt-2">{repo.repo_url}</div>
                                        <div className="text-white/30 text-xs mt-2">
                                            {repo.project?.name} • {repo.project?.client?.company_name || 'Internal'}
                                        </div>
                                    </div>
                                    <div className="text-white/60 text-xs space-y-2">
                                        <div>Commits: {repo.commits_count}</div>
                                        <div>Pull Requests: {repo.pull_requests_count ?? repo.pullRequests_count}</div>
                                    </div>
                                    <div className="text-white/60 text-xs space-y-2">
                                        <div>Latest Commit: {latestCommit?.commit_hash?.slice(0, 7) || '—'}</div>
                                        <div>Latest PR: {latestPr?.title ? `#${latestPr.pr_number} ${latestPr.title}` : '—'}</div>
                                    </div>
                                </div>
                            );
                        })}
                        {repositories.length === 0 && (
                            <div className="px-8 py-10 text-white/30 font-azeret text-xs uppercase tracking-widest">
                                No repositories connected yet.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
