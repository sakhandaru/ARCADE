<?php

use App\Http\Controllers\ClientController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Dev\MockAuthController;
use App\Http\Controllers\GitHubWebhookController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\MilestoneController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index']);
Route::get('/about', [HomeController::class, 'about'])->name('about');
Route::get('/growth-compass', [HomeController::class, 'growthCompass'])->name('growth-compass');
Route::get('/portfolio', [HomeController::class, 'portfolio'])->name('portfolio');
Route::get('/articles', [HomeController::class, 'articles'])->name('articles');
Route::get('/contact', [HomeController::class, 'contact'])->name('contact');

Route::prefix('admin')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    // Clients CRUD
    Route::get('/clients', [ClientController::class, 'index'])->name('admin.clients');
    Route::get('/clients/create', [ClientController::class, 'create'])->name('admin.clients.create');
    Route::post('/clients', [ClientController::class, 'store'])->name('admin.clients.store');

    // Projects CRUD
    Route::get('/projects', [ProjectController::class, 'index'])->name('admin.projects');
    Route::get('/projects/create', [ProjectController::class, 'create'])->name('admin.projects.create');
    Route::post('/projects', [ProjectController::class, 'store'])->name('admin.projects.store');
    Route::get('/projects/{project}/kanban', [ProjectController::class, 'kanban'])->name('admin.projects.kanban');
    Route::patch('/projects/{project}/tasks/{task}/status', [ProjectController::class, 'updateTaskStatus'])->name('admin.projects.tasks.update-status');
    Route::post('/projects/{project}/tasks', [TaskController::class, 'store'])->name('admin.projects.tasks.store');

    // Milestones
    Route::post('/projects/{project}/milestones', [MilestoneController::class, 'store'])->name('admin.projects.milestones.store');
    Route::put('/projects/{project}/milestones/{milestone}', [MilestoneController::class, 'update'])->name('admin.projects.milestones.update');
    Route::delete('/projects/{project}/milestones/{milestone}', [MilestoneController::class, 'destroy'])->name('admin.projects.milestones.delete');

    Route::get('/hunters', [DashboardController::class, 'hunters'])->name('dashboard.hunters');
    Route::get('/invoices', [DashboardController::class, 'finance'])->name('dashboard.finance');
    Route::get('/payroll', [DashboardController::class, 'payroll'])->name('dashboard.payroll');
    Route::get('/sops', [DashboardController::class, 'sops'])->name('dashboard.sops');
});
Route::prefix('dev')->group(function () {
    Route::post('/mock-auth/switch', [MockAuthController::class, 'switch'])->name('dev.mock-auth.switch');
    Route::get('/mock-auth/logout', [MockAuthController::class, 'logout'])->name('dev.mock-auth.logout');
});

// Git Webhooks
Route::post('/webhooks/github', [GitHubWebhookController::class, 'handle'])->name('webhooks.github');
