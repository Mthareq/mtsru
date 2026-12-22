import { useEffect, useRef, useState } from 'react';

function AnimatedNumber({ value, animate }) {
    const [displayValue, setDisplayValue] = useState(animate ? 0 : value);
    const hasAnimated = useRef(false);
    const elRef = useRef(null);

    useEffect(() => {
        if (!animate) {
            setDisplayValue(value);
            return undefined;
        }

        const el = elRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') {
            setDisplayValue(value);
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    const duration = 1000;
                    const start = performance.now();

                    const step = (now) => {
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        setDisplayValue(Math.round(eased * value));
                        if (progress < 1) {
                            requestAnimationFrame(step);
                        }
                    };
                    requestAnimationFrame(step);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [value, animate]);

    return <span ref={elRef}>{displayValue}</span>;
}

export default function StatistikSection({ stats = {} }) {
    const {
        sectionIndex = '03',
        eyebrow = 'Dalam Angka',
        title = 'Prestasi &',
        highlightedWord = 'Pencapaian',
        subtitle = '',
        scrollAnimation = true,
        cards = [],
    } = stats;

    return (
        <section
            className="py-16 lg:py-24 text-white"
            style={{
                background: 'linear-gradient(135deg, #1F3112 0%, #2C4419 48%, #344F1F 100%)',
            }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <span className="w-7 h-7 rounded-full border border-accent/60 bg-accent/10 text-accent flex items-center justify-center shrink-0">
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
                            <span className="text-accent font-extrabold text-xs tracking-wider">
                                {sectionIndex}
                            </span>
                            <span className="w-8 h-[1px] bg-white/25" />
                            <span className="text-xs font-medium text-white/85">{eyebrow}</span>
                        </div>

                        <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-[42px] leading-tight tracking-tight">
                            <span className="text-white">{title} </span>
                            {highlightedWord && (
                                <span className="text-accent">{highlightedWord}</span>
                            )}
                        </h2>
                    </div>

                    {subtitle && (
                        <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm lg:text-right">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* 4 Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {cards.map((card, idx) => (
                        <div
                            key={idx}
                            className="rounded-2xl bg-white/[0.06] border border-white/15 p-7 backdrop-blur-sm hover:bg-white/[0.09] transition-colors"
                        >
                            <div className="w-11 h-11 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center p-2.5 mb-8">
                                <img
                                    src={`/images/admin/statistik/${card.icon_name || `card-${idx + 1}.svg`}`}
                                    alt=""
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <p className="font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-none">
                                <AnimatedNumber value={card.numeric_value} animate={scrollAnimation} />
                                <span className="text-accent">{card.suffix}</span>
                            </p>

                            <p className="mt-2.5 text-xs sm:text-[13px] font-medium text-white/80">
                                {card.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
