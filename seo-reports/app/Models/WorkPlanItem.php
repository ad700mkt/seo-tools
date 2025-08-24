<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WorkPlanItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'report_id',
        'task',
        'type',
        'status',
        'responsible',
        'impact',
        'effort',
        'start_date',
        'due_date',
        'notes',
        'related_keywords',
        'related_urls',
    ];

    protected $casts = [
        'related_keywords' => 'array',
        'related_urls' => 'array',
        'start_date' => 'date',
        'due_date' => 'date',
    ];

    public function report(): BelongsTo
    {
        return $this->belongsTo(Report::class);
    }
}