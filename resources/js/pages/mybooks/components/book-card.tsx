import type { UserBook } from '@/types';

interface Props {
    book: UserBook;
    onOpen: (book: UserBook) => void;
    className?: string;
}



export default function BookCard({ book, onOpen, className = "" }: Props){

    const primaryGenre = book.genres?.[0]?.name ?? null;

    return (
        <div
            onClick={() => onOpen(book)}
            className={`book-card rec-card rounded-xl overflow-hidden cursor-pointer group ${className}`}
        >
            {/* Cover */}
            <div className="aspect-[2/3] relative overflow-hidden">
                <img
                    src={book.cover_url}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Status badge */}
                <div className="absolute top-2 right-2">
          <span className="tag text-[9px] font-mono px-1.5 py-0.5 rounded capitalize">
            {book.pivot.status}
          </span>
                </div>
            </div>

            {/* Info */}
            <div className="p-3">
                <h4 className="font-display font-bold text-parch text-xs leading-tight line-clamp-2 mb-0.5">
                    {book.title}
                </h4>
                <p className="text-dust text-[10px] line-clamp-1 mb-1.5">
                    {book.author}
                </p>
                <div className="flex items-center justify-between">
          <span className="font-mono text-amber text-[10px]">
            {book.pivot.rating ? `${"★".repeat(book.pivot.rating)}` : "—"}
          </span>
                    {primaryGenre && (
                        <span className="tag text-[9px] font-mono px-1.5 py-0.5 rounded text-dust">
              {primaryGenre}
            </span>
                    )}
                </div>
            </div>
        </div>
    )
}
