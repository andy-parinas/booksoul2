import { router } from '@inertiajs/react';
import { useCallback, useState, useEffect } from 'react';
import Pagination from '@/components/app/pagination';
import AppLayout from '@/layouts/app-layout';
import BookGrid from '@/pages/mybooks/components/book-grid';
import LibrarySearch from '@/pages/mybooks/components/library-search';
import PageHeader from '@/pages/mybooks/components/page-header';
import ReadingGoalBanner from '@/pages/mybooks/components/reading-goal-banner';
import SortSelect from '@/pages/mybooks/components/sort-select';
import StatusFilters from '@/pages/mybooks/components/status-filter';
import ViewToggle from '@/pages/mybooks/components/view-toggle';
import readers from '@/routes/readers';
import BookDrawer from '@/pages/mybooks/components/book-drawer';
import ConfirmModal from '@/components/confirm-modal';
import type { PaginatedUserBooks, UserBook } from '@/types';

interface Props {
    userBooks: PaginatedUserBooks;
    filters: {
        search?: string;
        status?: string;
        sort?: string;
    };
}

export default function MyBooks({ userBooks, filters }: Props) {
    const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
    const [selectedBook, setSelectedBook] = useState<UserBook | null>(null);
    const [localBooks, setLocalBooks] = useState<UserBook[]>(
        userBooks.data ?? [],
    );
    const [removePendingId, setRemovePendingId] = useState<number | null>(null);

    useEffect(() => {
        setLocalBooks(userBooks.data ?? []);
    }, [userBooks.data]);

    const applyFilter = useCallback(
        (params: Record<string, string>) => {
            router.get(
                readers.books.index(),
                { ...filters, ...params },
                { preserveState: true, replace: true },
            );
        },
        [filters],
    );

    const handleSearch = useCallback(
        (value: string) => {
            applyFilter({ search: value });
        },
        [applyFilter],
    );

    const handleStatusChange = (status: string) => {
        console.log(status);
    };

    const handleSortChange = (sort: string) => {
        console.log(sort);
    };

    const handleViewTypeChange = (view: string) => {
        setViewType(view as 'grid' | 'list');
    };

    const openDrawer = (book: UserBook) => setSelectedBook(book);
    const closeDrawer = () => setSelectedBook(null);

    // optimistic remove: remove immediately from UI, then call backend
    // request removal (shows confirmation)
    const handleRemoveRequest = (bookId: number) => {
        setRemovePendingId(bookId);
    };

    const confirmRemove = (bookId: number) => {
        // optimistic UI update
        setLocalBooks((prev) => prev.filter((b) => b.id !== bookId));
        setSelectedBook(null);
        setRemovePendingId(null);

        router.delete(readers.books.destroy(bookId), {
            onError: () => {
                // revert if error
                setLocalBooks(userBooks.data ?? []);
            },
        });
    };

    const cancelRemove = () => setRemovePendingId(null);

    return (
        <AppLayout>
            <main className="pt-10">
                <PageHeader />

                <ReadingGoalBanner
                    booksRead={10}
                    booksGoal={20}
                    avgRating={5}
                    genreCount={10}
                />

                <div className="mb-6 flex animate-fade-up-3 flex-col gap-6">
                    <LibrarySearch onSearch={handleSearch} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusFilters
                        status={'read'}
                        totalCount={10}
                        bookCounts={{
                            read: 10,
                            dnf: 10,
                            reading: 10,
                            wishlist: 10,
                        }}
                        onStatusChange={handleStatusChange}
                    />

                    <div className="flex items-center gap-2">
                        <SortSelect
                            sortValue={'created_at|desc'}
                            onSortChange={handleSortChange}
                        />

                        <ViewToggle
                            viewType={'grid'}
                            onViewTypeChange={handleViewTypeChange}
                        />
                    </div>
                </div>

                {/*listing*/}
                <div className="mt-4">
                    <BookGrid books={localBooks} onOpen={openDrawer} />
                </div>
                {/*pagination*/}

                <Pagination data={userBooks} />

                <BookDrawer
                    book={selectedBook}
                    onClose={closeDrawer}
                    onRemoveRequest={handleRemoveRequest}
                />

                <ConfirmModal
                    open={removePendingId !== null}
                    title="Remove book"
                    message="Remove this book from your library? This cannot be undone."
                    confirmLabel="Remove"
                    onConfirm={() =>
                        removePendingId && confirmRemove(removePendingId)
                    }
                    onCancel={cancelRemove}
                />
            </main>
        </AppLayout>
    );
}
