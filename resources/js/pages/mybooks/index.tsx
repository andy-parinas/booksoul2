import { useCallback, useState } from 'react';
import Pagination from '@/components/app/pagination';
import AppLayout from '@/layouts/app-layout';
import BookGrid from '@/pages/mybooks/components/book-grid';
import LibrarySearch from '@/pages/mybooks/components/library-search';
import PageHeader from '@/pages/mybooks/components/page-header';
import ReadingGoalBanner from '@/pages/mybooks/components/reading-goal-banner';
import SortSelect from '@/pages/mybooks/components/sort-select';
import StatusFilters from '@/pages/mybooks/components/status-filter';
import ViewToggle from '@/pages/mybooks/components/view-toggle';
import type {PaginatedUserBooks } from '@/types';
import { router } from '@inertiajs/react';
import readers from '@/routes/readers';


interface Props {
    userBooks: PaginatedUserBooks,
    filters: {
        search?: string;
        status?: string;
        sort?: string;
    };
}

export default function MyBooks({ userBooks, filters }: Props) {

    const [viewType, setViewType] = useState<'grid' | 'list'>('grid');

    const applyFilter = useCallback((params: Record<string, string>) => {
        router.get(
            readers.books.index(),
            { ...filters, ...params },
            { preserveState: true, replace: true }
        );
    }, [filters]);


    const handleSearch = useCallback((value: string) => {
        applyFilter({ search: value });
    }, [applyFilter]);

    const handleStatusChange = (status: string) => {
        console.log(status);
    };

    const handleSortChange = (sort: string) => {
        console.log(sort);
    };

    const handleViewTypeChange = (view: string) => {
        console.log(view);
    };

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
                <div className='mt-4'>
                    <BookGrid books={userBooks.data} onOpen={() => console.log('open')} />
                </div>
                {/*pagination*/}

                <Pagination data={userBooks} />
            </main>
        </AppLayout>
    );
}
