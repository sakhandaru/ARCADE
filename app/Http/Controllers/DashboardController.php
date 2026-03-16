<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Commit;
use App\Models\Hunter;
use App\Models\Invoice;
use App\Models\KnowledgeArticle;
use App\Models\Permission;
use App\Models\Project;
use App\Models\PullRequest;
use App\Models\Repository;
use App\Models\Role;
use App\Models\SOP;
use App\Models\Task;
use App\Models\TaskActivity;
use App\Models\User;
use App\Models\Document;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $tasksToday = Task::whereDate('created_at', today())->count();
        $openPullRequests = PullRequest::where('status', 'open')->count();
        $recentCommits = Commit::whereDate('date', '>=', now()->subDays(7))->count();
        $deadlines = Task::whereNotNull('deadline')->where('deadline', '>=', today())->count();
        $hunterActivity = TaskActivity::where('type', 'git_sync')->whereDate('created_at', '>=', now()->subDays(7))->count();
        $projectsTotal = Project::count();
        $tasksTotal = Task::count();
        $tasksDone = Task::where('status', 'done')->count();
        $completionRate = $tasksTotal > 0 ? round(($tasksDone / $tasksTotal) * 100) : 0;
        $avgTasksPerProject = $projectsTotal > 0 ? round($tasksTotal / $projectsTotal, 1) : 0;

        return Inertia::render('Dashboard/Index', [
            'stats' => [
                ['name' => 'Active Projects', 'value' => Project::where('status', 'active')->count(), 'change' => 'Total: '.Project::count()],
                ['name' => 'Hunters Pool', 'value' => Role::where('name', 'hunter')->first()?->users()->count() ?? 0, 'change' => 'Verified'],
                ['name' => 'Database Sync', 'value' => User::count() + Client::count() + Project::count(), 'change' => 'Records'],
                ['name' => 'System Status', 'value' => 'ONLINE', 'change' => 'Stable'],
            ],
            'activity' => [
                'tasksToday' => $tasksToday,
                'openPullRequests' => $openPullRequests,
                'recentCommits' => $recentCommits,
                'deadlines' => $deadlines,
                'hunterActivity' => $hunterActivity,
            ],
            'analytics' => [
                'projectsTotal' => $projectsTotal,
                'projectsActive' => Project::where('status', 'active')->count(),
                'tasksTotal' => $tasksTotal,
                'completionRate' => $completionRate,
                'avgTasksPerProject' => $avgTasksPerProject,
                'openPullRequests' => $openPullRequests,
            ],
            'projectActivity' => Project::withCount(['tasks', 'milestones'])
                ->latest()
                ->limit(5)
                ->get(['id', 'name', 'status']),
            'moduleSummary' => [
                ['name' => 'Clients', 'value' => Client::count(), 'href' => '/admin/clients', 'meta' => 'Manage accounts'],
                ['name' => 'Projects', 'value' => $projectsTotal, 'href' => '/admin/projects', 'meta' => 'Active & backlog'],
                ['name' => 'Tasks', 'value' => $tasksTotal, 'href' => '/admin/tasks', 'meta' => 'Board & queue'],
                ['name' => 'Hunters', 'value' => Hunter::count(), 'href' => '/admin/hunters', 'meta' => 'Talent CRM'],
                ['name' => 'Invoices', 'value' => Invoice::count(), 'href' => '/admin/invoices', 'meta' => 'Finance ops'],
                ['name' => 'Repositories', 'value' => Repository::count(), 'href' => '/admin/repositories', 'meta' => 'Codebases'],
                ['name' => 'Documents', 'value' => Document::count(), 'href' => '/admin/documents', 'meta' => 'Tech docs'],
                ['name' => 'Knowledge', 'value' => KnowledgeArticle::count(), 'href' => '/admin/knowledge', 'meta' => 'Guides & articles'],
                ['name' => 'SOPs', 'value' => SOP::count(), 'href' => '/admin/sops', 'meta' => 'Procedures'],
                ['name' => 'Users', 'value' => User::count(), 'href' => '/admin/users', 'meta' => 'Access control'],
                ['name' => 'Roles', 'value' => Role::count(), 'href' => '/admin/roles', 'meta' => 'Org permissions'],
                ['name' => 'Permissions', 'value' => Permission::count(), 'href' => '/admin/permissions', 'meta' => 'Policy matrix'],
            ],
        ]);
    }

    public function hunters(): Response
    {
        return Inertia::render('Dashboard/Hunters/Index', [
            'hunters' => Hunter::latest()->get([
                'id',
                'name',
                'email',
                'company',
                'source',
                'github_profile',
                'portfolio_url',
                'status',
                'notes',
                'user_id',
            ]),
        ]);
    }

    public function storeHunter(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users,email',
            'company' => 'nullable|string|max:255',
            'source' => 'nullable|string|max:255',
            'status' => 'required|in:candidate,approved,active,blacklisted',
            'github_profile' => 'nullable|string|max:255',
            'portfolio_url' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        $hunterRole = Role::where('name', 'hunter')->first();

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make('password'),
            'role_id' => $hunterRole?->id,
            'status' => 'active',
        ]);

        Hunter::create([
            'user_id' => $user->id,
            'name' => $validated['name'],
            'email' => $validated['email'],
            'company' => $validated['company'] ?? null,
            'source' => $validated['source'] ?? 'website',
            'status' => $validated['status'],
            'github_profile' => $validated['github_profile'] ?? null,
            'portfolio_url' => $validated['portfolio_url'] ?? null,
            'notes' => $validated['notes'] ?? null,
        ]);

        return back()->with('success', 'Hunter created.');
    }

    public function updateHunter(Request $request, Hunter $hunter)
    {
        $validated = $request->validate([
            'name' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255|unique:users,email,'.$hunter->user_id,
            'company' => 'nullable|string|max:255',
            'source' => 'nullable|string|max:255',
            'status' => 'required|in:candidate,approved,active,blacklisted',
            'github_profile' => 'nullable|string|max:255',
            'portfolio_url' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        $hunter->update([
            'name' => $validated['name'] ?? $hunter->name,
            'email' => $validated['email'] ?? $hunter->email,
            'company' => $validated['company'] ?? $hunter->company,
            'source' => $validated['source'] ?? $hunter->source,
            'status' => $validated['status'],
            'github_profile' => $validated['github_profile'] ?? $hunter->github_profile,
            'portfolio_url' => $validated['portfolio_url'] ?? $hunter->portfolio_url,
            'notes' => $validated['notes'] ?? $hunter->notes,
        ]);

        if ($hunter->user) {
            $hunter->user->update([
                'name' => $validated['name'] ?? $hunter->user->name,
                'email' => $validated['email'] ?? $hunter->user->email,
            ]);
        }

        return back()->with('success', 'Hunter updated.');
    }

    public function destroyHunter(Hunter $hunter)
    {
        $hunter->delete();

        return back()->with('success', 'Hunter deleted.');
    }

    public function finance(): Response
    {
        return Inertia::render('Dashboard/Finance/Index', [
            'invoices' => Invoice::with('hunter')->latest()->get(),
            'hunters' => Hunter::orderBy('name')->get(['id', 'name', 'email']),
        ]);
    }

    public function storeInvoice(Request $request)
    {
        $validated = $request->validate([
            'hunter_id' => 'required|uuid|exists:hunters,id',
            'invoice_number' => 'required|string|max:255|unique:invoices,invoice_number',
            'amount' => 'required|numeric|min:0',
            'status' => 'required|in:draft,sent,paid,overdue',
            'due_date' => 'required|date',
            'description' => 'nullable|string',
        ]);

        Invoice::create($validated);

        return back()->with('success', 'Invoice created.');
    }

    public function updateInvoice(Request $request, Invoice $invoice)
    {
        $validated = $request->validate([
            'hunter_id' => 'required|uuid|exists:hunters,id',
            'invoice_number' => 'required|string|max:255|unique:invoices,invoice_number,'.$invoice->id,
            'amount' => 'required|numeric|min:0',
            'status' => 'required|in:draft,sent,paid,overdue',
            'due_date' => 'required|date',
            'description' => 'nullable|string',
        ]);

        $invoice->update($validated);

        return back()->with('success', 'Invoice updated.');
    }

    public function destroyInvoice(Invoice $invoice)
    {
        $invoice->delete();

        return back()->with('success', 'Invoice deleted.');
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
            'sops' => SOP::latest()->get(),
            'categories' => ['general', 'engineering', 'delivery', 'security', 'operations'],
        ]);
    }

    public function storeSop(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $baseSlug = Str::slug($validated['title']);
        $slug = $baseSlug;
        $i = 1;
        while (SOP::where('slug', $slug)->exists()) {
            $slug = $baseSlug.'-'.$i++;
        }

        SOP::create([
            'title' => $validated['title'],
            'slug' => $slug,
            'category' => $validated['category'],
            'content' => $validated['content'],
            'version' => 1,
            'author_id' => Auth::id(),
        ]);

        return back()->with('success', 'SOP created.');
    }

    public function updateSop(Request $request, SOP $sop)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $sop->update($validated);

        return back()->with('success', 'SOP updated.');
    }

    public function destroySop(SOP $sop)
    {
        $sop->delete();

        return back()->with('success', 'SOP deleted.');
    }
}
