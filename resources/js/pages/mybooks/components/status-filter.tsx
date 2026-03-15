type BookStatus = "all" | "read" | "reading" | "dnf" | "wishlist";

interface BookCounts {
    read?: number;
    reading?: number;
    dnf?: number;
    wishlist?: number;
}

interface Props {
    status: BookStatus;
    totalCount: number;
    bookCounts: BookCounts;
    onStatusChange: (status: BookStatus) => void;
}

const filters: { label: string; value: BookStatus }[] = [
    { label: "All",      value: "all"      },
    { label: "Read",     value: "read"     },
    { label: "Reading",  value: "reading"  },
    { label: "DNF",      value: "dnf"      },
    { label: "Wishlist", value: "wishlist" },
];

export default function StatusFilters({ status, totalCount, bookCounts, onStatusChange }: Props) {
    const getCount = (value: BookStatus) => {
        if (value === "all") {
            return totalCount;
        }

        return bookCounts[value] ?? 0;
    };

    return (
        <div className="flex flex-wrap gap-2" id="status-filters">
            {filters.map(({ label, value }) => (
                <button
                    key={value}
                    onClick={() => onStatusChange(value)}
                    className={`filter-btn text-xs font-mono px-3 py-1.5 rounded-lg ${
                        status === value ? "active" : "text-dust"
                    }`}
                >
                    {label}{" "}
                    <span className={`ml-1 ${value === "all" ? "text-dust" : ""}`}>
            {getCount(value)}
          </span>
                </button>
            ))}
        </div>
    );
}
