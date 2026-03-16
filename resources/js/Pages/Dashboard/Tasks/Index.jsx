import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';

const TABS = [
    { id: 'my', label: 'My Tasks' },
    { id: 'team', label: 'Team Tasks' },
    { id: 'all', label: 'All Tasks' },
];

function TaskTable({ tasks }) {
    return (
        <div className="bg-neutral-900/60 border border-white/5 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm">
                    <thead className="text-[10px] font-azeret uppercase tracking-widest text-white/40">
                        <tr>
                            <th className="px-8 py-4">Task</th>
                            <th className="px-8 py-4">Project</th>
                            <th className="px-8 py-4">Assignee</th>
                            <th className="px-8 py-4">Status</th>
                            <th className="px-8 py-4">Priority</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {tasks.map((task) => (
                            <tr key={task.id} className="text-white/80">
                                <td className="px-8 py-4">
                                    <div className="font-creato uppercase tracking-wide text-white">{task.title}</div>
                                    <div className="text-white/40 text-xs mt-2">{task.milestone?.title || 'No Milestone'}</div>
                                </td>
                                <td className="px-8 py-4">
                                    <div className="text-white/70">{task.project?.name}</div>
                                    <div className="text-white/40 text-xs mt-2">{task.project?.client?.company_name || 'Internal'}</div>
                                </td>
                                <td className="px-8 py-4 text-white/50">{task.assignee?.name || 'Unassigned'}</td>
                                <td className="px-8 py-4 text-white/50">{task.status}</td>
                                <td className="px-8 py-4 text-white/50">{task.priority}</td>
                            </tr>
                        ))}
                        {tasks.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-8 py-8 text-white/30 font-azeret text-xs uppercase tracking-widest">
                                    No tasks found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default function TaskIndex({ myTasks, teamTasks, allTasks }) {
    const [activeTab, setActiveTab] = useState('my');

    const data = {
        my: myTasks,
        team: teamTasks,
        all: allTasks,
    };

    return (
        <DashboardLayout>
            <Head title="Tasks - ARCADE" />

            <div className="space-y-8">
                <div className="flex flex-col gap-4">
                    <div>
                        <h1 className="text-3xl font-bold font-creato uppercase tracking-tight text-[#FF6B00]">Tasks</h1>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest mt-2">
                            Global task view across all projects.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-2 rounded-xl text-[10px] font-azeret uppercase tracking-widest transition ${
                                    activeTab === tab.id
                                        ? 'bg-[#FF6B00] text-white'
                                        : 'bg-white/5 text-white/50 hover:text-white'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                <TaskTable tasks={data[activeTab]} />
            </div>
        </DashboardLayout>
    );
}
