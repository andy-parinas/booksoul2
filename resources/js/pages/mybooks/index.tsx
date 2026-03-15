import AppLayout from '@/layouts/app-layout';
import PageHeader from '@/pages/mybooks/components/page-header';
import ReadingGoalBanner from '@/pages/mybooks/components/reading-goal-banner';
import LibrarySearch from '@/pages/mybooks/components/library-search';
import { useCallback } from 'react';
import StatusFilters from '@/pages/mybooks/components/status-filter';
import SortSelect from '@/pages/mybooks/components/sort-select';
import ViewToggle from '@/pages/mybooks/components/view-toggle';


export default function MyBooks(){

    const handleSearch = useCallback((value: string) => {
        console.log(value)
        // router.get(route("mybooks"), { search: value }, { preserveState: true });
    }, [])

    const handleStatusChange = (status: string) => {
        console.log(status)
    }

    const handleSortChange = (sort: string) => {
        console.log(sort)
    }

    const handleViewTypeChange = (view: string) => {
        console.log(view)
    }

    return (
       <AppLayout>
           <main className="pt-10">
               <PageHeader />

               <ReadingGoalBanner booksRead={10} booksGoal={20} avgRating={5} genreCount={10} />

               <div className="animate-fade-up-3 flex flex-col gap-6 mb-6">
                    <LibrarySearch onSearch={handleSearch} />

               </div>

               <div className="flex flex-wrap items-center gap-2 justify-between">
                   <StatusFilters status={'read'} totalCount={10} bookCounts={{
                       read: 10,
                       dnf: 10,
                       reading: 10,
                       wishlist: 10
                   }} onStatusChange={handleStatusChange} />

                   <div className="flex items-center gap-2">
                        <SortSelect sortValue={'created_at|desc'} onSortChange={handleSortChange} />

                       <ViewToggle viewType={'grid'} onViewTypeChange={handleViewTypeChange} />
                   </div>
               </div>

                   {/*listing*/}

                   {/*pagination*/}

           </main>
       </AppLayout>
)
}
