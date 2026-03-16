import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function AdminTabs() {
    const { url } = usePage();
    const tabs = [
        { name: 'Users', href: '/admin/users' },
        { name: 'Roles', href: '/admin/roles' },
        { name: 'Permissions', href: '/admin/permissions' },
    ];

    return (
        <div className="flex flex-wrap gap-3">
            {tabs.map((tab) => {
                const isActive = url.startsWith(tab.href);
                return (
                    <Link
                        key={tab.name}
                        href={tab.href}
                        className={`px-4 py-2 rounded-xl text-xs font-azeret uppercase tracking-widest transition ${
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
