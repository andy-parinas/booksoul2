
interface ArcheTypeDetails {
    archetype_name: string;
    archetype_icon: string;
    archetype_summary: string;
    top_tags: string[] | null;
}

interface Props {
    archetype: ArcheTypeDetails;
}

export default function ArchetypeCard({archetype}: Props){

    return (
        <div className="lg:col-span-2 share-card rounded-2xl p-8 md:p-10 relative z-0">
            <div className="relative z-10">

                {/* Header */}
                <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                    <div>
                        <p className="text-xs font-mono text-amber tracking-widest uppercase mb-2">
                            Reading Archetype
                        </p>
                        <h1 className="font-display text-4xl md:text-5xl font-black text-parch leading-none mb-1">
                            {archetype.archetype_name}
                        </h1>
                    </div>
                    <div className="w-24 h-24 archetype-ring flex-shrink-0 p-[3px]">
                        <div className="archetype-inner">
                            <span className="text-3xl">{archetype.archetype_icon}</span>
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <p className="text-dusty font-body text-sm leading-relaxed max-w-xl mb-6">
                    {archetype.archetype_summary}
                </p>

                {/* Tags */}
                {archetype.top_tags && archetype.top_tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {archetype.top_tags.map((tag) => (
                            <span key={tag} className="tag text-xs font-mono px-3 py-1 rounded-full">
                {tag}
              </span>
                        ))}
                    </div>
                )}

            </div>
        </div>
    )
}
