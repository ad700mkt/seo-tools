<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Report;
use App\Services\ReportProcessingService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function __construct(
        private ReportProcessingService $reportService
    ) {}

    public function index()
    {
        $reports = auth()->user()->reports()
            ->with(['client', 'keywords', 'ga4Data'])
            ->latest('period')
            ->paginate(10);

        return Inertia::render('Reports/Index', [
            'reports' => $reports
        ]);
    }

    public function create(Client $client)
    {
        $this->authorize('view', $client);

        return Inertia::render('Reports/Create', [
            'client' => $client
        ]);
    }

    public function store(Request $request, Client $client)
    {
        $this->authorize('view', $client);

        $validated = $request->validate([
            'period' => 'required|string|regex:/^\d{4}-\d{2}$/',
            'title' => 'required|string|max:255',
            'excel_file' => 'required|file|mimes:xlsx,xls|max:10240',
            'ga4_engagement_file' => 'required|file|mimes:csv,pdf|max:5120',
            'ga4_reports_file' => 'required|file|mimes:csv,pdf|max:5120',
        ]);

        // Check if report already exists for this period
        if ($client->reports()->where('period', $validated['period'])->exists()) {
            return back()->withErrors(['period' => 'Ya existe un reporte para este período']);
        }

        // Store files
        $excelPath = $request->file('excel_file')->store('reports/excel', 'public');
        $ga4EngagementPath = $request->file('ga4_engagement_file')->store('reports/ga4', 'public');
        $ga4ReportsPath = $request->file('ga4_reports_file')->store('reports/ga4', 'public');

        // Create report
        $report = Report::create([
            'client_id' => $client->id,
            'manager_id' => auth()->id(),
            'period' => $validated['period'],
            'title' => $validated['title'],
            'status' => 'processing',
            'excel_file_url' => $excelPath,
            'ga4_engagement_file_url' => $ga4EngagementPath,
            'ga4_reports_file_url' => $ga4ReportsPath,
        ]);

        // Process files asynchronously
        $this->reportService->processReport($report);

        return redirect()->route('clients.show', $client)
            ->with('success', 'Reporte creado y procesándose en segundo plano');
    }

    public function show(Report $report)
    {
        $this->authorize('view', $report);

        $report->load([
            'client',
            'keywords',
            'ga4Data.channels',
            'workPlanItems'
        ]);

        return Inertia::render('Reports/Show', [
            'report' => $report,
            'monthlySummary' => $report->monthly_summary
        ]);
    }

    public function publish(Report $report)
    {
        $this->authorize('update', $report);

        $report->update([
            'status' => 'published',
            'published_at' => now(),
            'is_visible' => true
        ]);

        return back()->with('success', 'Reporte publicado exitosamente');
    }
}