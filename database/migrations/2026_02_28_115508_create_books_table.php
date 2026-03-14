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
        Schema::create('books', function (Blueprint $table) {
            $table->id();
            $table->string('google_id', 50)->nullable()->unique();
            $table->string('isbn_10', 20)->nullable();
            $table->string('isbn_13', 20)->nullable();
            $table->string('title', 500);
            $table->string('subtitle', 500)->nullable();
            $table->string('author', 255);
            $table->string('publisher', 255)->nullable();
            $table->unsignedSmallInteger('published_year')->nullable();
            $table->text('description')->nullable();
            $table->string('cover_url', 500)->nullable();
            $table->unsignedSmallInteger('page_count')->nullable();
            $table->decimal('avg_rating', 3, 2)->nullable();
            $table->unsignedInteger('ratings_count')->nullable();
            $table->char('language', 5)->nullable();
            $table->timestamps();

            $table->index('isbn_10', 'idx_books_isbn10');
            $table->index('isbn_13', 'idx_books_isbn13');
            $table->index(['author', 'title'], 'idx_books_author_title');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('books');
    }
};
