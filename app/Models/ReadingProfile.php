<?php

namespace App\Models;

use Database\Factories\ReadingProfileFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ReadingProfile extends Model
{
    /** @use HasFactory<ReadingProfileFactory> */
    use HasFactory;

    protected $casts = [
        'brain_profiles' => 'array',
        'style_traits' => 'array',
        'emotional_traits' => 'array',
        'mood_palette' => 'array',
        'top_themes' => 'array',
        'top_tags' => 'array',
        'generated_at' => 'datetime',
        'token_cost' => 'integer',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
