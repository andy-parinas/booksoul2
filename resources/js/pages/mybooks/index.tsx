import AppLayout from '@/layouts/app-layout';
import PageHeader from '@/pages/mybooks/components/page-header';
import ReadingGoalBanner from '@/pages/mybooks/components/reading-goal-banner';
import LibrarySearch from '@/pages/mybooks/components/library-search';
import { useCallback } from 'react';


export default function MyBooks(){

    const handleSerch = useCallback((value: string) => {
        console.log(value)
        // router.get(route("mybooks"), { search: value }, { preserveState: true });
    }, [])

    return (
       <AppLayout>
           <main className="pt-10">
               <PageHeader />

               <ReadingGoalBanner booksRead={10} booksGoal={20} avgRating={5} genreCount={10} />

               <div className="animate-fade-up-3 flex flex-col gap-6 mb-6">
                    <LibrarySearch onSearch={handleSerch} />

               </div>

               {/*search and filter*/}

               {/*listing*/}

               {/*pagination*/}

           </main>
       </AppLayout>
    )
}
