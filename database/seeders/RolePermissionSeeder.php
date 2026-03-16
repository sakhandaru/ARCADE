<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $allPermissions = Permission::pluck('id')->all();

        $superAdmin = Role::where('name', 'super_admin')->first();
        $coreTeam = Role::where('name', 'core_team')->first();

        if ($superAdmin) {
            $superAdmin->permissions()->sync($allPermissions);
        }

        if ($coreTeam) {
            $coreTeam->permissions()->sync($allPermissions);
        }
    }
}
