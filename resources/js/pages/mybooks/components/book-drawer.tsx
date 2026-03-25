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
      <div id="drawer-backdrop" className="fixed inset-0 z-30 modal-backdrop" onClick={onClose} />

      <div
        id="book-drawer"
        className="fixed right-0 top-0 bottom-0 z-40 w-full max-w-sm bg-panel border-l border-amber/15 overflow-y-auto translate-x-0 transition-transform duration-300 ease-out"
      >
        <div className="p-6 flex flex-col h-full">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs font-mono text-amber tracking-widest uppercase mb-1">Book</p>
                <h2 className="font-display text-2xl font-bold text-parch">{book.title}</h2>
                <p className="text-dust text-sm">{book.author}</p>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-dust hover:text-parch hover:border-amber/30 transition-all duration-200 text-lg"
                aria-label="Close drawer"
              >
                ×
              </button>
            </div>

            <div className="mb-4">
              <img src={book.cover_url} alt={book.title} className="w-40 h-auto rounded-lg mb-4 mx-auto" />
              {book.pivot?.review && (
                <p className="text-dust text-sm italic">"{book.pivot.review}"</p>
              )}
            </div>

            <div className="space-y-3 text-sm text-parch">
              <div>
                <span className="font-mono text-dust">Rating:</span>{' '}
                <span className="text-amber">{book.pivot?.rating ? '★'.repeat(book.pivot.rating) : '—'}</span>
              </div>

              <div>
                <span className="font-mono text-dust">Status:</span>{' '}
                <span className="text-dust capitalize">{book.pivot?.status}</span>
              </div>

              <div>
                <span className="font-mono text-dust">Genres:</span>{' '}
                <span className="text-dust">{genres || '—'}</span>
              </div>
            </div>
          </div>

          <div className="mt-auto">
            <button
              onClick={() => onRemoveRequest && onRemoveRequest(book.id)}
              className="w-full bg-ember/10 border border-ember/20 text-ember hover:bg-ember/20 text-sm py-3 rounded-xl transition-all duration-200"
            >
              Remove from Library
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
