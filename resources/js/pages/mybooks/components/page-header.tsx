

export default function PageHeader(){

    return(
        <div className="animate-fade-up flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
                <p className="text-xs font-mono text-amber tracking-widest uppercase mb-1.5 flex items-center gap-2">
                    <span className="block w-4 h-px bg-amber"></span>
                    Reading Library
                </p>
                <h1 className="font-display text-4xl md:text-5xl font-black text-parch leading-tight">
                    My <em className="text-amber">Books</em>
                </h1>
            </div>

            <button
                className="flex items-center gap-2.5 bg-amber hover:bg-amber/90
                   text-ink font-semibold text-sm px-5 py-3 rounded-xl
                   hover:shadow-amber hover:-translate-y-px active:translate-y-0
                   transition-all duration-200 relative overflow-hidden self-start md:self-auto">
                    <span
                        className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent pointer-events-none"></span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
                Add a Book
            </button>
        </div>
    )
}
