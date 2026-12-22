import { router } from '@inertiajs/react';

export default function DindingPrestasiSection({
    wall = {},
    options = {},
    schoolLogo = '/images/logo-mtsru.png',
    onOpenPoster,
}) {
    const {
        data = [],
        total = 0,
        current_page = 1,
        last_page = 1,
        prev_page_url = null,
        next_page_url = null,
    } = wall;

    const goToPage = (page) => {
        if (page < 1 || page > last_page || page === current_page) return;
        router.get('/prestasi', { page }, { preserveScroll: true });
    };

    const pages = Array.from({ length: last_page }, (_, i) => i + 1);

    return (
        <section className="bg-primary-deep text-white py-12 lg:py-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
                    <div>
                        <span className="block w-10 h-[2px] bg-white/30 mb-3" />
                        <h2 className="font-extrabold text-2xl sm:text-3xl tracking-tight">
                            <span className="text-white">Wajah Dibalik Setiap </span>
                            <span className="text-accent">Prestasi</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-accent">
                            <svg
                                className="w-4 h-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                            </svg>
                            <span>{total}</span>
                        </span>
                        <span className="w-16 h-[1px] bg-white/25 hidden sm:inline-block" />
                    </div>
                </div>

                {/* 4-Column Poster Grid */}
                {data.length === 0 ? (
                    <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-12 text-center text-xs text-white/75">
                        Belum ada poster prestasi yang ditampilkan.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {data.map((item) => (
                            <article
                                key={item.id}
                                onClick={() => onOpenPoster?.(item)}
                                className={`rounded-2xl bg-background border border-surface-alt overflow-hidden flex flex-col shadow-md transition-all ${
                                    options.lightbox
                                        ? 'cursor-pointer hover:-translate-y-1 hover:shadow-xl'
                                        : ''
                                }`}
                            >
                                {/* Mini Card Header */}
                                <div className="px-3.5 py-2.5 bg-white border-b border-surface-alt flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2 min-w-0">
                                        <img
                                            src={schoolLogo}
                                            alt=""
                                            className="w-5 h-5 object-contain rounded-full shrink-0"
                                        />
                                        <span className="text-[10px] font-extrabold text-primary truncate">
                                            MTs RU
                                        </span>
                                    </div>
                                    <span className="px-2 py-0.5 rounded-full bg-surface-alt text-primary text-[9px] font-bold shrink-0">
                                        {item.level}
                                    </span>
                                </div>

                                {/* Poster Body */}
                                <div className="relative aspect-[4/3] bg-primary-deep overflow-hidden">
                                    {item.photo_url && (
                                        <img
                                            src={item.photo_url}
                                            alt={item.competition_name}
                                            className="w-full h-full object-cover"
                                        />
                                    )}
                                    <div className="absolute inset-x-0 bottom-0 bg-primary/90 px-3.5 py-2">
                                        <p className="text-[11px] font-bold text-white line-clamp-1">
                                            {item.competition_name}
                                        </p>
                                    </div>
                                </div>

                                {/* Card Footer */}
                                <div className="px-3.5 py-3 bg-white flex items-center gap-2.5 mt-auto">
                                    <span className="w-7 h-7 rounded-full bg-accent text-primary-deep flex items-center justify-center shrink-0">
                                        <svg
                                            className="w-3.5 h-3.5"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.4"
                                        >
                                            <circle cx="12" cy="8" r="5" />
                                            <path d="M15 12.5 16.5 21l-4.5-2.5L7.5 21 9 12.5" />
                                        </svg>
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-xs font-extrabold text-primary truncate">
                                            {item.student_name}
                                        </p>
                                        <p className="text-[10px] text-text-secondary truncate">
                                            {item.award_title}
                                            {options.hashtag
                                                ? ` · #${item.field_category.replace(/\s+/g, '')}`
                                                : ''}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* Bottom Pagination */}
                {last_page > 1 && (
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                        <button
                            type="button"
                            disabled={!prev_page_url}
                            onClick={() => goToPage(current_page - 1)}
                            className="h-9 px-4 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40 cursor-pointer"
                        >
                            &lsaquo; Sebelumnya
                        </button>
                        {pages.map((p) => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => goToPage(p)}
                                className={`w-9 h-9 rounded-xl text-xs font-bold cursor-pointer ${
                                    p === current_page
                                        ? 'bg-accent text-primary-deep'
                                        : 'bg-white/10 border border-white/15 text-white hover:bg-white/20'
                                }`}
                            >
                                {p}
                            </button>
                        ))}
                        <button
                            type="button"
                            disabled={!next_page_url}
                            onClick={() => goToPage(current_page + 1)}
                            className="h-9 px-4 rounded-xl bg-white/10 border border-white/15 text-xs font-semibold text-white hover:bg-white/20 disabled:opacity-40 cursor-pointer"
                        >
                            Berikutnya &rsaquo;
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
