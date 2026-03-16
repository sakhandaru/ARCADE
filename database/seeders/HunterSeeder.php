<?php

namespace Database\Seeders;

use App\Models\Hunter;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class HunterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $hunterRole = Role::where('name', 'hunter')->first();

        $items = [
            ['name' => 'Raka Pratama', 'email' => 'raka.hunter@arcade.test', 'company' => 'Freelance', 'status' => 'candidate', 'rating' => 3.2, 'source' => 'website'],
            ['name' => 'Dina Fadilah', 'email' => 'dina.hunter@arcade.test', 'company' => 'Indie', 'status' => 'approved', 'rating' => 4.1, 'source' => 'referral'],
            ['name' => 'Bagas Putra', 'email' => 'bagas.hunter@arcade.test', 'company' => 'Remote', 'status' => 'active', 'rating' => 4.6, 'source' => 'ads'],
            ['name' => 'Salsa Rahma', 'email' => 'salsa.hunter@arcade.test', 'company' => 'Agency', 'status' => 'blacklisted', 'rating' => 1.8, 'source' => 'manual'],
        ];

        foreach ($items as $item) {
            $user = User::firstOrCreate(
                ['email' => $item['email']],
                [
                    'name' => $item['name'],
                    'password' => Hash::make('password'),
                    'role_id' => $hunterRole?->id,
                    'status' => 'active',
                ]
            );

            Hunter::firstOrCreate(
                ['email' => $item['email']],
                [
                    'user_id' => $user->id,
                    'name' => $item['name'],
                    'company' => $item['company'],
                    'status' => $item['status'],
                    'rating' => $item['rating'],
                    'source' => $item['source'],
                ]
            );
        }
    }
}
