<?php

namespace App\Models;

use Database\Factories\InsightCardFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class InsightCard extends Model
{
    /** @use HasFactory<InsightCardFactory> */
    use HasFactory;

    protected $casts = [
        'content' => 'array',
        'expires_at' => 'datetime',
        'created_at' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
