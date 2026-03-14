<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\TaskActivity;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class TaskController extends Controller
{
    public function store(Request $request, Project $project)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'milestone_id' => 'nullable|uuid|exists:milestones,id',
            'priority' => 'required|in:low,medium,high,urgent',
            'status' => 'required|in:backlog,ready,in_progress,review,done',
        ]);

        $task = $project->tasks()->create([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'milestone_id' => $validated['milestone_id'],
            'priority' => $validated['priority'],
            'status' => $validated['status'],
            'assignee_id' => null, // Default to unassigned for now
        ]);

        // Log activity
        TaskActivity::create([
            'task_id' => $task->id,
            'user_id' => Auth::id() ?? User::first()?->id,
            'type' => 'created',
            'description' => "Task '{$task->title}' created via Kanban",
        ]);

        return back()->with('success', 'Task created successfully.');
    }
}
