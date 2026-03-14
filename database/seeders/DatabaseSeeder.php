<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Database\Seeders\sample\BookSeeder;
use Database\Seeders\sample\GenreSeeder;
use Database\Seeders\sample\UserSeeder;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            GenreSeeder::class,
            BookSeeder::class,
            UserSeeder::class,
        ]);
    }
}
