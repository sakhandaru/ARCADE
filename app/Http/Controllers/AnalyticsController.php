<?php

namespace App\Http\Controllers;

use App\Models\Commit;
use App\Models\Hunter;
use App\Models\Project;
use App\Models\PullRequest;
use App\Models\Task;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class AnalyticsController extends Controller
{
    public function index(): Response
    {
        $projectsTotal = Project::count();
        $tasksTotal = Task::count();
        $tasksDone = Task::where('status', 'done')->count();

        $completionRate = $tasksTotal > 0 ? round(($tasksDone / $tasksTotal) * 100) : 0;
        $avgTasksPerProject = $projectsTotal > 0 ? round($tasksTotal / $projectsTotal, 1) : 0;

        return Inertia::render('Dashboard/Analytics/Index', [
            'summary' => [
                'projectsTotal' => $projectsTotal,
                'projectsActive' => Project::where('status', 'active')->count(),
                'tasksTotal' => $tasksTotal,
                'completionRate' => $completionRate,
                'avgTasksPerProject' => $avgTasksPerProject,
                'openPullRequests' => PullRequest::where('status', 'open')->count(),
            ],
            'taskStatus' => Task::select('status', DB::raw('count(*) as total'))
                ->groupBy('status')
                ->orderByDesc('total')
                ->get(),
            'hunterStatus' => Hunter::select('status', DB::raw('count(*) as total'))
                ->groupBy('status')
                ->orderByDesc('total')
                ->get(),
            'prStatus' => PullRequest::select('status', DB::raw('count(*) as total'))
                ->groupBy('status')
                ->orderByDesc('total')
                ->get(),
            'topCommitters' => Commit::select('author_name', 'author_email', DB::raw('count(*) as total'))
                ->groupBy('author_name', 'author_email')
                ->orderByDesc('total')
                ->limit(5)
                ->get(),
        ]);
    }
}
