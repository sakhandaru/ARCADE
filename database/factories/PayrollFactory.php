<?php

namespace Database\Factories;

use App\Models\Payroll;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Payroll>
 */
class PayrollFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $basic = $this->faker->randomFloat(2, 4000, 7000);
        $bonus = $this->faker->randomFloat(2, 0, 1000);
        $deductions = $this->faker->randomFloat(2, 0, 500);

        return [
            'user_id' => User::factory(),
            'month' => $this->faker->numberBetween(1, 12),
            'year' => (int) date('Y'),
            'basic_salary' => $basic,
            'bonus' => $bonus,
            'deductions' => $deductions,
            'total_amount' => $basic + $bonus - $deductions,
            'status' => $this->faker->randomElement(['pending', 'processed', 'paid']),
            'paid_at' => $this->faker->optional(0.7)->dateTimeBetween('-1 month', 'now'),
        ];
    }
}
