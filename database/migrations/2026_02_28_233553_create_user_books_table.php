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
        Schema::create('user_books', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('book_id')->constrained('books')->cascadeOnDelete();

            $table->string('status', 20); // read|reading|dnf|wishlist
            $table->unsignedTinyInteger('rating')->nullable(); // 1-5
            $table->text('review')->nullable();
            $table->string('review_sentiment', 20)->nullable(); // positive|neutral|negative
            $table->date('started_at')->nullable();
            $table->date('finished_at')->nullable();
            $table->unsignedTinyInteger('reread_count')->default(0);
            $table->boolean('is_private')->default(false);
            $table->timestamps();

            $table->index('user_id', 'idx_user_books_user');
            $table->index('book_id', 'idx_user_books_book');
            $table->unique(['user_id', 'book_id'], 'unq_user_book');
            $table->index(['user_id', 'status'], 'idx_user_books_status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_books');
    }
};
