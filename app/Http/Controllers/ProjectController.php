<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProjectRequest;
use App\Models\Client;
use App\Models\Document;
use App\Models\Project;
use App\Models\Task;
use App\Models\TaskActivity;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function show(Project $project): Response
    {
        $project->load(['client', 'creator', 'members.role']);

        $totalTasks = $project->tasks()->count();
        $doneTasks = $project->tasks()->where('status', 'done')->count();
        $project->progress = $totalTasks > 0 ? round(($doneTasks / $totalTasks) * 100) : 0;

        return Inertia::render('Dashboard/Projects/Overview', [
            'project' => $project,
            'stats' => [
                'tasks' => $totalTasks,
                'milestones' => $project->milestones()->count(),
                'repositories' => $project->repositories()->count(),
                'members' => $project->members()->count(),
            ],
        ]);
    }

    public function index(): Response
    {
        return Inertia::render('Dashboard/Projects/Index', [
            'projects' => Project::with('client')->latest()->get()->map(function ($project) {
                $totalTasks = $project->tasks()->count();
                $doneTasks = $project->tasks()->where('status', 'done')->count();
                $project->progress = $totalTasks > 0 ? round(($doneTasks / $totalTasks) * 100) : 0;

                return $project;
            }),
            'clients' => Client::orderBy('company_name')->get(['id', 'company_name']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Dashboard/Projects/Create', [
            'clients' => Client::orderBy('company_name')->get(['id', 'company_name']),
        ]);
    }

    public function store(StoreProjectRequest $request)
    {
        $project = Project::create([
            ...$request->validated(),
            'created_by' => Auth::id(),
        ]);

        return redirect()->route('admin.projects')->with('success', 'Project created successfully.');
    }

    public function update(StoreProjectRequest $request, Project $project)
    {
        $project->update($request->validated());

        return redirect()->route('admin.projects')->with('success', 'Project updated successfully.');
    }

    public function destroy(Project $project)
    {
        $project->delete();

        return redirect()->route('admin.projects')->with('success', 'Project deleted successfully.');
    }

    public function kanban(Project $project): Response
    {
        $totalTasks = $project->tasks()->count();
        $doneTasks = $project->tasks()->where('status', 'done')->count();
        $project->progress = $totalTasks > 0 ? round(($doneTasks / $totalTasks) * 100) : 0;

        return Inertia::render('Dashboard/Projects/Kanban', [
            'project' => $project->load('client'),
            'milestones' => $project->milestones()->with('tasks.assignee')->get(),
            'tasks' => $project->tasks()->with(['assignee', 'milestone', 'activities.user', 'commits', 'pullRequests'])->get(),
            'allProjects' => Project::latest()->get(['id', 'name']),
        ]);
    }

    public function tasks(Project $project): Response
    {
        return $this->kanban($project);
    }

    public function team(Project $project): Response
    {
        return Inertia::render('Dashboard/Projects/Team', [
            'project' => $project->load('client'),
            'members' => $project->members()->with('role')->orderBy('name')->get(),
            'users' => User::orderBy('name')->get(['id', 'name', 'email']),
        ]);
    }

    public function storeMember(Request $request, Project $project)
    {
        $validated = $request->validate([
            'user_id' => 'required|uuid|exists:users,id',
            'role' => 'required|string|max:255',
        ]);

        if ($project->members()->where('user_id', $validated['user_id'])->exists()) {
            return back()->with('error', 'Member already assigned to this project.');
        }

        $project->members()->attach($validated['user_id'], [
            'role' => $validated['role'],
        ]);

        return back()->with('success', 'Member assigned.');
    }

    public function destroyMember(Project $project, User $user)
    {
        $project->members()->detach($user->id);

        return back()->with('success', 'Member removed.');
    }

    public function repository(Project $project): Response
    {
        return Inertia::render('Dashboard/Projects/Repository', [
            'project' => $project->load('client'),
            'repositories' => $project->repositories()->latest()->get(),
        ]);
    }

    public function documents(Project $project): Response
    {
        return Inertia::render('Dashboard/Projects/Documents', [
            'project' => $project->load('client'),
            'documents' => Document::where('project_id', $project->id)->latest()->get(),
        ]);
    }

    public function milestones(Project $project): Response
    {
        return Inertia::render('Dashboard/Projects/Milestones', [
            'project' => $project->load('client'),
            'milestones' => $project->milestones()->withCount('tasks')->latest()->get(),
        ]);
    }

    public function activity(Project $project): Response
    {
        $activities = TaskActivity::whereHas('task', function ($query) use ($project) {
            $query->where('project_id', $project->id);
        })
            ->with(['task', 'user'])
            ->latest()
            ->limit(50)
            ->get();

        return Inertia::render('Dashboard/Projects/Activity', [
            'project' => $project->load('client'),
            'activities' => $activities,
        ]);
    }

    public function updateTaskStatus(Request $request, Project $project, Task $task)
    {
        $validated = $request->validate([
            'status' => 'required|string|in:backlog,ready,in_progress,review,testing,done,blocked',
        ]);

        $oldStatus = $task->status;
        $task->update(['status' => $validated['status']]);

        // Log Activity if authenticated (Zero-Auth mode check)
        $userId = Auth::id() ?: User::whereHas('role', function ($q) {
            $q->where('name', 'super_admin');
        })->first()?->id;

        if ($userId) {
            TaskActivity::create([
                'task_id' => $task->id,
                'user_id' => $userId,
                'type' => 'status_change',
                'description' => "Status changed from {$oldStatus} to {$validated['status']}",
                'metadata' => [
                    'old_status' => $oldStatus,
                    'new_status' => $validated['status'],
                ],
            ]);
        }

        return back()->with('success', 'Task status updated.');
    }
}
