<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = Role::all();

        foreach ($roles as $role) {
            User::factory()->create([
                'name' => 'Mock '.Str::title(str_replace('_', ' ', $role->name)),
                'email' => $role->name.'@arcade.test',
                'password' => Hash::make('password'),
                'role_id' => $role->id,
                'status' => 'active',
            ]);
        }
    }
}
