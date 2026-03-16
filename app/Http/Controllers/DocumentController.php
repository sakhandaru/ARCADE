<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Document;
use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DocumentController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Dashboard/Documents/Index', [
            'documents' => Document::with(['client', 'project'])->latest()->get(),
            'clients' => Client::orderBy('company_name')->get(['id', 'company_name']),
            'projects' => Project::orderBy('name')->get(['id', 'name']),
            'categories' => ['Contracts', 'Proposals', 'Project Docs', 'Company Docs'],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string',
            'client_id' => 'nullable|exists:clients,id',
            'project_id' => 'nullable|exists:projects,id',
            'notes' => 'nullable|string',
        ]);

        Document::create($validated);

        return redirect()->route('admin.documents')->with('success', 'Document created successfully.');
    }

    public function update(Request $request, Document $document): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|string',
            'client_id' => 'nullable|exists:clients,id',
            'project_id' => 'nullable|exists:projects,id',
            'notes' => 'nullable|string',
        ]);

        $document->update($validated);

        return redirect()->route('admin.documents')->with('success', 'Document updated successfully.');
    }

    public function destroy(Document $document): RedirectResponse
    {
        $document->delete();

        return redirect()->route('admin.documents')->with('success', 'Document deleted successfully.');
    }
}
