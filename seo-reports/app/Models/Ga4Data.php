<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Ga4Data extends Model
{
    use HasFactory;

    protected $table = 'ga4_data';

    protected $fillable = [
        'report_id',
        'sessions',
        'users',
        'pageviews',
        'avg_engagement_time',
        'conversions',
        'conversion_rate',
        'revenue',
        'leads',
    ];

    protected $casts = [
        'conversion_rate' => 'decimal:2',
        'revenue' => 'decimal:2',
    ];

    public function report(): BelongsTo
    {
        return $this->belongsTo(Report::class);
    }

    public function channels(): HasMany
    {
        return $this->hasMany(Ga4Channel::class);
    }
}