<?php

namespace App\Models;

use Database\Factories\BookGenreFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BookGenre extends Model
{
    /** @use HasFactory<BookGenreFactory> */
    use HasFactory;
}
