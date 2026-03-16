<?php

namespace Database\Factories;

use App\Models\SOP;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<SOP>
 */
class SOPFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = $this->faker->sentence(4);
        return [
            'author_id' => User::factory(),
            'title' => $title,
            'slug' => Str::slug($title) . '-' . Str::random(5),
            'category' => $this->faker->randomElement(['Operational', 'Technical', 'Security', 'Administrative']),
            'content' => $this->faker->paragraph(),
            'version' => $this->faker->numberBetween(1, 5),
        ];
    }
}
