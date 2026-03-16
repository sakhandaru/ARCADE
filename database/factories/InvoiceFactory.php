<?php

namespace Database\Factories;

use App\Models\Hunter;
use App\Models\Invoice;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Invoice>
 */
class InvoiceFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'hunter_id' => Hunter::factory(),
            'invoice_number' => 'INV-' . strtoupper($this->faker->unique()->bothify('??-####')),
            'amount' => $this->faker->randomFloat(2, 500, 5000),
            'status' => $this->faker->randomElement(['draft', 'sent', 'paid', 'overdue']),
            'due_date' => $this->faker->dateTimeBetween('now', '+1 month'),
            'description' => $this->faker->sentence(),
        ];
    }
}
