import { EmotionalTraits } from '@/types';
import { headline } from '@/lib/utils';


interface Props {
    emotionalTraits: EmotionalTraits;
}

export default function EmotionalMapCard({emotionalTraits}: Props){

    return (
        <div className="rec-card rounded-2xl p-6">

            <div className="text-xs mb-5">
                <h3 className="font-mono text-dusty tracking-widest uppercase">Emotional Reading Map</h3>
                <span className="text-gray-400">The feelings your favourite books always seem to leave you with.</span>
            </div>

            <div className="space-y-5">
                {(Object.entries(emotionalTraits) as [keyof EmotionalTraits, number][]).map(([trait, value]) => (
                    <div key={trait}>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-parch">{headline(trait)}</span>
                            <span className="font-mono text-amber text-xs">{value}%</span>
                        </div>
                        <div className="h-0.5 bg-white/5 rounded-full">
                            <div className="trait-fill" style={{ width: `${value}%` }} />
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}
