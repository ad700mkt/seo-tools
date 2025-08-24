<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Client extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'domain',
        'industry',
        'country',
        'logo',
        'contact_email',
        'contact_phone',
        'address',
        'manager_id',
        'brand_colors',
        'currency',
        'timezone',
        'thresholds',
        'is_active',
        'notes',
    ];

    protected $casts = [
        'brand_colors' => 'array',
        'thresholds' => 'array',
        'is_active' => 'boolean',
    ];

    public function manager(): BelongsTo
    {
        return $this->belongsTo(User::class, 'manager_id');
    }

    public function reports(): HasMany
    {
        return $this->hasMany(Report::class);
    }

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }

    public function getLatestReportAttribute()
    {
        return $this->reports()->latest('period')->first();
    }

    public function getTotalReportsAttribute()
    {
        return $this->reports()->count();
    }
}