<?php

namespace Database\Seeders\sample;

use App\Models\Book;
use App\Models\InsightCard;
use App\Models\ReadingProfile;
use App\Models\User;
use App\Models\UserBook;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $bookIds = Book::query()->pluck('id')->all();

        // If no books exist yet, create some so UserBook can link correctly.
        if (empty($bookIds)) {
            Book::factory()->count(80)->create();
            $bookIds = Book::query()->pluck('id')->all();
        }

        User::factory()
            ->count(5)
            ->create()
            ->each(function ($user) use ($bookIds) {
                // 1) Reading Profile (1:1)
                ReadingProfile::factory()
                    ->for($user)
                    ->create([
                        'generated_at' => now(),
                    ]);

                // 2) Insight Cards (2-5 per user)
                InsightCard::factory()
                    ->count(random_int(2, 5))
                    ->for($user)
                    ->create();

                $count = random_int(15, 60);

                // Avoid duplicates per (user_id, book_id)
                $pickedBookIds = collect($bookIds)->shuffle()->take($count)->values();

                foreach ($pickedBookIds as $bookId) {
                    UserBook::factory()
                        ->for($user)
                        ->create([
                            'book_id' => $bookId,
                        ]);
                }

            });
    }
}
