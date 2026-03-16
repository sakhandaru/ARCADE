<?php

namespace Database\Factories;

use App\Models\Client;
use App\Models\Document;
use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Document>
 */
class DocumentFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'client_id' => Client::factory(),
            'project_id' => Project::factory(),
            'category' => $this->faker->randomElement(['Contracts', 'Proposals', 'Project Docs', 'Company Docs']),
            'title' => $this->faker->sentence(3),
            'file_path' => 'documents/sample.pdf',
            'notes' => $this->faker->sentence(),
        ];
    }
}
