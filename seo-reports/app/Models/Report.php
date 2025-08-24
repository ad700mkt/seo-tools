<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Report extends Model
{
    use HasFactory;

    protected $fillable = [
        'client_id',
        'manager_id',
        'period',
        'title',
        'status',
        'excel_file_url',
        'ga4_engagement_file_url',
        'ga4_reports_file_url',
        'processing_log',
        'manager_notes',
        'client_notes',
        'is_visible',
        'published_at',
    ];

    protected $casts = [
        'processing_log' => 'array',
        'is_visible' => 'boolean',
        'published_at' => 'datetime',
    ];

    public function client(): BelongsTo
    {
        return $this->belongsTo(Client::class);
    }

    public function manager(): BelongsTo
    {
        return $this->belongsTo(User::class, 'manager_id');
    }

    public function keywords(): HasMany
    {
        return $this->hasMany(Keyword::class);
    }

    public function ga4Data(): HasOne
    {
        return $this->hasOne(Ga4Data::class);
    }

    public function workPlanItems(): HasMany
    {
        return $this->hasMany(WorkPlanItem::class);
    }

    public function getMonthlySummaryAttribute()
    {
        $keywords = $this->keywords;
        
        return [
            'total_keywords' => $keywords->count(),
            'top3_keywords' => $keywords->where('current_position', '<=', 3)->count(),
            'top10_keywords' => $keywords->where('current_position', '<=', 10)->count(),
            'visibility_score' => $this->calculateVisibilityScore(),
            'organic_growth' => $this->calculateOrganicGrowth(),
            'sessions_growth' => $this->calculateSessionsGrowth(),
        ];
    }

    private function calculateVisibilityScore(): float
    {
        $keywords = $this->keywords;
        if ($keywords->count() === 0) return 0;
        
        $firstPageKeywords = $keywords->where('current_position', '<=', 10)->count();
        return round(($firstPageKeywords / $keywords->count()) * 100, 1);
    }

    private function calculateOrganicGrowth(): float
    {
        // Simulate growth calculation
        return rand(5, 25) + (rand(0, 9) / 10);
    }

    private function calculateSessionsGrowth(): float
    {
        // Simulate sessions growth
        return rand(8, 20) + (rand(0, 9) / 10);
    }
}