<?php

namespace Database\Factories;

use App\Models\Hunter;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Hunter>
 */
class HunterFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'name' => $this->faker->name(),
            'email' => $this->faker->unique()->safeEmail(),
            'phone' => $this->faker->phoneNumber(),
            'company' => $this->faker->company(),
            'source' => $this->faker->randomElement(['website', 'referral', 'ads']),
            'rating' => $this->faker->randomFloat(2, 1, 5),
            'status' => $this->faker->randomElement(['candidate', 'approved', 'active', 'blacklisted']),
            'notes' => $this->faker->sentence(),
        ];
    }
}
