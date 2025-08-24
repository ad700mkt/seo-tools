<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Client;
use App\Models\Report;
use App\Models\Keyword;
use App\Models\Ga4Data;
use App\Models\Ga4Channel;
use App\Models\WorkPlanItem;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create admin user
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@demo.com',
            'password' => Hash::make('demo123'),
            'role' => 'admin',
            'avatar' => 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
        ]);

        // Create manager user
        $manager = User::create([
            'name' => 'SEO Manager',
            'email' => 'manager@demo.com',
            'password' => Hash::make('demo123'),
            'role' => 'manager',
            'avatar' => 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
        ]);

        // Create sample client
        $client = Client::create([
            'name' => 'Ski Renting Baqueira',
            'domain' => 'https://skirent.es',
            'industry' => 'Turismo y Viajes',
            'country' => 'España',
            'logo' => 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
            'contact_email' => 'info@skirent.es',
            'contact_phone' => '+34 973 123 456',
            'address' => 'Baqueira Beret, 25598 Lleida, España',
            'manager_id' => $manager->id,
            'brand_colors' => [
                'primary' => '#2563EB',
                'secondary' => '#0D9488'
            ],
            'currency' => 'EUR',
            'timezone' => 'Europe/Madrid',
            'thresholds' => [
                'sessions' => ['good' => 10000, 'warning' => 5000],
                'visibility' => ['good' => 75, 'warning' => 50],
                'conversions' => ['good' => 100, 'warning' => 50]
            ],
            'is_active' => true,
        ]);

        // Create client user
        $clientUser = User::create([
            'name' => 'Cliente - Ski Renting Baqueira',
            'email' => 'ski-renting-baqueira@client.seo',
            'password' => Hash::make('ski-renting-baqueira2024'),
            'role' => 'client',
            'client_id' => $client->id,
            'avatar' => 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2'
        ]);

        // Create sample report
        $report = Report::create([
            'client_id' => $client->id,
            'manager_id' => $manager->id,
            'period' => '2024-07',
            'title' => 'Reporte SEO Julio 2024 - Ski Renting Baqueira',
            'status' => 'published',
            'is_visible' => true,
            'published_at' => now(),
        ]);

        // Create sample keywords
        $keywordsData = [
            ['keyword' => 'alquiler esqui baqueira', 'url' => 'https://skirent.es/baqueira', 'current_position' => 2, 'previous_position' => 4, 'search_volume' => 3200, 'category' => 'Rental', 'intent' => 'Commercial'],
            ['keyword' => 'ski rental andorra', 'url' => 'https://skirent.es/andorra', 'current_position' => 1, 'previous_position' => 1, 'search_volume' => 2800, 'category' => 'Rental', 'intent' => 'Commercial'],
            ['keyword' => 'material esqui alquiler madrid', 'url' => 'https://skirent.es/madrid', 'current_position' => 3, 'previous_position' => 7, 'search_volume' => 1900, 'category' => 'Equipment', 'intent' => 'Commercial'],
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
                'country' => 'ES',
                'position_change' => $keywordData['previous_position'] - $keywordData['current_position'],
            ]);
        }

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

        // Create work plan items
        WorkPlanItem::create([
            'report_id' => $report->id,
            'task' => 'Optimizar landing page Baqueira con schema markup',
            'type' => 'technical',
            'status' => 'in-progress',
            'responsible' => 'Ana García - SEO Tech',
            'impact' => 'high',
            'effort' => 'medium',
            'start_date' => now()->format('Y-m-d'),
            'due_date' => now()->addDays(15)->format('Y-m-d'),
            'notes' => 'Implementar LocalBusiness y Product schema para mejorar CTR',
            'related_keywords' => ['alquiler esqui baqueira', 'ski rental baqueira'],
            'related_urls' => ['/baqueira-beret']
        ]);
    }
}