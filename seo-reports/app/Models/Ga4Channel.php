<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Ga4Channel extends Model
{
    use HasFactory;

    protected $fillable = [
        'ga4_data_id',
        'channel',
        'sessions',
        'users',
        'conversions',
        'percentage',
    ];

    protected $casts = [
        'percentage' => 'decimal:2',
    ];

    public function ga4Data(): BelongsTo
    {
        return $this->belongsTo(Ga4Data::class);
    }
}