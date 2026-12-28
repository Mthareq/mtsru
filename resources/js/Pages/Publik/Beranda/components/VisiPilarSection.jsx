import { Link } from '@inertiajs/react';

export default function VisiPilarSection({ vision = {} }) {
    const {
        sectionIndex = '01',
        sectionTitle = 'Visi Kami',
        visionStatement = 'Menciptakan lingkungan pendidikan yang positif, bersemangat, serta menginspirasi.',
        highlightedWords = [],
        subtitle = '',
        ctaLabel = 'Tentang Sekolah',
        ctaUrl = '/tentang-kami',
        kepalaPhotoUrl = '/images/admin/pilar/kepala-default.png',
        kepalaJabatan = 'Kepala Madrasah MTS Riyadlul Ulum',
        kepalaNama = '',
        pillars = [],
    } = vision;

    const normalizedHighlights = new Set(
        (Array.isArray(highlightedWords) ? highlightedWords : [])
            .map((w) => String(w || '').trim().toLowerCase())
            .filter(Boolean)
    );

    const renderHighlightedStatement = (text) => {
        if (!text) return null;
        return text.split(/\s+/).map((word, idx, arr) => {
            const clean = word.toLowerCase();
            const cleanNoPunct = clean.replace(/[.,!?;:]+$/, '');
            const isHighlighted =
                normalizedHighlights.has(clean) || normalizedHighlights.has(cleanNoPunct);

            return (
                <span key={idx} className={isHighlighted ? 'text-accent-dark' : 'text-primary'}>
                    {word}
                    {idx < arr.length - 1 ? ' ' : ''}
                </span>
            );
        });
    };

    const isExternal = (href) => /^https?:\/\//i.test(href || '');

    return (
        <section className="bg-background py-16 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                    {/* Left Column: Portrait Photo + Name Overlay */}
                    <div className="lg:col-span-5">
                        <div className="group relative rounded-[28px] overflow-hidden bg-primary-deep aspect-[4/5] shadow-md">
                            <img
                                src={kepalaPhotoUrl}
                                alt={kepalaNama || kepalaJabatan}
                                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                            />
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        'linear-gradient(180deg, rgba(31,49,18,0.02) 45%, rgba(31,49,18,0.88) 85%, rgba(31,49,18,0.96) 100%)',
                                }}
                            />
                            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-8 text-white">
                                <p className="text-xs sm:text-[13px] text-white/80 font-medium">
                                    {kepalaJabatan}
                                </p>
                                <p className="mt-1 text-xl sm:text-2xl font-extrabold tracking-tight">
                                    {kepalaNama}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Vision Statement & 4 Pillars */}
                    <div className="lg:col-span-7 flex flex-col items-start">
                        {/* Eyebrow Row */}
                        <div className="flex items-center gap-2.5 mb-5">
                            <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 bg-white">
                                <img
                                    src="/images/logo-mtsru.png"
                                    alt="Logo MTS Riyadlul Ulum"
                                    className="w-full h-full object-contain p-0.5"
                                />
                            </span>
                            <span className="px-3 py-1 rounded-full bg-primary-deep text-accent font-extrabold text-[11px] tracking-wider">
                                {sectionIndex}
                            </span>
                            <span className="w-8 h-[1px] bg-surface-alt" />
                            <span className="text-xs font-semibold text-text-secondary">
                                {sectionTitle}
                            </span>
                        </div>

                        {/* Vision Statement */}
                        <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-[1.14] tracking-tight">
                            {renderHighlightedStatement(visionStatement)}
                        </h2>

                        {/* Subtitle */}
                        {subtitle && (
                            <p className="mt-4 text-sm sm:text-[15px] text-text-secondary leading-relaxed max-w-xl">
                                {subtitle}
                            </p>
                        )}

                        {/* 2x2 Pillar Cards Grid */}
                        {pillars.length > 0 && (
                            <div className="mt-8 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {pillars.map((pillar, idx) => (
                                    <div
                                        key={idx}
                                        className="group relative rounded-2xl bg-surface-alt/45 border border-surface-alt p-5 flex items-start gap-4 transition-colors duration-300 hover:bg-surface-alt/70"
                                    >
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-primary [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-500 ease-out group-hover:[clip-path:inset(0_0%_0_0)] motion-reduce:transition-none motion-reduce:group-hover:[clip-path:inset(0_0%_0_0)]"
                                        />
                                        <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shrink-0 p-2.5">
                                            <img
                                                src={`/images/admin/pilar/${pillar.icon_name || `pilar-${idx + 1}.svg`}`}
                                                alt=""
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-bold text-primary text-sm leading-snug">
                                                {pillar.title}
                                            </h3>
                                            <p className="mt-1 text-xs text-text-secondary leading-relaxed">
                                                {pillar.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* CTA Button */}
                        {ctaLabel &&
                            (isExternal(ctaUrl) ? (
                                <a
                                    href={ctaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-wave group mt-8 inline-flex items-center gap-3 rounded-full bg-primary text-white font-bold text-xs sm:text-[13px] pl-6 pr-2.5 py-2.5 shadow-sm"
                                >
                                    <span className="btn-wave__fill text-accent" aria-hidden="true">
                                        <svg className="btn-wave__crest" viewBox="0 0 200 20" preserveAspectRatio="none" focusable="false">
                                            <path d="M0,20 L0,10 Q25,0 50,10 T100,10 T150,10 T200,10 L200,20 Z" fill="currentColor" />
                                        </svg>
                                    </span>
                                    <span className="relative transition-colors duration-500 group-hover:text-primary-deep">
                                        {ctaLabel}
                                    </span>
                                    <span className="relative w-7 h-7 rounded-full bg-primary-deep text-accent flex items-center justify-center transition-transform duration-300 ease-out group-hover:translate-x-1">
                                        <svg
                                            className="w-4 h-4"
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
                                </a>
                            ) : (
                                <Link
                                    href={ctaUrl || '/tentang-kami'}
                                    className="btn-wave group mt-8 inline-flex items-center gap-3 rounded-full bg-primary text-white font-bold text-xs sm:text-[13px] pl-6 pr-2.5 py-2.5 shadow-sm"
                                >
                                    <span className="btn-wave__fill text-accent" aria-hidden="true">
                                        <svg className="btn-wave__crest" viewBox="0 0 200 20" preserveAspectRatio="none" focusable="false">
                                            <path d="M0,20 L0,10 Q25,0 50,10 T100,10 T150,10 T200,10 L200,20 Z" fill="currentColor" />
                                        </svg>
                                    </span>
                                    <span className="relative transition-colors duration-500 group-hover:text-primary-deep">
                                        {ctaLabel}
                                    </span>
                                    <span className="relative w-7 h-7 rounded-full bg-primary-deep text-accent flex items-center justify-center transition-transform duration-300 ease-out group-hover:translate-x-1">
                                        <svg
                                            className="w-4 h-4"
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
                                </Link>
                            ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
