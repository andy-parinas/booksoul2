<?php

namespace Database\Factories;

use App\Models\Book;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\UserBook>
 */
class UserBookFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $status = $this->faker->randomElement(['read','reading','dnf','wishlist']);

        $started = $this->faker->optional(0.75)->dateTimeBetween('-2 years', 'now');
        $finished = null;

        if ($status === 'read' && $started) {
            $finished = (clone $started);
            $finished->modify('+'.random_int(1, 60).' days');
        }

        return [
            'user_id' => User::factory(),
            'book_id' => Book::factory(),
            'status' => $status,
            'rating' => $status === 'read' ? $this->faker->optional(0.8)->numberBetween(1, 5) : null,
            'review' => $status === 'read' ? $this->faker->optional(0.5)->paragraph() : null,
            'review_sentiment' => $status === 'read'
                ? $this->faker->optional(0.7)->randomElement(['positive','neutral','negative'])
                : null,
            'started_at' => $started?->format('Y-m-d'),
            'finished_at' => $finished?->format('Y-m-d'),
            'reread_count' => $status === 'read' ? $this->faker->numberBetween(0, 3) : 0,
            'is_private' => $this->faker->boolean(10),
        ];
    }
}
