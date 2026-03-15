import debounce from "lodash.debounce";
import { useEffect, useMemo, useState } from 'react';

interface Props {
    onSearch: (value: string) => void;
    debounceMs?: number;
}

export default function LibrarySearch({ onSearch, debounceMs = 300 }: Props) {
    const [value, setValue] = useState("");

    const debouncedSearch = useMemo(
        () => debounce((v: string) => onSearch(v), debounceMs),
        [onSearch, debounceMs]
    );

    //Cleanup
    useEffect(() => {
        return () => debouncedSearch.cancel();
    }, [debouncedSearch]);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setValue(e.target.value);
        debouncedSearch(e.target.value);
    }


    return (
        <div className="relative">
            <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dust pointer-events-none"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
            </svg>
            <input
                id="search-input"
                type="text"
                value={value}
                onChange={handleChange}
                placeholder="Search your library…"
                className="field w-full rounded-xl pl-10 pr-4 py-3 text-sm font-body"
            />
        </div>
    );
}
