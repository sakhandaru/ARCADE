<?php

namespace Database\Factories;

use App\Models\Milestone;
use App\Models\Project;
use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Task>
 */
class TaskFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'project_id' => Project::factory(),
            'milestone_id' => Milestone::factory(),
            'assignee_id' => User::factory(),
            'title' => $this->faker->sentence(3),
            'description' => $this->faker->paragraph(),
            'status' => $this->faker->randomElement(['backlog', 'ready', 'in_progress', 'review', 'testing', 'done', 'blocked']),
            'priority' => $this->faker->randomElement(['low', 'medium', 'high', 'urgent']),
        ];
    }
}
