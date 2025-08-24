<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\ReportController;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// Public routes
Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

// Authentication routes
Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->name('login');

Route::post('/login', function () {
    // Handle login logic here
    return redirect()->route('dashboard');
})->name('login.post');

Route::post('/logout', function () {
    auth()->logout();
    return redirect()->route('home');
})->name('logout');

// Protected routes
Route::middleware(['auth'])->group(function () {
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Clients management
    Route::resource('clients', ClientController::class);
    
    // Reports management
    Route::resource('reports', ReportController::class);
    Route::post('/reports/{report}/publish', [ReportController::class, 'publish'])->name('reports.publish');
    
    // Client-specific report creation
    Route::get('/clients/{client}/reports/create', [ReportController::class, 'create'])->name('clients.reports.create');
    Route::post('/clients/{client}/reports', [ReportController::class, 'store'])->name('clients.reports.store');
});

// API routes for AJAX requests
Route::middleware(['auth'])->prefix('api')->group(function () {
    Route::get('/clients/{client}/reports', function ($client) {
        return response()->json(['reports' => []]);
    });
    
    Route::get('/reports/{report}/data', function ($report) {
        return response()->json(['data' => []]);
    });
});