<?php

use App\Http\Controllers\Admin\AdministrationController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Dev\MockAuthController;
use App\Http\Controllers\DocumentController;
use App\Http\Controllers\GitHubWebhookController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\KnowledgeController;
use App\Http\Controllers\MilestoneController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\RepositoryController;
use App\Http\Controllers\TaskBoardController;
use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', [HomeController::class, 'about'])->name('about');
Route::get('/growth-compass', [HomeController::class, 'growthCompass'])->name('growth-compass');
Route::get('/portfolio', [HomeController::class, 'portfolio'])->name('portfolio');
Route::get('/articles', [HomeController::class, 'articles'])->name('articles');
Route::get('/contact', [HomeController::class, 'contact'])->name('contact');

Route::middleware('auth')->group(function () {
    Route::redirect('/dashboard', '/admin');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::prefix('admin')->middleware('role:super_admin,core_team,project_manager,developer')->group(function () {
        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');
        Route::get('/tasks', [TaskBoardController::class, 'index'])->name('admin.tasks');
        Route::get('/repositories', [RepositoryController::class, 'index'])->name('admin.repositories');
        Route::get('/documents', [DocumentController::class, 'index'])->name('admin.documents');
        Route::post('/documents', [DocumentController::class, 'store'])->name('admin.documents.store');
        Route::get('/knowledge', [KnowledgeController::class, 'index'])->name('admin.knowledge');
        Route::post('/knowledge', [KnowledgeController::class, 'store'])->name('admin.knowledge.store');
        Route::get('/analytics', fn () => redirect('/admin'))->name('admin.analytics');

        // Clients CRUD
        Route::get('/clients', [ClientController::class, 'index'])->name('admin.clients');
        Route::get('/clients/create', [ClientController::class, 'create'])->name('admin.clients.create');
        Route::get('/clients/{client}', [ClientController::class, 'show'])->name('admin.clients.show');
        Route::post('/clients', [ClientController::class, 'store'])->name('admin.clients.store');

        // Projects CRUD
        Route::get('/projects', [ProjectController::class, 'index'])->name('admin.projects');
        Route::get('/projects/create', [ProjectController::class, 'create'])->name('admin.projects.create');
        Route::post('/projects', [ProjectController::class, 'store'])->name('admin.projects.store');
        Route::get('/projects/{project}', [ProjectController::class, 'show'])->name('admin.projects.show');
        Route::get('/projects/{project}/tasks', [ProjectController::class, 'tasks'])->name('admin.projects.tasks');
        Route::get('/projects/{project}/team', [ProjectController::class, 'team'])->name('admin.projects.team');
        Route::get('/projects/{project}/repository', [ProjectController::class, 'repository'])->name('admin.projects.repository');
        Route::get('/projects/{project}/documents', [ProjectController::class, 'documents'])->name('admin.projects.documents');
        Route::get('/projects/{project}/milestones', [ProjectController::class, 'milestones'])->name('admin.projects.milestones');
        Route::get('/projects/{project}/activity', [ProjectController::class, 'activity'])->name('admin.projects.activity');
        Route::get('/projects/{project}/kanban', [ProjectController::class, 'kanban'])->name('admin.projects.kanban');
        Route::post('/projects/{project}/members', [ProjectController::class, 'storeMember'])->name('admin.projects.members.store');
        Route::delete('/projects/{project}/members/{user}', [ProjectController::class, 'destroyMember'])->name('admin.projects.members.destroy');
        Route::patch('/projects/{project}/tasks/{task}/status', [ProjectController::class, 'updateTaskStatus'])->name('admin.projects.tasks.update-status');
        Route::post('/projects/{project}/tasks', [TaskController::class, 'store'])->name('admin.projects.tasks.store');
        Route::patch('/tasks/{task}', [TaskController::class, 'update'])->name('admin.tasks.update');
        Route::delete('/tasks/{task}', [TaskController::class, 'destroy'])->name('admin.tasks.delete');

        // Milestones
        Route::post('/projects/{project}/milestones', [MilestoneController::class, 'store'])->name('admin.projects.milestones.store');
        Route::put('/projects/{project}/milestones/{milestone}', [MilestoneController::class, 'update'])->name('admin.projects.milestones.update');
        Route::delete('/projects/{project}/milestones/{milestone}', [MilestoneController::class, 'destroy'])->name('admin.projects.milestones.delete');

        Route::get('/hunters', [DashboardController::class, 'hunters'])->name('admin.hunters');
        Route::post('/hunters', [DashboardController::class, 'storeHunter'])->name('admin.hunters.store');
        Route::patch('/hunters/{hunter}', [DashboardController::class, 'updateHunter'])->name('admin.hunters.update');
        Route::delete('/hunters/{hunter}', [DashboardController::class, 'destroyHunter'])->name('admin.hunters.delete');
        Route::get('/invoices', [DashboardController::class, 'finance'])->name('admin.finance');
        Route::post('/invoices', [DashboardController::class, 'storeInvoice'])->name('admin.finance.store');
        Route::patch('/invoices/{invoice}', [DashboardController::class, 'updateInvoice'])->name('admin.finance.update');
        Route::delete('/invoices/{invoice}', [DashboardController::class, 'destroyInvoice'])->name('admin.finance.delete');
        Route::get('/payroll', [DashboardController::class, 'payroll'])->name('admin.payroll');
        Route::get('/sops', [DashboardController::class, 'sops'])->name('admin.sops');
        Route::post('/sops', [DashboardController::class, 'storeSop'])->name('admin.sops.store');
        Route::patch('/sops/{sop}', [DashboardController::class, 'updateSop'])->name('admin.sops.update');
        Route::delete('/sops/{sop}', [DashboardController::class, 'destroySop'])->name('admin.sops.delete');

        // Administration
        Route::get('/users', [AdministrationController::class, 'users'])->name('admin.users');
        Route::post('/users', [AdministrationController::class, 'storeUser'])->name('admin.users.store');
        Route::patch('/users/{user}/role', [AdministrationController::class, 'updateUserRole'])->name('admin.users.update-role');

        Route::get('/roles', [AdministrationController::class, 'roles'])->name('admin.roles');
        Route::post('/roles', [AdministrationController::class, 'storeRole'])->name('admin.roles.store');
        Route::put('/roles/{role}/permissions', [AdministrationController::class, 'updateRolePermissions'])->name('admin.roles.update-permissions');

        Route::get('/permissions', [AdministrationController::class, 'permissions'])->name('admin.permissions');
        Route::post('/permissions', [AdministrationController::class, 'storePermission'])->name('admin.permissions.store');
    });
});

Route::prefix('dev')->group(function () {
    Route::post('/mock-auth/switch', [MockAuthController::class, 'switch'])->name('dev.mock-auth.switch');
    Route::get('/mock-auth/logout', [MockAuthController::class, 'logout'])->name('dev.mock-auth.logout');
});

// Git Webhooks
Route::post('/webhooks/github', [GitHubWebhookController::class, 'handle'])->name('webhooks.github');

require __DIR__.'/auth.php';
