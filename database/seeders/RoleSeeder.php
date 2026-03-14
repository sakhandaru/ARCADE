<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = [
            ['name' => 'super_admin'],
            ['name' => 'core_team'],
            ['name' => 'project_manager'],
            ['name' => 'developer'],
            ['name' => 'hunter'],
            ['name' => 'viewer'],
        ];

        foreach ($roles as $role) {
            Role::firstOrCreate($role);
        }
    }
}
