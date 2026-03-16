import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function ProjectTabs({ projectId }) {
    const { url } = usePage();
    const tabs = [
        { name: 'Overview', href: `/admin/projects/${projectId}` },
        { name: 'Tasks', href: `/admin/projects/${projectId}/tasks` },
        { name: 'Team', href: `/admin/projects/${projectId}/team` },
        { name: 'Repository', href: `/admin/projects/${projectId}/repository` },
        { name: 'Documents', href: `/admin/projects/${projectId}/documents` },
        { name: 'Milestones', href: `/admin/projects/${projectId}/milestones` },
        { name: 'Activity', href: `/admin/projects/${projectId}/activity` },
    ];

    return (
        <div className="flex flex-wrap gap-3">
            {tabs.map((tab) => {
                const isActive = url === tab.href;
                return (
                    <Link
                        key={tab.name}
                        href={tab.href}
                        className={`px-4 py-2 rounded-xl text-[10px] font-azeret uppercase tracking-widest transition ${
                            isActive
                                ? 'bg-[#FF6B00] text-white'
                                : 'bg-white/5 text-white/50 hover:text-white'
                        }`}
                    >
                        {tab.name}
                    </Link>
                );
            })}
        </div>
    );
}
