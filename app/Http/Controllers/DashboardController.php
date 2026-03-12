<?php

namespace App\Http\Controllers;

use App\Models\Hunter;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Dashboard/Index', [
            'stats' => [
                ['name' => 'Active Leads', 'value' => '24', 'change' => '+12%'],
                ['name' => 'Pending Invoices', 'value' => 'Rp 45.0M', 'change' => '+5%'],
                ['name' => 'Revenue (MTD)', 'value' => 'Rp 128.5M', 'change' => '+18%'],
                ['name' => 'Team Growth', 'value' => '86%', 'change' => '+2%'],
            ]
        ]);
    }

    public function hunters(): Response
    {
        return Inertia::render('Dashboard/Hunters/Index', [
            'hunters' => [
                ['id' => 1, 'name' => 'Budi Santoso', 'company' => 'Tekno Maju', 'status' => 'hot', 'value' => 'Rp 25.0M', 'source' => 'Website'],
                ['id' => 2, 'name' => 'Anita Wijaya', 'company' => 'Cipta Creative', 'status' => 'lead', 'value' => 'Rp 10.0M', 'source' => 'Referral'],
                ['id' => 3, 'name' => 'David Chen', 'company' => 'Global Solutions', 'status' => 'project', 'value' => 'Rp 150.0M', 'source' => 'LinkedIn'],
                ['id' => 4, 'name' => 'Siti Aminah', 'company' => 'UMKM Berdaya', 'status' => 'lost', 'value' => 'Rp 5.0M', 'source' => 'Ads'],
            ]
        ]);
    }

    public function finance(): Response
    {
        return Inertia::render('Dashboard/Finance/Index', [
            'invoices' => [
                ['id' => 1, 'number' => 'INV-2026-001', 'client' => 'Tekno Maju', 'amount' => 'Rp 12,500,000', 'status' => 'paid', 'due' => 'Mar 25, 2026'],
                ['id' => 2, 'number' => 'INV-2026-002', 'client' => 'Cipta Creative', 'amount' => 'Rp 8,000,000', 'status' => 'sent', 'due' => 'Apr 02, 2026'],
                ['id' => 3, 'number' => 'INV-2026-003', 'client' => 'Global Solutions', 'amount' => 'Rp 45,000,000', 'status' => 'overdue', 'due' => 'Mar 01, 2026'],
            ]
        ]);
    }

    public function sops(): Response
    {
        return Inertia::render('Dashboard/Sops/Index', [
            'sops' => [
                ['id' => 1, 'title' => 'Client Onboarding Workflow', 'category' => 'Hunters', 'version' => 'v2.1', 'updated_at' => '2 days ago'],
                ['id' => 2, 'title' => 'Invoice Generation Guide', 'category' => 'Finance', 'version' => 'v1.0', 'updated_at' => '1 week ago'],
                ['id' => 3, 'title' => 'Brand Identity Guidelines', 'category' => 'Marketing', 'version' => 'v3.5', 'updated_at' => '1 month ago'],
            ]
        ]);
    }
}
