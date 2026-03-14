<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\InsightCard>
 */
class InsightCardFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $type = $this->faker->randomElement(['archetype', 'stats', 'recommendation', 'milestone']);

        return [
            'user_id' => User::factory(),
            'card_type' => $type,
            'title' => ucfirst($type).' Card',
            'content' => [
                'tags' => $this->faker->randomElements(['Big ideas', 'Cozy nights', 'Page-turner'], 2),
                'scores' => ['lyrical' => $this->faker->numberBetween(0, 100)],
            ],
            'share_token' => Str::random(64),
            'view_count' => $this->faker->numberBetween(0, 5000),
            'expires_at' => $this->faker->optional(0.2)->dateTimeBetween('now', '+30 days'),
            'created_at' => now(),
        ];

    }
}
