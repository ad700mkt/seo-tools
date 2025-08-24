<?php

namespace App\Services;

use App\Models\Report;
use App\Models\Keyword;
use App\Models\Ga4Data;
use App\Models\Ga4Channel;
use App\Models\WorkPlanItem;
use Illuminate\Support\Facades\Log;

class ReportProcessingService
{
    public function processReport(Report $report): void
    {
        try {
            $report->update(['status' => 'processing']);

            // Process Excel file (keywords)
            $this->processKeywords($report);

            // Process GA4 data
            $this->processGa4Data($report);

            // Generate work plan
            $this->generateWorkPlan($report);

            $report->update([
                'status' => 'completed',
                'processing_log' => array_merge($report->processing_log ?? [], [
                    'completed_at' => now()->toISOString(),
                    'message' => 'Reporte procesado exitosamente'
                ])
            ]);

        } catch (\Exception $e) {
            Log::error('Error processing report: ' . $e->getMessage());
            
            $report->update([
                'status' => 'draft',
                'processing_log' => array_merge($report->processing_log ?? [], [
                    'error_at' => now()->toISOString(),
                    'error' => $e->getMessage()
                ])
            ]);
        }
    }

    private function processKeywords(Report $report): void
    {
        // Simulate processing Excel file with real SEO keywords
        $keywordsData = [
            [
                'keyword' => 'mejor agencia seo madrid',
                'url' => 'https://agenciaseo.es/madrid',
                'current_position' => 2,
                'previous_position' => 4,
                'search_volume' => 2400,
                'category' => 'Commercial',
                'intent' => 'Commercial',
                'country' => 'ES',
                'difficulty' => 68,
                'cpc' => 4.50
            ],
            [
                'keyword' => 'agencia seo barcelona',
                'url' => 'https://agenciaseo.es/barcelona',
                'current_position' => 4,
                'previous_position' => 7,
                'search_volume' => 1900,
                'category' => 'Commercial',
                'intent' => 'Commercial',
                'country' => 'ES',
                'difficulty' => 72,
                'cpc' => 5.20
            ],
            [
                'keyword' => 'consultor seo freelance',
                'url' => 'https://agenciaseo.es/consultor',
                'current_position' => 6,
                'previous_position' => 10,
                'search_volume' => 1200,
                'category' => 'Service',
                'intent' => 'Commercial',
                'country' => 'ES',
                'difficulty' => 45,
                'cpc' => 3.80
            ],
            [
                'keyword' => 'posicionamiento web google',
                'url' => 'https://agenciaseo.es/posicionamiento',
                'current_position' => 12,
                'previous_position' => 16,
                'search_volume' => 3600,
                'category' => 'Service',
                'intent' => 'Informational',
                'country' => 'ES',
                'difficulty' => 78,
                'cpc' => 4.10
            ],
            [
                'keyword' => 'auditoria seo gratis',
                'url' => 'https://agenciaseo.es/auditoria',
                'current_position' => 1,
                'previous_position' => 3,
                'search_volume' => 890,
                'category' => 'Lead Magnet',
                'intent' => 'Commercial',
                'country' => 'ES',
                'difficulty' => 35,
                'cpc' => 2.90
            ]
        ];

        foreach ($keywordsData as $keywordData) {
            Keyword::create([
                'report_id' => $report->id,
                'keyword' => $keywordData['keyword'],
                'url' => $keywordData['url'],
                'current_position' => $keywordData['current_position'],
                'previous_position' => $keywordData['previous_position'],
                'search_volume' => $keywordData['search_volume'],
                'category' => $keywordData['category'],
                'intent' => $keywordData['intent'],
                'country' => $keywordData['country'],
                'position_change' => $keywordData['previous_position'] - $keywordData['current_position'],
                'difficulty' => $keywordData['difficulty'],
                'cpc' => $keywordData['cpc'],
            ]);
        }
    }

    private function processGa4Data(Report $report): void
    {
        // Create GA4 data
        $ga4Data = Ga4Data::create([
            'report_id' => $report->id,
            'sessions' => 18456,
            'users' => 12834,
            'pageviews' => 45678,
            'avg_engagement_time' => 142,
            'conversions' => 234,
            'conversion_rate' => 1.27,
            'revenue' => 45670.00,
            'leads' => 89,
        ]);

        // Create channel data
        $channelsData = [
            ['channel' => 'Organic Search', 'sessions' => 8234, 'users' => 6123, 'conversions' => 98, 'percentage' => 44.6],
            ['channel' => 'Paid Search', 'sessions' => 4567, 'users' => 3456, 'conversions' => 76, 'percentage' => 24.7],
            ['channel' => 'Direct', 'sessions' => 3456, 'users' => 2345, 'conversions' => 45, 'percentage' => 18.7],
            ['channel' => 'Social', 'sessions' => 1234, 'users' => 890, 'conversions' => 12, 'percentage' => 6.7],
            ['channel' => 'Email', 'sessions' => 965, 'users' => 678, 'conversions' => 3, 'percentage' => 5.2],
        ];

        foreach ($channelsData as $channelData) {
            Ga4Channel::create([
                'ga4_data_id' => $ga4Data->id,
                ...$channelData
            ]);
        }
    }

    private function generateWorkPlan(Report $report): void
    {
        $workPlanItems = [
            [
                'task' => 'Optimizar landing page principal para keywords comerciales',
                'type' => 'technical',
                'status' => 'pending',
                'responsible' => 'SEO Manager',
                'impact' => 'high',
                'effort' => 'medium',
                'start_date' => now()->format('Y-m-d'),
                'due_date' => now()->addDays(30)->format('Y-m-d'),
                'notes' => 'Mejorar Core Web Vitals y schema markup para keywords comerciales',
                'related_keywords' => ['mejor agencia seo madrid', 'agencia seo barcelona'],
            ],
            [
                'task' => 'Crear contenido optimizado para keywords informacionales',
                'type' => 'content',
                'status' => 'pending',
                'responsible' => 'Content Manager',
                'impact' => 'high',
                'effort' => 'high',
                'start_date' => now()->addDays(7)->format('Y-m-d'),
                'due_date' => now()->addDays(45)->format('Y-m-d'),
                'notes' => 'Desarrollar artículos de 3000+ palabras para captar tráfico informacional',
                'related_keywords' => ['posicionamiento web google'],
            ],
            [
                'task' => 'Campaña de link building para autoridad de dominio',
                'type' => 'links',
                'status' => 'in-progress',
                'responsible' => 'Link Builder',
                'impact' => 'high',
                'effort' => 'high',
                'start_date' => now()->subDays(15)->format('Y-m-d'),
                'due_date' => now()->addDays(60)->format('Y-m-d'),
                'notes' => 'Conseguir 20 enlaces DR50+ de sitios relevantes del sector',
                'related_keywords' => ['consultor seo freelance'],
            ]
        ];

        foreach ($workPlanItems as $item) {
            WorkPlanItem::create([
                'report_id' => $report->id,
                ...$item
            ]);
        }
    }
}