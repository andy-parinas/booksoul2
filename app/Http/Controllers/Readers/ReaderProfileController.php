<?php

namespace App\Http\Controllers\Readers;

use App\Data\ReadingStats;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReaderProfileController extends Controller
{
    public function __invoke()
    {

        $readingProfile = Auth::user()->readingProfile;

        $readingStats = ReadingStats::for(Auth::user());

        return Inertia::render('profile/index', [
            'readingProfile' => $readingProfile,
            'readingStats' => $readingStats,
        ]);
    }
}
