import { BrainProfile } from '@/types';


interface Props {
    brainProfiles: BrainProfile[];
}

export default function BrainProfileCard({ brainProfiles }: Props) {
    return (
        <div className="fade-in delay-3 rec-card rounded-2xl p-6 md:p-8 mb-8">

            <div className="text-xs mb-5">
                <div className="flex items-center gap-3">
                    <p className="font-mono text-dusty tracking-widest uppercase">Your Reading Brain Profile</p>
                    <div className="flex-1 divider" />
                    <span className="text-xs font-mono text-amber">AI Generated</span>
                </div>
                <span className="text-gray-400">The way you personally connect with a book</span>
            </div>

            {brainProfiles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {brainProfiles.map((profile) => (
                        <div key={profile.title} className="border border-white/5 rounded-xl p-5">
                            <div className="text-2xl mb-3">{profile.icon}</div>
                            <h4 className="font-display font-bold text-parch mb-2">{profile.title}</h4>
                            <p className="text-dusty text-sm leading-relaxed">{profile.description}</p>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}
