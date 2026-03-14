<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Welcome');
    }

    public function about(): Response
    {
        return Inertia::render('Public/About');
    }

    public function growthCompass(): Response
    {
        return Inertia::render('Public/GrowthCompass');
    }

    public function portfolio(): Response
    {
        return Inertia::render('Public/Portfolio');
    }

    public function articles(): Response
    {
        return Inertia::render('Public/Articles');
    }

    public function contact(): Response
    {
        return Inertia::render('Public/Contact');
    }
}
