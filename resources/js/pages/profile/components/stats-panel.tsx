
import type { ReadingProfile, ReadingStats, MoodSwatch } from "@/types";

interface StatRowProps {
    label: string;
    value: string | number;
    small?: boolean;
    divider?: boolean;
}

function StatRow({ label, value, small = false, divider = true }: StatRowProps) {
    return (
        <>
            <div>
                <div className="flex justify-between text-sm mb-1">
                    <span className="text-parch">{label}</span>
                    <span className={`font-display font-bold text-amber ${small ? "text-xs" : ""}`}>
            {value}
          </span>
                </div>
            </div>
            {divider && <div className="divider" />}
        </>
    );
}

interface Props {
    moodPalette: MoodSwatch[];
    stats: ReadingStats;
}

export default function StatsPanel({ moodPalette, stats }: Props) {
    return (
        <div className="flex flex-col gap-4">

            {/* Reading Stats */}
            <div className="rec-card rounded-2xl p-6 flex-1">
                <p className="text-xs font-mono text-dusty tracking-widest uppercase mb-4">Reading Stats</p>
                <div className="space-y-4">
                    <StatRow label="Books Read"    value={stats.booksRead} />
                    <StatRow label="Avg. Rating"   value={`${stats.avgRating} ★`} />
                    <StatRow label="Fav. Genre"    value={stats.favGenre}  small />
                    <StatRow label="Reading Pace"  value={stats.pace ?? "—"} small divider={false} />
                </div>
            </div>

            {/* Mood Palette */}
            <div className="rec-card rounded-2xl p-6">
                <div className="text-xs mb-3">
                    <h3 className="font-mono text-dusty tracking-widest uppercase">Mood Palette</h3>
                    <span className="text-gray-400">The emotional atmosphere your books seem to share.</span>
                </div>
                {moodPalette && moodPalette.length > 0 && (
                    <div className="flex gap-2">
                        {(moodPalette as MoodSwatch[]).map((mood) => (
                            <div key={mood.label} className="flex-1 flex flex-col items-center">
                                <div
                                    className="w-full rounded-lg h-8"
                                    style={{ background: mood.hex }}
                                    title={mood.label}
                                />
                                <span className="text-center text-xs text-dusty mt-1">{mood.label}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>
    );
}
