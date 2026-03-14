<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Book>
 */
class BookFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $title = $this->faker->sentence(3);

        return [
            'google_id' => $this->faker->optional()->regexify('[A-Za-z0-9_-]{12}'),
            'isbn_10' => $this->faker->optional()->numerify('##########'),
            'isbn_13' => $this->faker->optional()->numerify('#############'),
            'title' => rtrim($title, '.'),
            'subtitle' => $this->faker->optional()->sentence(6),
            'author' => $this->faker->name(),
            'publisher' => $this->faker->optional()->company(),
            'published_year' => $this->faker->optional()->numberBetween(1950, (int) date('Y')),
            'description' => $this->faker->optional()->paragraphs(3, true),
            'cover_url' => 'https://placehold.co/500x700/orange/white',
            'page_count' => $this->faker->optional()->numberBetween(80, 1100),
            'avg_rating' => $this->faker->optional()->randomFloat(2, 2.5, 5.0),
            'ratings_count' => $this->faker->optional()->numberBetween(0, 500000),
            'language' => $this->faker->randomElement(['en', 'fr', 'de', 'es', 'it']),
        ];
    }

}
