

const bookSpines = [
    { title: "Crime & Punishment", bg: "#2A1A0A", color: "#8A6A3A", height: "h-40", animation: "animate-rise-1" },
    { title: "The Stranger",       bg: "#1A2618", color: "#4A7C5A", height: "h-52", animation: "animate-rise-2" },
    { title: "Blood Meridian",     bg: "#261A10", color: "#9A7040", height: "h-36", animation: "animate-rise-3" },
    { title: "Invisible Man",      bg: "#1C1220", color: "#6A5A8A", height: "h-56", animation: "animate-rise-4" },
    { title: "The Trial",          bg: "#201414", color: "#8A4A3A", height: "h-44", animation: "animate-rise-5" },
];

const stats = [
    { value: "14k+",  label: "Readers" },
    { value: "200k+", label: "Books Analysed" },
    { value: "38",    label: "Archetypes" },
];

export default function SideBranding() {

    return (
        <aside className="hidden lg:flex lg:w-[52%] relative flex-col justify-between bg-panel border-r border-amber/[0.12] px-14 py-12 overflow-hidden">

            {/* Ambient glow */}
            <div className="glow-blob" />

            {/* Vertical accent rule */}
            <div className="absolute left-14 top-28 bottom-24 w-px bg-gradient-to-b from-transparent via-amber/[0.22] to-transparent" />

            {/* Book spines */}
            <div className="absolute right-16 top-1/2 -translate-y-1/2 flex gap-3 items-end">
                {bookSpines.map(({ title, bg, color, height, animation }) => (
                    <div
                        key={title}
                        className={`spine ${animation} opacity-0 ${height} w-8 px-2 py-5 font-display text-[9px] tracking-[1.8px]`}
                        style={{ backgroundColor: bg, color }}
                    >
                        {title}
                    </div>
                ))}
            </div>

            {/* Logo */}
            <div className="animate-fade-up relative z-10 flex items-center gap-3">
                <div className="archetype-ring w-9 h-9 rounded-full p-[2.5px] flex-shrink-0">
                    <div className="bg-ink rounded-full w-full h-full flex items-center justify-center text-sm">
                        📖
                    </div>
                </div>
                <span className="font-display font-bold text-xl tracking-tight">BookSoul</span>
            </div>

            {/* Hero quote */}
            <div className="animate-fade-up-2 relative z-10 pl-6">
                <blockquote className="font-display text-[28px] xl:text-[33px] italic font-normal leading-[1.42] text-parch mb-5">
                    "A reader lives a thousand lives before he dies. The man who never reads lives only{" "}
                    <span className="text-amber not-italic font-bold">one.</span>"
                </blockquote>
                <cite className="not-italic text-[10px] tracking-[2px] uppercase text-dust">
                    George R.R. Martin
                </cite>
            </div>

            {/* Bottom stats */}
            <div className="animate-fade-up-3 relative z-10">
                <p className="text-dust text-[13px] leading-relaxed max-w-[280px] mb-5">
                    Discover who you are through the books you love. Your reading history reveals more than you think.
                </p>
                <div className="flex gap-8">
                    {stats.map(({ value, label }) => (
                        <div key={label}>
                            <div className="font-display font-bold text-[22px] text-amber leading-none">{value}</div>
                            <div className="text-dust text-[10px] mt-1 tracking-wide">{label}</div>
                        </div>
                    ))}
                </div>
            </div>

        </aside>
    )
}
