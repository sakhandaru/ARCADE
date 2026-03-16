<?php

namespace Database\Seeders;

use App\Models\KnowledgeArticle;
use Illuminate\Database\Seeder;

class KnowledgeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        KnowledgeArticle::firstOrCreate(
            ['title' => 'Laravel Deployment Guide'],
            [
                'category' => 'Deployment',
                'content' => 'Checklist: build assets, run migrations, warm config cache, verify queues.',
            ]
        );

        KnowledgeArticle::firstOrCreate(
            ['title' => 'API Design Standard'],
            [
                'category' => 'Architecture',
                'content' => 'Use RESTful naming, keep endpoints consistent, version when breaking.',
            ]
        );
    }
}
