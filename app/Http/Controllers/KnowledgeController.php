<?php

namespace App\Http\Controllers;

use App\Models\KnowledgeArticle;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class KnowledgeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Dashboard/Knowledge/Index', [
            'articles' => KnowledgeArticle::latest()->get(),
            'categories' => ['Engineering', 'Deployment', 'Security', 'Architecture', 'Troubleshooting'],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required|string',
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        KnowledgeArticle::create($validated);

        return redirect()->route('admin.knowledge')->with('success', 'Article created successfully.');
    }

    public function update(Request $request, KnowledgeArticle $knowledge)
    {
        $validated = $request->validate([
            'category' => 'required|string',
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $knowledge->update($validated);

        return redirect()->route('admin.knowledge')->with('success', 'Article updated successfully.');
    }

    public function destroy(KnowledgeArticle $knowledge)
    {
        $knowledge->delete();

        return redirect()->route('admin.knowledge')->with('success', 'Article deleted successfully.');
    }
}
