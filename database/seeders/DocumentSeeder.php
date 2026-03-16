<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\Document;
use App\Models\Project;
use Illuminate\Database\Seeder;

class DocumentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $client = Client::first();
        $project = Project::first();

        Document::firstOrCreate(
            ['title' => 'Master Service Agreement'],
            [
                'category' => 'Contracts',
                'client_id' => $client?->id,
                'project_id' => $project?->id,
                'notes' => 'Primary contract for ongoing engagements.',
            ]
        );

        Document::firstOrCreate(
            ['title' => 'Project Scope Proposal'],
            [
                'category' => 'Proposals',
                'client_id' => $client?->id,
                'project_id' => $project?->id,
                'notes' => 'Initial scope and milestone breakdown.',
            ]
        );
    }
}
