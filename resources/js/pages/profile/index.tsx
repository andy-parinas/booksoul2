import AppLayout from '@/layouts/app-layout';
import type { ReadingProfile, ReadingStats } from '@/types';
import ArchetypeCard from '@/pages/profile/components/archetype-card';
import WritingStyleCard from '@/pages/profile/components/writing-style-card';
import EmotionalMapCard from '@/pages/profile/components/emotional-map-card';
import BrainProfileCard from '@/pages/profile/components/brain-profile-card';
import StatsPanel from '@/pages/profile/components/stats-panel';


interface Props {
    readingProfile: ReadingProfile;
    readingStats: ReadingStats
}

export default function Profile({readingProfile, readingStats}: Props){

    console.log(readingProfile)

    return (
       <AppLayout>
           <section id="tab-profile" className="pt-10">

               {/*Hero: Archetype Banner*/}
               <div className="fade-in grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

                   {/*Archetype Identity*/}
                   <ArchetypeCard archetype={{
                       archetype_name: readingProfile.archetype_name,
                       archetype_icon: readingProfile.archetype_icon,
                       archetype_summary: readingProfile.archetype_summary,
                       top_tags: readingProfile.top_tags
                   }} />

                   {/*Quick Stats*/}
                   <StatsPanel moodPalette={readingProfile.mood_palette || []} stats={readingStats} />
               </div>

               {/*Taste Traits*/}
               <div className="fade-in delay-2 grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

                   {/*Writing Style Preferences*/}
                   <WritingStyleCard styleTraits={readingProfile.style_traits} />

                   {/*Emotional Preferences*/}
                   <EmotionalMapCard emotionalTraits={readingProfile.emotional_traits} />

               </div>

               {/*Reading Brain Profile*/}
               <BrainProfileCard brainProfiles={readingProfile.brain_profiles} />


           </section>
       </AppLayout>
    )
}
