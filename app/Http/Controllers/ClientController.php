<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreClientRequest;
use App\Models\Client;
use Inertia\Inertia;
use Inertia\Response;

class ClientController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Dashboard/Clients/Index', [
            'clients' => Client::latest()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Dashboard/Clients/Create');
    }

    public function show(Client $client): Response
    {
        return Inertia::render('Dashboard/Clients/Show', [
            'client' => $client->load('projects'),
        ]);
    }

    public function store(StoreClientRequest $request)
    {
        Client::create($request->validated());

        return redirect()->route('admin.clients')->with('success', 'Client created successfully.');
    }

    public function update(StoreClientRequest $request, Client $client)
    {
        $client->update($request->validated());

        return redirect()->route('admin.clients')->with('success', 'Client updated successfully.');
    }

    public function destroy(Client $client)
    {
        $client->delete();

        return redirect()->route('admin.clients')->with('success', 'Client deleted successfully.');
    }
}
