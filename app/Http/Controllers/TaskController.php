<?php

namespace App\Http\Controllers;

use App\Models\Project;
use App\Models\Task;
use App\Models\TaskActivity;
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
            'status' => 'required|in:backlog,ready,in_progress,review,testing,done,blocked',
            'deadline' => 'nullable|date',
        ]);

        $task = $project->tasks()->create([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'milestone_id' => $validated['milestone_id'],
            'priority' => $validated['priority'],
            'status' => $validated['status'],
            'deadline' => $validated['deadline'] ?? null,
            'assignee_id' => null,
        ]);

        TaskActivity::create([
            'task_id' => $task->id,
            'user_id' => Auth::id(),
            'type' => 'created',
            'description' => "Protocol '{$task->title}' initiated by terminal.",
        ]);

        return back()->with('success', 'Task created successfully.');
    }

    public function update(Request $request, int $id)
    {
        $task = Task::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'milestone_id' => 'nullable|uuid|exists:milestones,id',
            'priority' => 'required|in:low,medium,high,urgent',
            'status' => 'required|in:backlog,ready,in_progress,review,testing,done,blocked',
            'deadline' => 'nullable|date',
        ]);

        $task->update($validated);

        TaskActivity::create([
            'task_id' => $task->id,
            'user_id' => Auth::id(),
            'type' => 'updated',
            'description' => "Protocol '{$task->title}' refined by executive authority.",
        ]);

        return back()->with('success', 'Task updated successfully.');
    }

    public function destroy(int $id)
    {
        $task = Task::findOrFail($id);
        $task->delete();

        return back()->with('success', 'Task deleted successfully.');
    }
}
