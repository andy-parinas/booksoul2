type ViewType = "grid" | "list";

interface Props {
    viewType: ViewType;
    onViewTypeChange: (viewType: ViewType) => void;
}

const GridIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
        />
    </svg>
);

const ListIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
            strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
        />
    </svg>
);

const views: { value: ViewType; title: string; icon: React.ReactNode }[] = [
    { value: "grid", title: "Grid view", icon: <GridIcon /> },
    { value: "list", title: "List view", icon: <ListIcon /> },
];

export default function ViewToggle({ viewType, onViewTypeChange }: Props) {
    return (
        <div className="flex items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden">
            {views.map(({ value, title, icon }) => (
                <button
                    key={value}
                    id={`btn-${value}`}
                    onClick={() => onViewTypeChange(value)}
                    title={title}
                    className={`view-btn p-2 transition-all ${
                        viewType === value ? "active" : "text-dust"
                    }`}
                >
                    {icon}
                </button>
            ))}
        </div>
    );
}
