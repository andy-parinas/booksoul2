import { router } from '@inertiajs/react';
import type { Paginated } from '@/types';

interface Props<T> {
    data: Paginated<T>;
}

export default function Pagination<T>({ data }: Props<T>) {
    if (data.last_page <= 1){
        return null;
    }

    function handlePageClick(url: string | null) {
        if (!url) {
            return;
        }

        router.get(url, {}, { preserveState: true, preserveScroll: true });
    }

    return (
        <div className="mt-6 flex items-center justify-center gap-1">
            {data.links.map((link, index) => (
                <button
                    key={index}
                    onClick={() => handlePageClick(link.url)}
                    disabled={!link.url || link.active}
                    className={`
            px-3 py-1.5 text-xs font-mono rounded-lg transition-all
            ${link.active
                        ? "filter-btn active"
                        : link.url
                            ? "filter-btn text-dust hover:text-parch"
                            : "text-dust/30 cursor-not-allowed"
                    }
          `}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    );
}
