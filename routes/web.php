<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index']);
Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
Route::get('/dashboard/hunters', [DashboardController::class, 'hunters'])->name('dashboard.hunters');
Route::get('/dashboard/invoices', [DashboardController::class, 'finance'])->name('dashboard.finance');
Route::get('/dashboard/sops', [DashboardController::class, 'sops'])->name('dashboard.sops');
