import BookCard from '@/pages/mybooks/components/book-card';
import type { UserBook } from '@/types';


interface Props {
    books: UserBook[];
    onOpen: (book: UserBook) => void;
}


export default function BookGrid({ books, onOpen }: Props){

    return (
        <div
            id="grid-view"
            className="animate-fade-up-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
        >
            {books.map((book) => (
                <BookCard key={book.id} book={book} onOpen={onOpen} />
            ))}
        </div>
    )
}
