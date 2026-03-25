<?php

use App\Http\Controllers\Readers\ReaderBookController;
use App\Http\Controllers\Readers\ReaderProfileController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::get('profile', ReaderProfileController::class)->name('readers.profile.index');
    Route::get('mybooks', [ReaderBookController::class, 'index'])->name('readers.books.index');
    Route::delete('mybooks/{id}', [ReaderBookController::class, 'destroy'])->name('readers.books.destroy');

});

require __DIR__.'/settings.php';
