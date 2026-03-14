<?php

namespace Database\Seeders\sample;

use App\Models\Genre;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class GenreSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $genres = [
            'Literary Fiction', 'Fantasy', 'Science Fiction', 'Mystery', 'Thriller',
            'Romance', 'Historical Fiction', 'Biography', 'History', 'Philosophy',
            'Psychology', 'Self-Help', 'Business', 'Poetry', 'Horror',
        ];

        foreach ($genres as $name) {
            Genre::firstOrCreate(
                ['slug' => Str::slug($name)],
                ['name' => $name]
            );
        }
    }
}
