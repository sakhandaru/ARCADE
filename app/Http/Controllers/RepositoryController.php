<?php

namespace App\Http\Controllers;

use App\Models\Repository;
use Inertia\Inertia;
use Inertia\Response;

class RepositoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Dashboard/Repositories/Index', [
            'repositories' => Repository::with([
                'project.client',
                'commits' => fn ($q) => $q->latest('date')->limit(1),
                'pullRequests' => fn ($q) => $q->latest()->limit(1),
            ])
                ->withCount(['commits', 'pullRequests'])
                ->latest()
                ->get(),
        ]);
    }
}
