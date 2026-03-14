<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Project;
use App\Models\Role;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Dashboard/Index', [
            'stats' => [
                ['name' => 'Active Projects', 'value' => Project::where('status', 'active')->count(), 'change' => 'Total: '.Project::count()],
                ['name' => 'Hunters Pool', 'value' => Role::where('name', 'hunter')->first()?->users()->count() ?? 0, 'change' => 'Verified'],
                ['name' => 'Database Sync', 'value' => User::count() + Client::count() + Project::count(), 'change' => 'Records'],
                ['name' => 'System Status', 'value' => 'ONLINE', 'change' => 'Stable'],
            ],
        ]);
    }

    public function hunters(): Response
    {
        $hunterRole = Role::where('name', 'hunter')->first();

        return Inertia::render('Dashboard/Hunters/Index', [
            'hunters' => $hunterRole ? $hunterRole->users()->with('role')->get()->map(fn ($user) => [
                'id' => $user->id,
                'name' => $user->name,
                'company' => 'Freelance / External',
                'status' => 'hunter',
                'value' => 'N/A',
                'source' => 'System',
            ]) : [],
        ]);
    }

    public function finance(): Response
    {
        return Inertia::render('Dashboard/Finance/Index', [
            'invoices' => [],
        ]);
    }

    public function payroll(): Response
    {
        return Inertia::render('Dashboard/Payroll/Index', [
            'payrolls' => [],
        ]);
    }

    public function sops(): Response
    {
        return Inertia::render('Dashboard/Sops/Index', [
            'sops' => [],
        ]);
    }
}
