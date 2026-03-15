interface Props {
    booksRead: number;
    booksGoal: number;
    avgRating: number;
    genreCount: number;
}

const RADIUS = 30;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // 188.5

export default function ReadingGoalBanner({ booksRead, booksGoal, avgRating, genreCount }: Props) {
    const percent     = Math.min(booksRead / booksGoal, 1);
    const offset      = CIRCUMFERENCE * (1 - percent);
    const booksToGo   = Math.max(booksGoal - booksRead, 0);
    const onTrack     = percent >= 0.5; // adjust to your own logic

    return (
        <div className="animate-fade-up-2 rec-card rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-center gap-5">

            {/* Progress ring */}
            <div className="relative flex-shrink-0">
                <svg width="72" height="72" viewBox="0 0 72 72">
                    <circle
                        cx="36" cy="36" r={RADIUS}
                        fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="5"
                    />
                    <circle
                        cx="36" cy="36" r={RADIUS}
                        fill="none" stroke="#C8873A" strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={CIRCUMFERENCE}
                        strokeDashoffset={offset}
                        className="progress-ring-circle"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display font-bold text-amber text-lg leading-none">{booksRead}</span>
                    <span className="text-dust text-[9px] mt-0.5">/ {booksGoal}</span>
                </div>
            </div>

            {/* Label */}
            <div className="flex-1 text-center sm:text-left">
                <p className="font-display font-bold text-parch text-lg leading-tight mb-0.5">
                    {new Date().getFullYear()} Reading Goal
                </p>
                <p className="text-dust text-sm">
                    You've read{" "}
                    <span className="text-amber font-medium">{booksRead} of {booksGoal} books</span>
                    {" "}this year — {Math.round(percent * 100)}% complete.{" "}
                    {onTrack ? "On track! 🎯" : "Keep going! 📖"}
                </p>
            </div>

            {/* Stats */}
            <div className="flex gap-4 flex-shrink-0">
                <div className="text-center">
                    <div className="font-display font-bold text-amber text-xl leading-none">{booksToGo}</div>
                    <div className="text-dust text-[10px] mt-1 font-mono">to go</div>
                </div>
                <div className="w-px bg-white/10" />
                <div className="text-center">
                    <div className="font-display font-bold text-sage text-xl leading-none">{avgRating}</div>
                    <div className="text-dust text-[10px] mt-1 font-mono">avg ★</div>
                </div>
                <div className="w-px bg-white/10" />
                <div className="text-center">
                    <div className="font-display font-bold text-parch text-xl leading-none">{genreCount}</div>
                    <div className="text-dust text-[10px] mt-1 font-mono">genres</div>
                </div>
            </div>

        </div>
    );
}
