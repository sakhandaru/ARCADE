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
            // Create Milestones using factory
            $milestones = \App\Models\Milestone::factory()
                ->count(3)
                ->for($project)
                ->create();

            foreach ($milestones as $milestone) {
                // Create Tasks for each Milestone using factory
                \App\Models\Task::factory()
                    ->count(rand(3, 7))
                    ->for($project)
                    ->for($milestone)
                    ->state(function (array $attributes) use ($developers) {
                        return [
                            'assignee_id' => $developers->random()->id,
                        ];
                    })
                    ->hasActivities(rand(2, 4), [
                        'user_id' => $developers->random()->id,
                    ])
                    ->create();
            }
        }
    }
}
