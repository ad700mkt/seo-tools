<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Keyword extends Model
{
    use HasFactory;

    protected $fillable = [
        'report_id',
        'keyword',
        'url',
        'current_position',
        'previous_position',
        'search_volume',
        'category',
        'intent',
        'country',
        'position_change',
        'difficulty',
        'cpc',
        'estimated_traffic',
        'screenshot_url',
    ];

    protected $casts = [
        'cpc' => 'decimal:2',
    ];

    public function report(): BelongsTo
    {
        return $this->belongsTo(Report::class);
    }

    public function getEstimatedTrafficAttribute(): int
    {
        $ctr = match(true) {
            $this->current_position <= 3 => 0.35,
            $this->current_position <= 10 => 0.15,
            $this->current_position <= 20 => 0.05,
            default => 0.01
        };
        
        return round(($this->search_volume * $ctr) / 30);
    }
}