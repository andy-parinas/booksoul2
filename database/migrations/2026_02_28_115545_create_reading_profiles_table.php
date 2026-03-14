<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('reading_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained('users')->cascadeOnDelete();

            $table->string('archetype_name', 100);
            $table->string('archetype_slug', 100);
            $table->string('archetype_icon', 10)->nullable();
            $table->text('archetype_summary');

            $table->json('brain_profiles');     // array of 3 objects
            $table->json('style_traits');       // object
            $table->json('emotional_traits');   // object
            $table->json('mood_palette')->nullable(); // array
            $table->string('pacing_preference', 20)->nullable();

            $table->json('top_themes')->nullable(); // string[]
            $table->json('top_tags')->nullable();   // string[]
            $table->string('ai_model_version', 50)->nullable();
            $table->unsignedInteger('token_cost')->nullable();

            $table->timestamp('generated_at');
            $table->timestamps();

            $table->unique('user_id', 'unq_reading_profiles_user');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reading_profiles');
    }
};
