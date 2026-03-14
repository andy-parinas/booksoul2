<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ReadingProfile>
 */
class ReadingProfileFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = $this->faker->randomElement([
            'The Brooding Philosopher', 'The Cozy Escapist', 'The Genre Hopper', 'The Heartfelt Humanist',
        ]);

        return [
            'user_id' => User::factory(),
            'archetype_name' => $name,
            'archetype_slug' => Str::slug($name),
            'archetype_icon' => $this->faker->randomElement([
                // Intellectual / Analytical
                '🧠', '🔬', '🧩', '📐', '🗺️',

                // Dark / Brooding / Philosophical
                '🌙', '🕯️', '🌒', '⚰️', '🖤',

                // Passionate / Emotional
                '🔥', '❤️‍🔥', '🌊', '💥', '🫀',

                // Adventurous / Explorer
                '🧭', '⚓', '🪂', '🏔️', '🌋',

                // Dreamer / Romantic
                '🌸', '✨', '🌠', '🦋', '🌙',

                // Classic / Literary
                '📚', '📜', '🪶', '🏛️', '🎭',

                // Curious / Eclectic
                '🔭', '🗝️', '🧿', '🪄', '🌀',

                // Quiet / Introspective
                '🌿', '🍃', '☕', '🌾', '🪞',

                // Rebellious / Edgy
                '💀', '⚡', '🗡️', '🐍', '🌑',

                // Spiritual / Mystic
                '🔮', '🌌', '☯️', '🪬', '🌙',
            ]),
            'archetype_summary' => $this->faker->paragraph(2),

            'brain_profiles' => [
                ['title' => 'Logic Lane', 'icon' => '🧩', 'description' => $this->faker->sentence()],
                ['title' => 'Feeling Field', 'icon' => '💓', 'description' => $this->faker->sentence()],
                ['title' => 'Wonder Woods', 'icon' => '🌲', 'description' => $this->faker->sentence()],
            ],
            'style_traits' => [
                'lyrical' => $this->faker->numberBetween(0, 100),
                'nonlinear' => $this->faker->numberBetween(0, 100),
                'interior_monologue' => $this->faker->numberBetween(0, 100),
            ],
            'emotional_traits' => [
                'existential' => $this->faker->numberBetween(0, 100),
                'moral_ambiguity' => $this->faker->numberBetween(0, 100),
                'redemption' => $this->faker->numberBetween(0, 100),
            ],
            'mood_palette' => $this->faker->optional()->randomElements(
                [
                    ['hex' => '#0B1320', 'label' => 'The Abyss'],
                    ['hex' => '#1C2541', 'label' => 'Midnight Dread'],
                    ['hex' => '#3A506B', 'label' => 'Pensive Blue'],
                    ['hex' => '#5BC0BE', 'label' => 'Curious Teal'],
                    ['hex' => '#FDE74C', 'label' => 'Bright Spark'],
                    ['hex' => '#9B5DE5', 'label' => 'Deep Violet'],
                ],
                4
            ),
            'pacing_preference' => $this->faker->optional()->randomElement(['slow', 'medium', 'fast']),
            'top_themes' => $this->faker->optional()->randomElements(
                ['alienation', 'identity', 'power', 'family', 'freedom', 'mortality'], 3
            ),
            'top_tags' => $this->faker->optional()->randomElements(
                ['Slow & Deep', 'Page-turner', 'Dostoevsky vibes', 'Cozy nights', 'Big ideas'], 3
            ),
            'ai_model_version' => $this->faker->optional()->randomElement(['gpt-4.1', 'gpt-4o', 'claude-sonnet']),
            'token_cost' => $this->faker->optional()->numberBetween(800, 12000),
            'generated_at' => now(),
        ];
    }
}
