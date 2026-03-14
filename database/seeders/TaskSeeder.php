<?php

namespace Database\Seeders;

use App\Models\Milestone;
use App\Models\Project;
use App\Models\Task;
use App\Models\TaskActivity;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Arr;
use Illuminate\Support\Str;

class TaskSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $projects = Project::all();
        $developers = User::whereHas('role', function ($q) {
            $q->whereIn('name', ['project_manager', 'developer']);
        })->get();

        foreach ($projects as $project) {
            // Create Milestones
            $milestones = [
                ['title' => 'Phase 1: Research & Discovery', 'status' => 'completed'],
                ['title' => 'Phase 2: Core Development', 'status' => 'active'],
                ['title' => 'Phase 3: QA & Deployment', 'status' => 'planned'],
            ];

            foreach ($milestones as $m) {
                $milestone = Milestone::create([
                    'project_id' => $project->id,
                    'title' => $m['title'],
                    'status' => $m['status'],
                    'deadline' => now()->addMonths(rand(1, 3)),
                ]);

                // Create Tasks for each Milestone
                for ($i = 0; $i < rand(3, 7); $i++) {
                    $task = Task::create([
                        'project_id' => $project->id,
                        'milestone_id' => $milestone->id,
                        'assignee_id' => $developers->random()->id,
                        'title' => Str::headline($milestone->title).' - Subtask '.($i + 1),
                        'description' => 'Detailed technical implementation for '.$milestone->title,
                        'status' => $milestone->status === 'completed' ? 'done' : Arr::random(['backlog', 'ready', 'in_progress', 'review', 'blocked']),
                        'priority' => Arr::random(['low', 'medium', 'high', 'urgent']),
                    ]);

                    // Create Activity
                    TaskActivity::create([
                        'task_id' => $task->id,
                        'user_id' => $developers->random()->id,
                        'type' => 'created',
                        'description' => 'Task initialized in '.$milestone->title,
                    ]);
                }
            }
        }
    }
}
