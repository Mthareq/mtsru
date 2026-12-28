import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function HeroSection({ hero = {}, marquee = {} }) {
    const { props } = usePage();
    const schoolLogo = props.school?.logo || '/images/logo-mtsru.png';
    const {
        visible = true,
        eyebrow = 'MTS Riyadlul Ulum · Bendungan',
        title = 'MTS Riyadlul Ulum',
        titleHighlight = '',
        slogan = 'Belajar, Berkarya, Berprestasi.',
        subtitle = '',
        ctaLabel = 'Kenali Sekolah Kami',
        ctaUrl = '/tentang-kami',
        secondaryCtaLabel = 'PSB Online',
        secondaryCtaUrl = '/ppdb',
        bannerImageUrl = '/images/admin/hero/lobby-default.png',
        bannerImages = [],
        bannerInterval = 3,
        badges = [],
        quickStats = [],
    } = hero;

    const slides =
        Array.isArray(bannerImages) && bannerImages.length > 0
            ? bannerImages
            : [bannerImageUrl];
    const [activeSlide, setActiveSlide] = useState(0);

    const intervalMs = Math.max(1, Number(bannerInterval) || 3) * 1000;

    useEffect(() => {
        if (slides.length <= 1) return;
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, intervalMs);
        return () => clearInterval(timer);
    }, [slides.length, intervalMs]);

    const marqueeItems = Array.isArray(marquee.items) ? marquee.items : [];
    const speedClass =
        marquee.speed === 'slow'
            ? 'animate-marquee-slow'
            : marquee.speed === 'fast'
              ? 'animate-marquee-fast'
              : 'animate-marquee-normal';

    const isExternal = (href) => /^https?:\/\//i.test(href || '');

    return (
        <div className={visible ? 'min-h-[calc(100vh-4rem)] flex flex-col' : ''}>
            {visible && (
                <section className="relative flex-1 overflow-hidden bg-primary-deep flex items-center">
                    {/* Background Image Slides (Crossfade 3s) */}
                    {slides.map((src, idx) => (
                        <img
                            key={`${src}-${idx}`}
                            src={src}
                            alt={title}
                            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
                                idx === activeSlide ? 'opacity-100' : 'opacity-0'
                            }`}
                        />
                    ))}

                    {/* Olive-Green Left-to-Right Gradient Overlay (sesuai FigCraft) */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                'linear-gradient(90deg, rgba(25, 41, 14, 0.98) 0%, rgba(44, 68, 25, 0.93) 42%, rgba(52, 79, 31, 0.65) 72%, rgba(52, 79, 31, 0.25) 100%)',
                        }}
                    />

                    <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-7">
                        <div className="max-w-2xl">
                            {/* Eyebrow */}
                            {eyebrow && (
                                <div className="inline-flex items-center gap-2.5 text-surface-alt/90 text-xs sm:text-[13px] font-medium mb-3">
                                    <span className="w-7 h-7 rounded-full border border-accent/60 bg-primary-deep/60 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                                        <img
                                            src={schoolLogo}
                                            alt="Logo MTS Riyadlul Ulum"
                                            className="w-full h-full object-contain rounded-full"
                                        />
                                    </span>
                                    <span>{eyebrow}</span>
                                </div>
                            )}

                            {/* Title */}
                            <h1 className="font-extrabold text-white text-4xl sm:text-5xl lg:text-[48px] leading-[1.08] tracking-tight">
                                <span>{title}</span>
                                {titleHighlight && (
                                    <span className="block text-accent">{titleHighlight}</span>
                                )}
                            </h1>

                            {/* Slogan */}
                            {slogan && (
                                <p className="mt-2.5 font-bold text-white/95 text-lg sm:text-[20px] leading-snug">
                                    {slogan}
                                </p>
                            )}

                            {/* Subtitle */}
                            {subtitle && (
                                <p className="mt-2 text-white/80 text-sm sm:text-[15px] leading-relaxed max-w-lg">
                                    {subtitle}
                                </p>
                            )}

                            {/* CTA Buttons */}
                            {(ctaLabel || secondaryCtaLabel) && (
                                <div className="mt-5 flex flex-wrap items-center gap-3.5">
                                    {ctaLabel &&
                                        (isExternal(ctaUrl) ? (
                                            <a
                                                href={ctaUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-wave group inline-flex items-center gap-3 rounded-full bg-white text-primary-deep font-bold text-xs sm:text-[13px] pl-6 pr-2.5 py-2.5 shadow-md"
                                            >
                                                <span className="btn-wave__fill text-accent" aria-hidden="true">
                                                    <svg className="btn-wave__crest" viewBox="0 0 200 20" preserveAspectRatio="none" focusable="false">
                                                        <path d="M0,20 L0,10 Q25,0 50,10 T100,10 T150,10 T200,10 L200,20 Z" fill="currentColor" />
                                                    </svg>
                                                </span>
                                                <span className="relative transition-colors duration-500 group-hover:text-primary-forest">
                                                    {ctaLabel}
                                                </span>
                                                <span className="relative w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center transition-all duration-300 ease-out group-hover:bg-primary-deep group-hover:text-accent group-hover:translate-x-1">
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
                                                className="btn-wave group inline-flex items-center gap-3 rounded-full bg-white text-primary-deep font-bold text-xs sm:text-[13px] pl-6 pr-2.5 py-2.5 shadow-md"
                                            >
                                                <span className="btn-wave__fill text-accent" aria-hidden="true">
                                                    <svg className="btn-wave__crest" viewBox="0 0 200 20" preserveAspectRatio="none" focusable="false">
                                                        <path d="M0,20 L0,10 Q25,0 50,10 T100,10 T150,10 T200,10 L200,20 Z" fill="currentColor" />
                                                    </svg>
                                                </span>
                                                <span className="relative transition-colors duration-500 group-hover:text-primary-forest">
                                                    {ctaLabel}
                                                </span>
                                                <span className="relative w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center transition-all duration-300 ease-out group-hover:bg-primary-deep group-hover:text-accent group-hover:translate-x-1">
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

                                    {secondaryCtaLabel &&
                                        (isExternal(secondaryCtaUrl) ? (
                                            <a
                                                href={secondaryCtaUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold text-xs sm:text-[13px] px-6 py-3 transition-colors"
                                            >
                                                {secondaryCtaLabel}
                                            </a>
                                        ) : (
                                            <Link
                                                href={secondaryCtaUrl || '/ppdb'}
                                                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold text-xs sm:text-[13px] px-6 py-3 transition-colors"
                                            >
                                                {secondaryCtaLabel}
                                            </Link>
                                        ))}
                                </div>
                            )}

                            {/* Divider */}
                            {quickStats.length > 0 && (
                                <>
                                    <div className="my-4 border-t border-white/15 max-w-md" />

                                    {/* 3 Quick Stats */}
                                    <div className="flex flex-wrap items-start gap-8 sm:gap-12">
                                        {quickStats.map((stat, idx) => (
                                            <div key={idx}>
                                                <p className="font-extrabold text-white text-2xl sm:text-[28px] leading-none tracking-tight">
                                                    {stat.numeric_value}
                                                    {stat.suffix}
                                                </p>
                                                <p className="mt-1 text-xs text-white/75 font-medium">
                                                    {stat.label}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {/* Accreditation Badges */}
                            {badges.length > 0 && (
                                <div className="mt-4 flex flex-wrap gap-2 max-w-lg">
                                    {badges.map((badge, idx) => (
                                        <span
                                            key={idx}
                                            className="inline-flex items-center rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-3.5 py-1 text-[11px] font-medium text-white/85"
                                        >
                                            {badge}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* Bottom Running Text Ticker */}
            {marqueeItems.length > 0 && (
                <div className="shrink-0 bg-primary-deep border-t border-white/10 py-2.5 overflow-hidden select-none">
                    <div className={`marquee-track flex w-max items-center ${speedClass}`}>
                        {[0, 1].map((dup) => (
                            <div key={dup} className="flex items-center shrink-0">
                                {marqueeItems.map((text, idx) => (
                                    <div key={`${dup}-${idx}`} className="flex items-center shrink-0">
                                        <span className="px-6 text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-surface-alt/90 whitespace-nowrap">
                                            {text}
                                        </span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
