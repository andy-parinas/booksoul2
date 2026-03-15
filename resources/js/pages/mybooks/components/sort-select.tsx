type SortValue =
    | "created_at|desc"
    | "rating|desc"
    | "title|asc"
    | "title|desc"
    | "author|asc"
    | "author|desc";

interface Props {
    sortValue: SortValue;
    onSortChange: (value: SortValue) => void;
}

const sortOptions: { label: string; value: SortValue }[] = [
    { label: "Recently Added", value: "created_at|desc" },
    { label: "Highest Rated",  value: "rating|desc"     },
    { label: "Title A–Z",      value: "title|asc"       },
    { label: "Title Z–A",      value: "title|desc"      },
    { label: "Author A–Z",     value: "author|asc"      },
    { label: "Author Z–A",     value: "author|desc"     },
];

export default function SortSelect({ sortValue, onSortChange }: Props) {
    return (
        <div>
            <select
                value={sortValue}
                onChange={(e) => onSortChange(e.target.value as SortValue)}
                className="field text-xs font-mono px-3 py-1.5 rounded-lg cursor-pointer"
            >
                {sortOptions.map(({ label, value }) => (
                    <option key={value} value={value}>
                        {label}
                    </option>
                ))}
            </select>
        </div>
    );
}
