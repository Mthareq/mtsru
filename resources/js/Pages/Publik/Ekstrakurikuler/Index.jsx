import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import PublikLayout from '../../../Layouts/PublikLayout';

function CategoryIcon({ name, className = 'w-4 h-4' }) {
    switch (name) {
        case 'dumbbell':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
                    <path d="M3 9v6M6.5 6.5v11M17.5 6.5v11M21 9v6M6.5 12h11" />
                </svg>
            );
        case 'music':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
                    <path d="M9 17V5l11-2v12" />
                    <circle cx="6" cy="17" r="3" />
                    <circle cx="17" cy="15" r="3" />
                </svg>
            );
        case 'camera':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
                    <rect x="3" y="6" width="18" height="14" rx="2" />
                    <circle cx="12" cy="13" r="3.5" />
                </svg>
            );
        case 'heart':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
                    <path d="M20.5 5.5a5.2 5.2 0 0 0-7.4 0L12 6.6l-1.1-1.1a5.2 5.2 0 0 0-7.4 7.4L12 21l8.5-8.1a5.2 5.2 0 0 0 0-7.4Z" />
                </svg>
            );
        case 'book':
        default:
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className}>
                    <path d="M12 6.5C10.5 5 8.5 4.5 5 4.5v13c3.5 0 5.5.5 7 2 1.5-1.5 3.5-2 7-2v-13c-3.5 0-5.5.5-7 2Z" />
                    <path d="M12 6.5v13" />
                </svg>
            );
    }
}

export default function Index({ hero = {}, categories = [], totalEkskul = 0 }) {
    const { props } = usePage();
    const schoolLogo = props.school?.logo || '/images/logo-mtsru.png';
    const [activeCategoryId, setActiveCategoryId] = useState('all');
    const [selectedEkskul, setSelectedEkskul] = useState(null);

    const heroSlides =
        Array.isArray(hero.bannerImages) && hero.bannerImages.length > 0
            ? hero.bannerImages
            : [hero.bannerImageUrl || '/images/admin/hero/lobby-default.png'];
    const [activeHeroSlide, setActiveHeroSlide] = useState(0);

    const heroIntervalMs = Math.max(1, Number(hero.bannerInterval) || 3) * 1000;

    useEffect(() => {
        if (heroSlides.length <= 1) return;
        const timer = setInterval(() => {
            setActiveHeroSlide((prev) => (prev + 1) % heroSlides.length);
        }, heroIntervalMs);
        return () => clearInterval(timer);
    }, [heroSlides.length, heroIntervalMs]);

    const visibleCategories =
        activeCategoryId === 'all'
            ? categories
            : categories.filter((c) => c.id === activeCategoryId);

    return (
        <PublikLayout title={`${hero.title || 'Ekstrakurikuler'} — MTS Riyadlul Ulum`}>
            {/* HERO SECTION (mengikuti pola Hero Beranda) */}
            <section className="relative overflow-hidden bg-primary-deep min-h-[calc(100vh-4rem)] flex items-center">
                {heroSlides.map((src, idx) => (
                    <img
                        key={`${src}-${idx}`}
                        src={src}
                        alt={hero.title || 'Ekstrakurikuler'}
                        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
                            idx === activeHeroSlide ? 'opacity-100' : 'opacity-0'
                        }`}
                    />
                ))}

                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(90deg, rgba(25, 41, 14, 0.98) 0%, rgba(44, 68, 25, 0.93) 42%, rgba(52, 79, 31, 0.65) 72%, rgba(52, 79, 31, 0.25) 100%)',
                    }}
                />

                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                    <div className="max-w-2xl">
                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2.5 text-surface-alt/90 text-xs sm:text-[13px] font-medium mb-5">
                            <span className="w-7 h-7 rounded-full border border-accent/60 bg-primary-deep/60 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                                <img
                                    src={schoolLogo}
                                    alt="Logo MTS Riyadlul Ulum"
                                    className="w-full h-full object-contain rounded-full"
                                />
                            </span>
                            <span>{hero.eyebrow || 'Aktivitas Siswa'}</span>
                        </div>

                        {/* Title */}
                        <h1 className="font-extrabold text-white text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight">
                            {hero.title || 'Ekstrakurikuler'}
                        </h1>

                        {/* Subtitle */}
                        {hero.subtitle && (
                            <p className="mt-4 text-white/80 text-sm sm:text-[15px] leading-relaxed max-w-lg">
                                {hero.subtitle}
                            </p>
                        )}

                        {/* CTA Buttons */}
                        <div className="mt-8 flex flex-wrap items-center gap-3.5">
                            <a
                                href="#kategori-ekskul"
                                className="inline-flex items-center gap-3 rounded-full bg-white hover:bg-background text-primary-deep font-bold text-xs sm:text-[13px] pl-6 pr-2.5 py-2.5 shadow-md transition-colors"
                            >
                                <span>Jelajahi ekskul</span>
                                <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center">
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M12 5v14M5 12l7 7 7-7" />
                                    </svg>
                                </span>
                            </a>

                            <Link
                                href="/prestasi"
                                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold text-xs sm:text-[13px] px-6 py-3 transition-colors"
                            >
                                Prestasi siswa
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 01: PILIH EKSKUL — KATEGORI EKSTRAKURIKULER */}
            <section id="kategori-ekskul" className="scroll-mt-16 bg-background py-14 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Row */}
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
                        <div>
                            <div className="flex items-center gap-2.5 mb-3">
                                <span className="w-7 h-7 rounded-full bg-primary text-accent flex items-center justify-center shrink-0">
                                    <svg
                                        className="w-3.5 h-3.5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                                    </svg>
                                </span>
                                <span className="text-primary font-extrabold text-xs tracking-wider">
                                    01
                                </span>
                                <span className="w-8 h-[1px] bg-surface-alt" />
                                <span className="text-xs font-medium text-text-secondary">
                                    Pilih Ekskul
                                </span>
                            </div>

                            <h2 className="font-extrabold text-3xl sm:text-4xl text-primary tracking-tight leading-tight">
                                Kategori Ekstrakurikuler
                            </h2>
                        </div>

                        <div className="lg:text-right">
                            <p className="text-xs font-extrabold text-primary">
                                {totalEkskul} ekskul &middot; {categories.length} kategori
                            </p>
                            <p className="text-xs text-text-secondary mt-0.5">
                                Pilih kategori yang sesuai dengan minat dan bakat Anda.
                            </p>
                        </div>
                    </div>

                    {/* Filter Pills */}
                    {categories.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2.5 mb-10">
                            <button
                                type="button"
                                onClick={() => setActiveCategoryId('all')}
                                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                                    activeCategoryId === 'all'
                                        ? 'bg-primary text-white shadow-sm'
                                        : 'bg-white border border-surface-alt text-primary hover:border-primary'
                                }`}
                            >
                                Semua Kategori ({totalEkskul})
                            </button>

                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setActiveCategoryId(cat.id)}
                                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                                        activeCategoryId === cat.id
                                            ? 'bg-primary text-white shadow-sm'
                                            : 'bg-white border border-surface-alt text-primary hover:border-primary'
                                    }`}
                                >
                                    <CategoryIcon name={cat.icon_name} className="w-3.5 h-3.5" />
                                    <span>{cat.name}</span>
                                    <span className="opacity-70">{cat.ekskul_count}</span>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Category Groups */}
                    {visibleCategories.length === 0 ? (
                        <div className="rounded-[24px] bg-white border border-surface-alt p-12 text-center shadow-sm">
                            <p className="font-extrabold text-base text-primary">
                                Belum Ada Ekstrakurikuler Aktif
                            </p>
                            <p className="mt-1 text-xs text-text-secondary">
                                Data ekstrakurikuler yang diaktifkan di panel admin akan tampil di halaman ini.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-12">
                            {visibleCategories.map((category) => (
                                <div key={category.id}>
                                    {/* Category Title Row */}
                                    <div className="flex items-center gap-3 mb-6">
                                        <span className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
                                            <CategoryIcon name={category.icon_name} className="w-4 h-4" />
                                        </span>
                                        <h3 className="font-extrabold text-lg text-primary">
                                            {category.name}
                                        </h3>
                                        <span className="px-2.5 py-0.5 rounded-full bg-surface-alt text-[11px] font-bold text-primary">
                                            {category.ekskul_count}
                                        </span>
                                    </div>

                                    {/* 3-Column Ekskul Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {category.items.map((item) => (
                                            <article
                                                key={item.id}
                                                className="rounded-[24px] bg-white border border-surface-alt overflow-hidden flex flex-col shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-md transition-all"
                                            >
                                                {/* Card Image Header */}
                                                <div className="relative aspect-[16/10] bg-primary-deep overflow-hidden">
                                                    <img
                                                        src={item.thumbnail_url}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <div
                                                        className="absolute inset-0"
                                                        style={{
                                                            background:
                                                                'linear-gradient(180deg, rgba(31,49,18,0.12) 35%, rgba(31,49,18,0.92) 100%)',
                                                        }}
                                                    />

                                                    {/* Top-left student count pill */}
                                                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-primary-deep/80 backdrop-blur-sm border border-white/15 px-3 py-1 text-[11px] font-bold text-white">
                                                        <svg
                                                            className="w-3.5 h-3.5 text-accent"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                                            <circle cx="9" cy="7" r="4" />
                                                            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                                        </svg>
                                                        <span>{item.member_count} siswa</span>
                                                    </span>

                                                    {/* Bottom-left Title */}
                                                    <h4 className="absolute inset-x-4 bottom-3.5 font-extrabold text-base text-white leading-snug line-clamp-2">
                                                        {item.name}
                                                    </h4>
                                                </div>

                                                {/* Card Details */}
                                                <div className="p-5 flex-1 flex flex-col gap-3">
                                                    <div className="flex items-start gap-2.5 text-xs">
                                                        <svg
                                                            className="w-4 h-4 text-accent-dark mt-0.5 shrink-0"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                        >
                                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                                            <circle cx="12" cy="7" r="4" />
                                                        </svg>
                                                        <div>
                                                            <p className="text-[10px] font-bold uppercase tracking-wider text-accent-dark">
                                                                PEMBINA
                                                            </p>
                                                            <p className="font-semibold text-primary">
                                                                {item.advisor_name || '-'}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-start gap-2.5 text-xs">
                                                        <svg
                                                            className="w-4 h-4 text-accent-dark mt-0.5 shrink-0"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                        >
                                                            <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z" />
                                                            <circle cx="12" cy="10" r="3" />
                                                        </svg>
                                                        <div>
                                                            <p className="text-[10px] font-bold uppercase tracking-wider text-accent-dark">
                                                                TEMPAT
                                                            </p>
                                                            <p className="font-semibold text-primary">
                                                                {item.venue || '-'}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-start gap-2.5 text-xs">
                                                        <svg
                                                            className="w-4 h-4 text-accent-dark mt-0.5 shrink-0"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                        >
                                                            <circle cx="12" cy="12" r="10" />
                                                            <polyline points="12 6 12 12 16 14" />
                                                        </svg>
                                                        <div>
                                                            <p className="text-[10px] font-bold uppercase tracking-wider text-accent-dark">
                                                                WAKTU
                                                            </p>
                                                            <p className="font-semibold text-primary">
                                                                {item.schedule_time || '-'}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="pt-2 mt-auto">
                                                        <button
                                                            type="button"
                                                            onClick={() => setSelectedEkskul(item)}
                                                            className="w-full inline-flex items-center justify-between rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs pl-5 pr-2 py-2 transition-colors cursor-pointer"
                                                        >
                                                            <span>Lihat Selengkapnya</span>
                                                            <span className="w-7 h-7 rounded-full bg-primary-deep text-accent flex items-center justify-center shrink-0">
                                                                <svg
                                                                    className="w-3.5 h-3.5"
                                                                    viewBox="0 0 24 24"
                                                                    fill="none"
                                                                    stroke="currentColor"
                                                                    strokeWidth="2.4"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                >
                                                                    <path d="M5 12h14M13 5l7 7-7 7" />
                                                                </svg>
                                                            </span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Detail Modal */}
            {selectedEkskul && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4">
                    <div className="bg-white border border-surface-alt rounded-[24px] w-full max-w-lg overflow-hidden shadow-xl">
                        <div className="relative h-52 bg-primary-deep">
                            <img
                                src={selectedEkskul.thumbnail_url}
                                alt={selectedEkskul.name}
                                className="w-full h-full object-cover"
                            />
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        'linear-gradient(180deg, rgba(31,49,18,0.15) 30%, rgba(31,49,18,0.92) 100%)',
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setSelectedEkskul(null)}
                                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/40 text-white hover:bg-black/60 flex items-center justify-center font-bold cursor-pointer"
                            >
                                &times;
                            </button>
                            <div className="absolute inset-x-5 bottom-4 text-white">
                                <span className="inline-block rounded-full bg-accent text-primary-deep px-3 py-0.5 text-[10px] font-extrabold mb-1.5">
                                    {selectedEkskul.member_count} Siswa Aktif
                                </span>
                                <h3 className="font-extrabold text-xl leading-snug">
                                    {selectedEkskul.name}
                                </h3>
                            </div>
                        </div>

                        <div className="p-6 space-y-4">
                            {selectedEkskul.tagline && (
                                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                                    {selectedEkskul.tagline}
                                </p>
                            )}

                            <div className="rounded-2xl bg-background border border-surface-alt p-4 space-y-2 text-xs">
                                <p>
                                    <span className="font-bold text-primary">Pembina:</span>{' '}
                                    <span className="text-text-main">{selectedEkskul.advisor_name || '-'}</span>
                                </p>
                                <p>
                                    <span className="font-bold text-primary">Tempat:</span>{' '}
                                    <span className="text-text-main">{selectedEkskul.venue || '-'}</span>
                                </p>
                                <p>
                                    <span className="font-bold text-primary">Jadwal:</span>{' '}
                                    <span className="text-text-main">{selectedEkskul.schedule_time || '-'}</span>
                                </p>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => setSelectedEkskul(null)}
                                    className="h-9 px-5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold cursor-pointer"
                                >
                                    Tutup
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </PublikLayout>
    );
}
