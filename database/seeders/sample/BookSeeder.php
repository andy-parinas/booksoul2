<?php

namespace Database\Seeders\sample;

use App\Models\Book;
use App\Models\Genre;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $genres = Genre::query()->pluck('id')->all();

        // Create a bunch of books
        Book::factory()
            ->count(250)
            ->create()
            ->each(function (Book $book) use ($genres) {
                if (empty($genres)) {
                    return;
                }

                // attach 1-4 genres, mark one primary
                $attachCount = random_int(1, min(4, count($genres)));
                $selected = collect($genres)->shuffle()->take($attachCount)->values();

                $primaryIndex = random_int(0, $selected->count() - 1);

                $syncData = [];
                foreach ($selected as $i => $genreId) {
                    $syncData[$genreId] = ['is_primary' => $i === $primaryIndex];
                }

                // requires: Book::genres() belongsToMany with pivot is_primary
                $book->genres()->sync($syncData);
            });
    }
}
