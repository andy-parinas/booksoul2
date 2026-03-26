<?php

namespace App\Http\Controllers\Readers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ReaderBookController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->search ?? '';
        $sort = $request->sortValue ?? 'title|asc';
        $status = $request->status ?? 'all';

        $pivotFields = ['rating', 'status', 'created_at'];

        [$sortBy, $sortDirection] = explode('|', $sort);

        $userBooks = Auth::user()->books()->withPivot([
            'status', 'rating',
        ])->when($search, function ($query) use ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', '%'.$search.'%')
                    ->orWhere('author', 'like', '%'.$search.'%');
            });
        })->when($status !== 'all', function ($query) use ($status) {
            $query->where('user_books.status', $status);
        })->when(in_array($sortBy, $pivotFields), function ($query) use ($sortBy, $sortDirection) {
            $query->orderBy(
                DB::raw('(SELECT "'.$sortBy.'" FROM "user_books" WHERE "user_books"."book_id" = "books"."id" AND "user_books"."user_id" = '.Auth::id().')'),
                $sortDirection
            );
        }, function ($query) use ($sortBy, $sortDirection) {
            $query->orderBy($sortBy, $sortDirection);
        })->paginate(12);

        return Inertia::render('mybooks/index', [
            'userBooks' => $userBooks,
            'filters' => $request->only(['search', 'status', 'sort']),
        ]);

    }

    public function destroy($id)
    {
        $user = Auth::user();

        // detach the pivot record between user and book
        $user->books()->detach($id);

        return redirect()->route('readers.books.index')->with('success', 'Book removed.');
    }
}
