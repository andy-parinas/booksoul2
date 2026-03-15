import { headline } from '@/lib/utils';
import type { StyleTraits } from '@/types';


interface Props {
    styleTraits: StyleTraits;
}


export default function WritingStyleCard({ styleTraits }: Props){

    return (
        <div className="rec-card rounded-2xl p-6">

            <div className="mb-5 text-xs">
                <h3 className="font-mono text-dusty tracking-widest uppercase">Writing Style Affinity</h3>
                <span className="text-gray-400">The way stories are written that makes you fall in love with a book.</span>
            </div>

            <div className="space-y-5">
                {(Object.entries(styleTraits) as [keyof StyleTraits, number][]).map(([style, rating]) => (
                    <div key={style}>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-parch">{headline(style)}</span>
                            <span className="font-mono text-amber text-xs">{rating}%</span>
                        </div>
                        <div className="h-0.5 bg-white/5 rounded-full">
                            <div className="trait-fill" style={{ width: `${rating}%` }} />
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}
