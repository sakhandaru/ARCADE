import React, { useState, useMemo, useEffect } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import ProjectTabs from '@/Components/ProjectTabs';
import { 
    LayoutDashboard, 
    Layers, 
    Clock, 
    AlertCircle, 
    CheckCircle2, 
    Plus,
    User,
    ChevronDown,
    X,
    Target,
    GitBranch,
    Github,
    MessageSquare,
    Activity,
    ExternalLink,
    Calendar,
    Pencil,
    Trash2
} from 'lucide-react';
import Slideover from '@/Components/Slideover';
import TaskForm from './Partials/TaskForm';
import MilestoneForm from './Partials/MilestoneForm';
import {
    DndContext, 
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragOverlay,
    useDroppable,
    defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const COLUMNS = [
    { id: 'backlog', title: 'Backlog', icon: Layers, color: 'text-white/40' },
    { id: 'ready', title: 'Ready', icon: LayoutDashboard, color: 'text-blue-400' },
    { id: 'in_progress', title: 'In Progress', icon: Clock, color: 'text-[#FF6B00]' },
    { id: 'review', title: 'Review', icon: AlertCircle, color: 'text-purple-400' },
    { id: 'testing', title: 'Testing', icon: Target, color: 'text-amber-400' },
    { id: 'done', title: 'Completed', icon: CheckCircle2, color: 'text-[#25D366]' },
    { id: 'blocked', title: 'Blocked', icon: AlertCircle, color: 'text-red-400' },
];

function SortableTaskCard({ task, isHighlighted, isDimmed }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Translate.toString(transform),
        transition,
        opacity: isDragging ? 0.3 : 1,
        zIndex: isDragging ? 50 : (isHighlighted ? 10 : 'auto'),
    };

    return (
        <div 
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={() => window.setSelectedTask(task)}
            className={`group bg-[#0D0D0D] border p-5 rounded-2xl transition-all duration-300 relative overflow-hidden cursor-grab active:cursor-grabbing touch-none ${
                isHighlighted 
                    ? 'border-[#FF6B00] shadow-[0_0_20px_rgba(255,107,0,0.2)] scale-[1.02] bg-white/3' 
                    : isDimmed 
                        ? 'border-white/5 opacity-20 grayscale-[0.8]' 
                        : 'border-white/5 hover:border-[#FF6B00]/30'
            }`}
        >
            <div className={`absolute top-0 left-0 w-1 h-full ${
                task.priority === 'urgent' ? 'bg-red-500' :
                task.priority === 'high' ? 'bg-[#FF6B00]' :
                task.priority === 'medium' ? 'bg-blue-400' : 'bg-white/10'
            }`} />

            <div className="space-y-3">
                <div className="flex items-start justify-between">
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-azeret text-white/30 uppercase tracking-widest">
                        {task.milestone?.title || 'No Milestone'}
                    </span>
                    <span className={`text-[8px] font-azeret uppercase tracking-widest ${
                        task.priority === 'urgent' ? 'text-red-400' : 'text-white/30'
                    }`}>
                        {task.priority}
                    </span>
                </div>

                <h4 className={`text-sm font-bold leading-snug transition-colors line-clamp-2 ${isHighlighted ? 'text-[#FF6B00]' : 'group-hover:text-[#FF6B00]'}`}>{task.title}</h4>
                
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center border border-white/10 overflow-hidden">
                             {task.assignee?.avatar ? (
                                <img src={task.assignee.avatar} className="w-full h-full object-cover" />
                             ) : (
                                <User className="w-3 h-3 text-white/40" />
                             )}
                        </div>
                        <span className="text-[10px] font-azeret text-white/40">{task.assignee?.name?.split(' ')[0] || 'Unassigned'}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function KanbanColumn({ id, title, icon: Icon, color, tasks, children }) {
    const { setNodeRef, isOver } = useDroppable({ id });

    return (
        <div className="w-80 flex flex-col gap-4">
            <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${color}`} />
                    <h3 className="font-azeret text-[10px] uppercase tracking-[0.2em] font-bold text-white/80">{title}</h3>
                    <span className="w-5 h-5 rounded-md bg-white/5 flex items-center justify-center text-[10px] font-azeret text-white/40">
                        {tasks.length}
                    </span>
                </div>
            </div>

            <SortableContext 
                id={id}
                items={tasks.map(t => t.id)}
                strategy={verticalListSortingStrategy}
            >
                <div 
                    ref={setNodeRef}
                    className={`flex-1 flex flex-col gap-3 p-2 rounded-2xl border transition-colors min-h-[500px] ${
                        isOver ? 'bg-[#FF6B00]/5 border-[#FF6B00]/20' : 'bg-white/2 border-white/5'
                    }`}
                >
                    {children}
                </div>
            </SortableContext>
        </div>
    );
}

export default function Kanban({ project, milestones, tasks: initialTasks, allProjects }) {
    const [tasks, setTasks] = useState(initialTasks);
    const [selectedMilestoneId, setSelectedMilestoneId] = useState(null);
    const [activeTask, setActiveTask] = useState(null);
    const [isTaskSlideoverOpen, setIsTaskSlideoverOpen] = useState(false);
    const [isMilestoneSlideoverOpen, setIsMilestoneSlideoverOpen] = useState(false);
    const [selectedTaskDetail, setSelectedTaskDetail] = useState(null);
    const [editingTask, setEditingTask] = useState(null);
    const [editingMilestone, setEditingMilestone] = useState(null);

    const { delete: destroy } = useForm();

    const openCreateTask = () => {
        setEditingTask(null);
        setIsTaskSlideoverOpen(true);
    };

    const openEditTask = (task) => {
        setEditingTask(task);
        setIsTaskSlideoverOpen(true);
    };

    const openCreateMilestone = () => {
        setEditingMilestone(null);
        setIsMilestoneSlideoverOpen(true);
    };

    const openEditMilestone = (milestone) => {
        setEditingMilestone(milestone);
        setIsMilestoneSlideoverOpen(true);
    };

    const deleteTask = (taskId) => {
        if (confirm('Decommission task objective? Protocol data will be expunged.')) {
            destroy(`/admin/tasks/${taskId}`, { 
                preserveScroll: true,
                onSuccess: () => setSelectedTaskDetail(null)
             });
        }
    };

    window.setSelectedTask = (task) => setSelectedTaskDetail(task);

    useEffect(() => {
        setTasks(initialTasks);
    }, [initialTasks]);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragStart = (event) => {
        const { active } = event;
        setActiveTask(tasks.find(t => t.id === active.id));
    };

    const handleDragOver = (event) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        const activeItem = tasks.find(t => t.id === activeId);
        if (!activeItem) return;

        // If over a column
        const overColumnId = COLUMNS.find(c => c.id === overId)?.id;
        
        if (overColumnId) {
            if (activeItem.status !== overColumnId) {
                setTasks(prev => {
                    const idx = prev.findIndex(t => t.id === activeId);
                    const updatedTasks = [...prev];
                    updatedTasks[idx] = { ...activeItem, status: overColumnId };
                    return updatedTasks;
                });
            }
            return;
        }

        // If over another task
        const overItem = tasks.find(t => t.id === overId);
        if (overItem && activeItem.status !== overItem.status) {
            setTasks(prev => {
                const idx = prev.findIndex(t => t.id === activeId);
                const updatedTasks = [...prev];
                updatedTasks[idx] = { ...activeItem, status: overItem.status };
                return updatedTasks;
            });
        }
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;
        setActiveTask(null);

        if (!over) return;

        const activeId = active.id;
        const overId = over.id;

        const activeItem = initialTasks.find(t => t.id === activeId);
        const currentItemInState = tasks.find(t => t.id === activeId);
        
        if (!activeItem || !currentItemInState) return;

        const finalStatus = currentItemInState.status;

        if (activeItem.status !== finalStatus) {
            router.patch(`/admin/projects/${project.id}/tasks/${activeId}/status`, {
                status: finalStatus
            }, {
                preserveScroll: true,
                preserveState: true,
            });
        } else if (activeId !== overId) {
             setTasks((items) => {
                const oldIndex = items.findIndex((t) => t.id === activeId);
                const newIndex = items.findIndex((t) => t.id === overId);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const tasksByStatus = useMemo(() => {
        return COLUMNS.reduce((acc, col) => {
            acc[col.id] = tasks.filter(t => t.status === col.id);
            return acc;
        }, {});
    }, [tasks]);

    return (
        <DashboardLayout>
            <Head title={`Tasks - ${project.name}`} />

            <div className="space-y-8 h-full flex flex-col">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-2xl font-bold font-creato uppercase tracking-tight">{project.name}</h1>
                            <span className="px-3 py-1 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] text-[10px] font-azeret uppercase tracking-widest border border-[#FF6B00]/20">
                                {project.progress}% Complete
                            </span>
                        </div>
                        <p className="text-white/40 font-azeret text-xs uppercase tracking-widest">
                            Client: {project.client?.company_name || 'Internal'} — Stage: {project.status}
                        </p>
                        <div className="mt-4">
                            <ProjectTabs projectId={project.id} />
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                         <div className="relative group">
                            <button className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-3 hover:bg-white/10 transition-all group">
                                <span className="font-azeret text-[10px] uppercase tracking-widest text-white/60">Switch Project</span>
                                <ChevronDown className="w-4 h-4 text-white/20 group-hover:text-[#FF6B00] transition-colors" />
                            </button>
                            <div className="absolute top-full right-0 mt-2 w-64 bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-2xl p-2 hidden group-hover:block z-50 overflow-hidden">
                                {allProjects.map(p => (
                                    <Link
                                        key={p.id}
                                        href={`/admin/projects/${p.id}/tasks`}
                                        className={`block w-full text-left px-4 py-3 rounded-xl hover:bg-white/5 transition-colors font-azeret text-[10px] uppercase tracking-widest ${p.id === project.id ? 'text-[#FF6B00] bg-[#FF6B00]/5' : 'text-white/60'}`}
                                    >
                                        {p.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <button 
                            onClick={openCreateMilestone}
                            className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl font-azeret text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-white/10 hover:text-white transition-all"
                        >
                            <Target className="w-4 h-4 text-white/40" />
                            Milestones
                        </button>
                        <button 
                            onClick={openCreateTask}
                            className="bg-[#FF6B00] text-white px-4 py-2 rounded-xl font-azeret text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:bg-[#FF8533] transition-all"
                        >
                            <Plus className="w-4 h-4" />
                            New Task
                        </button>
                    </div>
                </header>

                <div className="flex items-center justify-start gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth border-b border-white/5">
                    {milestones.map(m => {
                        const milestoneTasks = tasks.filter(t => t.milestone_id === m.id);
                        const doneCount = milestoneTasks.filter(t => t.status === 'done').length;
                        const progress = milestoneTasks.length > 0 ? Math.round((doneCount / milestoneTasks.length) * 100) : 0;
                        
                        return (
                                <div 
                                    key={m.id} 
                                    onClick={() => setSelectedMilestoneId(prev => prev === m.id ? null : m.id)}
                                    className={`min-w-[200px] border p-4 rounded-2xl relative group transition-all duration-500 cursor-pointer ${
                                        selectedMilestoneId === m.id 
                                            ? 'bg-[#FF6B00]/10 border-[#FF6B00] shadow-[0_0_20px_rgba(255,107,0,0.1)]' 
                                            : 'bg-[#0A0A0A] border-white/5 hover:border-[#FF6B00]/30 hover:bg-white/5'
                                    }`}
                                >
                                    <div className={`absolute inset-0 bg-linear-to-br from-[#FF6B00]/5 to-transparent transition-opacity rounded-2xl ${selectedMilestoneId === m.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                                    
                                    <div className="relative space-y-3">
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex flex-col min-w-0" onClick={() => openEditMilestone(m)}>
                                                <span className={`text-sm font-bold truncate transition-colors uppercase tracking-tight ${selectedMilestoneId === m.id ? 'text-[#FF6B00]' : 'text-white/90 group-hover:text-white'}`}>{m.title}</span>
                                                <span className="text-[9px] font-azeret text-white/30 uppercase tracking-widest">Milestone</span>
                                            </div>
                                            <span className="text-xs font-azeret font-bold text-[#FF6B00] tabular-nums">{progress}%</span>
                                        </div>

                                        <div className="space-y-1.5">
                                            <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden p-px">
                                                <div 
                                                    className="h-full bg-[#FF6B00] bg-linear-to-r from-[#FF6B00] to-[#FF8533] rounded-full transition-all duration-1000 relative" 
                                                    style={{ width: `${progress}%` }}
                                                >
                                                    <div className={`absolute inset-0 bg-white/20 ${selectedMilestoneId === m.id ? 'animate-pulse' : 'opacity-0 group-hover:opacity-100 transition-opacity'}`} />
                                                </div>
                                            </div>
                                            <div className="flex justify-between text-[9px] font-azeret text-white/30 uppercase tracking-widest">
                                                <span>{doneCount} TASKS</span>
                                                <span>{milestoneTasks.length} TOTAL</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                        );
                    })}
                </div>

                <DndContext 
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDragEnd={handleDragEnd}
                >
                    <div className="flex-1 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-white/10">
                        <div className="flex gap-6 h-full min-w-max">
                            {COLUMNS.map((column) => (
                                <KanbanColumn
                                    key={column.id}
                                    id={column.id}
                                    title={column.title}
                                    icon={column.icon}
                                    color={column.color}
                                    tasks={tasksByStatus[column.id] || []}
                                >
                                    {tasksByStatus[column.id]?.map((task) => {
                                        const isHighlighted = selectedMilestoneId === task.milestone_id;
                                        const isDimmed = selectedMilestoneId !== null && selectedMilestoneId !== task.milestone_id;
                                        return (
                                            <SortableTaskCard 
                                                key={task.id} 
                                                task={task} 
                                                isHighlighted={isHighlighted}
                                                isDimmed={isDimmed}
                                            />
                                        );
                                    })}
                                </KanbanColumn>
                            ))}
                        </div>
                    </div>

                    <DragOverlay dropAnimation={{
                        sideEffects: defaultDropAnimationSideEffects({
                            styles: {
                                active: {
                                    opacity: '0.5',
                                },
                            },
                        }),
                    }}>
                        {activeTask ? (
                            <div className="group bg-[#0D0D0D] border border-[#FF6B00]/50 p-5 rounded-2xl shadow-2xl relative overflow-hidden w-80 scale-105 rotate-2 pointer-events-none">
                                 <div className={`absolute top-0 left-0 w-1 h-full ${
                                    activeTask.priority === 'urgent' ? 'bg-red-500' :
                                    activeTask.priority === 'high' ? 'bg-[#FF6B00]' :
                                    activeTask.priority === 'medium' ? 'bg-blue-400' : 'bg-white/10'
                                }`} />
                                <div className="space-y-3">
                                    <div className="flex items-start justify-between">
                                        <span className="px-2 py-0.5 rounded bg-white/5 text-[8px] font-azeret text-white/30 uppercase tracking-widest">
                                            {activeTask.milestone?.title || 'No Milestone'}
                                        </span>
                                    </div>
                                    <h4 className="text-sm font-bold leading-snug text-[#FF6B00]">{activeTask.title}</h4>
                                </div>
                            </div>
                        ) : null}
                    </DragOverlay>
                </DndContext>

                <Slideover 
                    show={isTaskSlideoverOpen} 
                    onClose={() => setIsTaskSlideoverOpen(false)} 
                    title={editingTask ? "Refine Objective" : "Deploy New Objective"}
                    maxWidth="2xl"
                >
                    <div className="space-y-1 mb-8">
                        <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">Field Operations Protocol</p>
                        <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                            {editingTask 
                                ? "Updating task parameters. Synchronizing field data with core mission objectives."
                                : "Initializing new task objective. Define procedural parameters for field execution."
                            }
                        </p>
                    </div>
                    
                    <TaskForm 
                        project={project}
                        task={editingTask}
                        milestones={milestones}
                        onSuccess={() => setIsTaskSlideoverOpen(false)} 
                    />
                </Slideover>

                <Slideover 
                    show={isMilestoneSlideoverOpen} 
                    onClose={() => setIsMilestoneSlideoverOpen(false)} 
                    title={editingMilestone ? "Phase Synchronization" : "Infrastructure Establishment"}
                    maxWidth="2xl"
                >
                    <div className="space-y-1 mb-8">
                        <p className="text-[#FF6B00] font-azeret text-[10px] uppercase tracking-widest">Strategic Phase Protocol</p>
                        <p className="text-white/40 text-[10px] font-azeret uppercase tracking-widest leading-relaxed">
                            {editingMilestone 
                                ? "Updating strategic phase parameters. Adjusting infrastructure deadlines."
                                : "Establishing new strategic infrastructure milestone. Define core deliverables."
                            }
                        </p>
                    </div>
                    
                    <MilestoneForm 
                        project={project}
                        milestone={editingMilestone}
                        onSuccess={() => setIsMilestoneSlideoverOpen(false)} 
                    />
                </Slideover>

                {/* Task Detail Modal (Keep as modal but update with Slideover integration) */}
                {selectedTaskDetail && (
                    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
                        <div 
                            className="absolute inset-0 bg-[#050505]/95 backdrop-blur-2xl transition-opacity animate-in fade-in duration-500"
                            onClick={() => setSelectedTaskDetail(null)}
                        ></div>
                        
                        <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0D0D0D] border border-white/10 rounded-[40px] shadow-2xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-8 fade-in duration-500">
                            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[#FF6B00] to-transparent opacity-50"></div>
                            
                            {/* Header */}
                            <div className="p-8 border-b border-white/5 flex items-start justify-between bg-white/2">
                                <div className="flex items-start gap-4">
                                    <div className={`mt-1 w-3 h-3 rounded-full shadow-[0_0_12px] animate-pulse ${
                                        selectedTaskDetail.priority === 'urgent' ? 'bg-red-500 shadow-red-500/50' :
                                        selectedTaskDetail.priority === 'high' ? 'bg-[#FF6B00] shadow-[#FF6B00]/50' :
                                        selectedTaskDetail.priority === 'medium' ? 'bg-blue-400 shadow-blue-400/50' : 'bg-white/20 shadow-white/10'
                                    }`} />
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-3 text-[10px] font-azeret uppercase tracking-widest text-white/30">
                                            <span>{project.name}</span>
                                            <span className="w-1 h-1 rounded-full bg-white/10"></span>
                                            <span className="text-[#FF6B00]">{selectedTaskDetail.milestone?.title || 'No Milestone'}</span>
                                        </div>
                                        <h2 className="text-2xl font-bold font-creato uppercase tracking-tight pr-8">{selectedTaskDetail.title}</h2>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button 
                                        onClick={() => openEditTask(selectedTaskDetail)}
                                        className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-white/40 hover:text-[#FF6B00] hover:bg-white/10 transition-all transition-all"
                                    >
                                        <Pencil className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={() => deleteTask(selectedTaskDetail.id)}
                                        className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-white/40 hover:text-red-500 hover:bg-red-500/10 transition-all"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={() => setSelectedTaskDetail(null)}
                                        className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 text-white/40 hover:text-white hover:bg-white/10 transition-all group"
                                    >
                                        <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                                    {/* Left Column: Description & Media */}
                                    <div className="lg:col-span-2 space-y-10">
                                        <section className="space-y-4">
                                            <div className="flex items-center gap-2 text-white/40">
                                                <MessageSquare className="w-4 h-4" />
                                                <h3 className="font-azeret text-[10px] uppercase tracking-widest font-bold">Description</h3>
                                            </div>
                                            <div className="bg-white/3 border border-white/5 p-6 rounded-3xl">
                                                <p className="text-sm text-white/70 leading-relaxed whitespace-pre-wrap">
                                                    {selectedTaskDetail.description || 'No description provided.'}
                                                </p>
                                            </div>
                                        </section>

                                        {/* Git Intelligence Section */}
                                        {(selectedTaskDetail.commits?.length > 0 || selectedTaskDetail.pullRequests?.length > 0) && (
                                            <section className="space-y-4">
                                                <div className="flex items-center gap-2 text-[#FF6B00]">
                                                    <Github className="w-4 h-4" />
                                                    <h3 className="font-azeret text-[10px] uppercase tracking-widest font-bold">Git Intelligence</h3>
                                                </div>
                                                <div className="grid gap-4">
                                                    {selectedTaskDetail.pullRequests?.map(pr => (
                                                        <a key={pr.id} href={pr.url} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-purple-500/5 border border-purple-500/10 rounded-2xl group hover:bg-purple-500/10 transition-all">
                                                            <div className="flex items-center gap-4">
                                                                <GitBranch className="w-5 h-5 text-purple-400" />
                                                                <div>
                                                                    <p className="text-xs font-bold text-white/90">PR #{pr.pr_number}: {pr.title}</p>
                                                                    <p className="text-[10px] font-azeret text-white/30 uppercase tracking-widest">{pr.status} by {pr.author_name}</p>
                                                                </div>
                                                            </div>
                                                            <ExternalLink className="w-4 h-4 text-white/0 group-hover:text-white/20 transition-all" />
                                                        </a>
                                                    ))}
                                                    {selectedTaskDetail.commits?.map(commit => (
                                                        <div key={commit.id} className="flex items-center justify-between p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
                                                            <div className="flex items-center gap-4">
                                                                <Activity className="w-5 h-5 text-blue-400" />
                                                                <div>
                                                                    <p className="text-xs font-bold text-white/90 leading-tight">{commit.message}</p>
                                                                    <p className="text-[10px] font-azeret text-white/30 uppercase tracking-widest">{commit.commit_hash.substring(0, 7)} — {commit.author_name}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </section>
                                        )}

                                        {/* Activity Log */}
                                        <section className="space-y-4">
                                            <div className="flex items-center gap-2 text-white/40">
                                                <Activity className="w-4 h-4" />
                                                <h3 className="font-azeret text-[10px] uppercase tracking-widest font-bold">Activity Log</h3>
                                            </div>
                                            <div className="space-y-6 pl-4 border-l border-white/5">
                                                {selectedTaskDetail.activities?.map((activity) => (
                                                    <div key={activity.id} className="relative">
                                                        <div className="absolute -left-[21px] top-0 w-4 h-4 rounded-full bg-[#0D0D0D] border-2 border-white/10 flex items-center justify-center">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-[10px] font-bold text-white/80">{activity.user?.name}</span>
                                                                <span className="text-[8px] font-azeret text-white/20 uppercase tracking-widest">
                                                                    {new Date(activity.created_at).toLocaleDateString()}
                                                                </span>
                                                            </div>
                                                            <p className="text-[11px] text-white/50">{activity.description}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </section>
                                    </div>

                                    {/* Right Column: Metadata */}
                                    <div className="space-y-8">
                                        <div className="bg-white/2 border border-white/5 rounded-3xl p-6 space-y-6">
                                            <div className="space-y-4">
                                                <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest font-bold">Assignee</label>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                                        {selectedTaskDetail.assignee?.avatar ? (
                                                            <img src={selectedTaskDetail.assignee.avatar} alt={selectedTaskDetail.assignee.name} className="w-full h-full rounded-full" />
                                                        ) : <User className="w-5 h-5 text-white/40" />}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold">{selectedTaskDetail.assignee?.name || 'Unassigned'}</p>
                                                        <p className="text-[10px] font-azeret text-white/30 uppercase tracking-widest">Team Member</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest font-bold">Status</label>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 uppercase font-azeret text-[10px] text-white/40">
                                                        S
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold uppercase tracking-wider">{selectedTaskDetail.status.replace('_', ' ')}</p>
                                                        <p className="text-[10px] font-azeret text-white/30 uppercase tracking-widest">Current Stage</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <label className="text-[10px] font-azeret text-white/30 uppercase tracking-widest font-bold">Priority</label>
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                                                        <div className={`w-3 h-3 rounded-full ${
                                                            selectedTaskDetail.priority === 'urgent' ? 'bg-red-500' :
                                                            selectedTaskDetail.priority === 'high' ? 'bg-[#FF6B00]' :
                                                            selectedTaskDetail.priority === 'medium' ? 'bg-blue-400' : 'bg-white/20'
                                                        }`} />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold uppercase tracking-wider">{selectedTaskDetail.priority}</p>
                                                        <p className="text-[10px] font-azeret text-white/30 uppercase tracking-widest">Priority Level</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
}
