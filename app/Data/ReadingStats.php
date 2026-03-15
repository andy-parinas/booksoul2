<?php

namespace App\Data;

use App\Models\User;

class ReadingStats
{
    public int $booksRead;

    public float $avgRating;

    public string $favGenre;

    public string $pace;

    public int $booksThisYear;

    public int $uniqueAuthors;

    public static function for(User $user): self
    {
        $stats = new self;

        $books = $user->userBooks()
            ->where('status', 'read')
            ->with('book.genres')
            ->get();

        $stats->booksRead = $books->count();

        $stats->avgRating = round(
            $books->whereNotNull('rating')->avg('rating') ?? 0,
            1
        );

        $stats->favGenre = $books
            ->flatMap(fn ($ub) => $ub->book->genres)
            ->where('pivot.is_primary', true)           // access via pivot
            ->groupBy('name')
            ->sortByDesc(fn ($g) => $g->count())
            ->keys()
            ->first() ?? '—';

        $stats->booksThisYear = $books
            ->where('finished_at', '>=', now()->startOfYear())
            ->count();

        $stats->uniqueAuthors = $books
            ->pluck('book.author')
            ->unique()
            ->count();

        $diffExpression = match (config('database.default')) {
            'mysql' => 'AVG(DATEDIFF(finished_at, started_at)) as avg_days',
            'sqlite' => 'AVG(julianday(finished_at) - julianday(started_at)) as avg_days',
            default => 'AVG(julianday(finished_at) - julianday(started_at)) as avg_days',
        };

        $avgDaysPerBook = (float) ($user->userBooks()
            ->where('status', 'read')
            ->whereNotNull('started_at')
            ->whereNotNull('finished_at')
            ->selectRaw($diffExpression)
            ->value('avg_days') ?? 0);

        $stats->pace = match (true) {
            $avgDaysPerBook === 0.0 => null,   // not enough data
            $avgDaysPerBook <= 5 => 'fast',
            $avgDaysPerBook <= 14 => 'medium',
            default => 'slow',
        };

        return $stats;
    }
}
