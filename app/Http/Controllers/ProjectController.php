<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProjectRequest;
use App\Models\Client;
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
    public function index(): Response
    {
        return Inertia::render('Dashboard/Projects/Index', [
            'projects' => Project::with('client')->latest()->get()->map(function ($project) {
                $totalTasks = $project->tasks()->count();
                $doneTasks = $project->tasks()->where('status', 'done')->count();
                $project->progress = $totalTasks > 0 ? round(($doneTasks / $totalTasks) * 100) : 0;

                return $project;
            }),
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

    public function updateTaskStatus(Request $request, Project $project, Task $task)
    {
        $validated = $request->validate([
            'status' => 'required|string|in:backlog,ready,in_progress,review,done,blocked',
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
