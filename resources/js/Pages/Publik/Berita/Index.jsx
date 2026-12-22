import { Link, router } from '@inertiajs/react';
import PublikLayout from '../../../Layouts/PublikLayout';

export default function Index({ beritaList = {}, search = '' }) {
    const {
        data = [],
        from = 0,
        to = 0,
        total = 0,
        current_page = 1,
        last_page = 1,
        prev_page_url = null,
        next_page_url = null,
    } = beritaList;

    const goToPage = (page) => {
        if (page < 1 || page > last_page || page === current_page) return;
        router.get('/berita', { ...(search ? { q: search } : {}), page });
    };

    const pages = Array.from({ length: last_page }, (_, i) => i + 1);

    return (
        <PublikLayout title="Berita Terbaru — MTS Riyadlul Ulum">
            <section className="bg-background py-10 lg:py-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
                        <div className="flex items-center gap-3">
                            <span className="w-[3px] h-6 rounded-full bg-primary" />
                            <h1 className="font-extrabold text-xl sm:text-2xl text-primary tracking-tight">
                                Berita Terbaru
                            </h1>
                        </div>

                        <p className="text-xs text-text-secondary font-medium">
                            {total > 0
                                ? `Menampilkan ${from}–${to} dari ${total} berita`
                                : 'Belum ada berita yang dipublikasikan'}
                        </p>
                    </div>

                    {/* News Grid */}
                    {data.length === 0 ? (
                        <div className="rounded-[24px] bg-white border border-surface-alt p-12 text-center shadow-sm">
                            <p className="font-extrabold text-base text-primary">
                                Belum Ada Berita Ditemukan
                            </p>
                            <p className="mt-1 text-xs text-text-secondary">
                                Berita yang sudah diterbitkan dari panel admin akan otomatis tampil di halaman ini.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {data.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/berita/${item.slug}`}
                                    className="group rounded-[20px] bg-white border border-surface-alt hover:border-primary/40 overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-md transition-all"
                                >
                                    <div className="aspect-[4/3] bg-surface-alt/40 overflow-hidden">
                                        <img
                                            src={item.cover_image_url}
                                            alt={item.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>

                                    <div className="p-5 flex-1 flex flex-col">
                                        <h2 className="font-extrabold text-[14px] text-primary leading-snug line-clamp-2 group-hover:text-primary-hover transition-colors">
                                            {item.title}
                                        </h2>

                                        {item.excerpt && (
                                            <p className="mt-2 text-xs text-text-secondary leading-relaxed line-clamp-3 flex-1">
                                                {item.excerpt}
                                            </p>
                                        )}

                                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-accent-dark group-hover:text-primary transition-colors">
                                            <span>Baca Selengkapnya</span>
                                            <span className="transition-transform group-hover:translate-x-0.5">
                                                &rarr;
                                            </span>
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {last_page > 1 && (
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                            <button
                                type="button"
                                disabled={!prev_page_url}
                                onClick={() => goToPage(current_page - 1)}
                                className="h-9 px-4 rounded-xl bg-white border border-surface-alt text-xs font-semibold text-primary-soft hover:border-primary hover:text-primary disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                            >
                                &lsaquo; Sebelumnya
                            </button>

                            {pages.map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => goToPage(p)}
                                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                                        p === current_page
                                            ? 'bg-primary text-white shadow-sm'
                                            : 'bg-white border border-surface-alt text-primary hover:border-primary'
                                    }`}
                                >
                                    {p}
                                </button>
                            ))}

                            <button
                                type="button"
                                disabled={!next_page_url}
                                onClick={() => goToPage(current_page + 1)}
                                className="h-9 px-4 rounded-xl bg-white border border-surface-alt text-xs font-semibold text-primary hover:border-primary disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                            >
                                Berita lainnya &rsaquo;
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </PublikLayout>
    );
}
