<?php

namespace Database\Factories;

use App\Models\KnowledgeArticle;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<KnowledgeArticle>
 */
class KnowledgeArticleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'category' => $this->faker->randomElement(['Engineering', 'Deployment', 'Security', 'Architecture', 'Troubleshooting']),
            'title' => $this->faker->sentence(),
            'content' => $this->faker->paragraphs(5, true),
        ];
    }
}
