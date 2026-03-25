import type { UserBook } from '@/types';

interface Props {
    book: UserBook | null;
    onClose: () => void;
    onRemoveRequest?: (bookId: number) => void;
}

export default function BookDrawer({ book, onClose, onRemoveRequest }: Props) {
    if (!book) return null;

    const genres = (book.genres ?? []).map((g: any) => g.name).join(', ');

    return (
        <>
            <div
                id="drawer-backdrop"
                className="modal-backdrop fixed inset-0 z-30"
                onClick={onClose}
            />

            <div
                id="book-drawer"
                className="fixed top-0 right-0 bottom-0 z-40 w-full max-w-sm translate-x-0 overflow-y-auto border-l border-amber/15 bg-panel transition-transform duration-300 ease-out"
            >
                <div className="flex h-full flex-col p-6">
                    <div>
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <p className="mb-1 font-mono text-xs tracking-widest text-amber uppercase">
                                    Book
                                </p>
                                <h2 className="font-display text-2xl font-bold text-parch">
                                    {book.title}
                                </h2>
                                <p className="text-sm text-dust">
                                    {book.author}
                                </p>
                            </div>

                            <button
                                onClick={onClose}
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-lg text-dust transition-all duration-200 hover:border-amber/30 hover:text-parch"
                                aria-label="Close drawer"
                            >
                                ×
                            </button>
                        </div>

                        <div className="mb-4">
                            <img
                                src={book.cover_url}
                                alt={book.title}
                                className="mx-auto mb-4 h-auto w-40 rounded-lg"
                            />
                            {book.pivot?.review && (
                                <p className="text-sm text-dust italic">
                                    "{book.pivot.review}"
                                </p>
                            )}
                        </div>

                        <div className="space-y-3 text-sm text-parch">
                            <div>
                                <span className="font-mono text-dust">
                                    Rating:
                                </span>{' '}
                                <span className="text-amber">
                                    {book.pivot?.rating
                                        ? '★'.repeat(book.pivot.rating)
                                        : '—'}
                                </span>
                            </div>

                            <div>
                                <span className="font-mono text-dust">
                                    Status:
                                </span>{' '}
                                <span className="text-dust capitalize">
                                    {book.pivot?.status}
                                </span>
                            </div>

                            <div>
                                <span className="font-mono text-dust">
                                    Genres:
                                </span>{' '}
                                <span className="text-dust">
                                    {genres || '—'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto">
                        <button
                            onClick={() =>
                                onRemoveRequest && onRemoveRequest(book.id)
                            }
                            className="w-full rounded-xl border border-ember/20 bg-ember/10 py-3 text-sm text-ember transition-all duration-200 hover:bg-ember/20"
                        >
                            Remove from Library
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
