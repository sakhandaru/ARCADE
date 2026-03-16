<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class TaskBoardController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();

        $query = Task::with(['project.client', 'assignee', 'milestone'])
            ->latest();

        $myTasks = (clone $query)->when($user, fn ($q) => $q->where('assignee_id', $user->id))->get();
        $teamTasks = (clone $query)->when($user, function ($q) use ($user) {
            $projectIds = $user->projects()->pluck('projects.id');

            return $q->whereIn('project_id', $projectIds);
        })->get();
        $allTasks = $query->get();

        return Inertia::render('Dashboard/Tasks/Index', [
            'myTasks' => $myTasks,
            'teamTasks' => $teamTasks,
            'allTasks' => $allTasks,
        ]);
    }
}
