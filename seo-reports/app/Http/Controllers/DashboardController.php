<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Report;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        if ($user->isClient()) {
            return $this->clientDashboard();
        }

        return $this->managerDashboard();
    }

    private function managerDashboard()
    {
        $user = auth()->user();
        
        $clients = $user->managedClients()
            ->with(['reports' => function($query) {
                $query->latest('period')->limit(1);
            }])
            ->withCount('reports')
            ->get();

        $recentReports = $user->reports()
            ->with('client')
            ->latest('created_at')
            ->limit(5)
            ->get();

        $stats = [
            'total_clients' => $clients->count(),
            'active_clients' => $clients->where('is_active', true)->count(),
            'total_reports' => $user->reports()->count(),
            'published_reports' => $user->reports()->where('status', 'published')->count(),
        ];

        return Inertia::render('Dashboard/Manager', [
            'clients' => $clients,
            'recentReports' => $recentReports,
            'stats' => $stats
        ]);
    }

    private function clientDashboard()
    {
        $user = auth()->user();
        $client = $user->client;

        if (!$client) {
            return Inertia::render('Dashboard/Client', [
                'message' => 'No tienes un cliente asignado. Contacta con tu agencia SEO para obtener acceso a tus reportes.'
            ]);
        }

        $reports = $client->reports()
            ->where('is_visible', true)
            ->where('status', 'published')
            ->with(['keywords', 'ga4Data.channels', 'workPlanItems'])
            ->latest('period')
            ->get();

        $latestReport = $reports->first();

        return Inertia::render('Dashboard/Client', [
            'client' => $client,
            'reports' => $reports,
            'latestReport' => $latestReport,
            'monthlySummary' => $latestReport?->monthly_summary
        ]);
    }
}