import { useState } from 'react';

const SEGMENT_COLORS = [
    '#4A6B2F',
    '#5C803B',
    '#6F944A',
    '#83A55F',
    '#96B475',
    '#A9C38C',
    '#B8CE9F',
    '#C7D9B3',
];

export default function SebaranLulusanSection({ sebaran = {} }) {
    const {
        sectionIndex = '04',
        sectionTitle = 'Sebaran Lulusan',
        headingTitle = 'Ke mana lulusan kami melanjutkan.',
        subtitle = '',
        highlightTop = true,
        autoPercent = true,
        defaultYear = '',
        batches = [],
    } = sebaran;

    const initialIdx = Math.max(
        0,
        batches.findIndex((b) => b.academicYear === defaultYear)
    );
    const [selectedBatchIdx, setSelectedBatchIdx] = useState(initialIdx);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const activeBatch = batches[selectedBatchIdx] || batches[0];
    if (!activeBatch) return null;

    const {
        academicYear,
        totalGraduates = 1,
        negeriCount = 0,
        swastaCount = 0,
        abroadCount = 0,
        otherCount = 0,
        schools = [],
    } = activeBatch;

    const safeTotal = Math.max(
        1,
        Number(totalGraduates) ||
            schools.reduce((acc, s) => acc + Number(s.student_count || 0), 0)
    );

    const formatPercent = (count) => {
        const pct = (Number(count || 0) / safeTotal) * 100;
        return pct.toFixed(1).replace('.', ',') + '%';
    };

    const topSchool = schools[0] || null;
    const hoveredSchool =
        hoveredIndex !== null && schools[hoveredIndex]
            ? schools[hoveredIndex]
            : null;

    // SVG Donut calculations
    const radius = 82;
    const circumference = 2 * Math.PI * radius;
    let cumulativeFraction = 0;

    const segments = schools.map((school, idx) => {
        const fraction = Math.max(0, Number(school.student_count || 0) / safeTotal);
        const dashLength = fraction * circumference;
        const dashOffset = -cumulativeFraction * circumference;
        cumulativeFraction += fraction;

        return {
            idx,
            school,
            dashLength,
            dashOffset,
            color: SEGMENT_COLORS[idx % SEGMENT_COLORS.length],
        };
    });

    const remainderFraction = Math.max(0, 1 - cumulativeFraction);
    const remainderDashLength = remainderFraction * circumference;
    const remainderDashOffset = -cumulativeFraction * circumference;

    return (
        <section
            id="lulusan"
            className="scroll-mt-16 bg-background py-14 lg:py-20 border-t border-surface-alt/70"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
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
                                {sectionIndex}
                            </span>
                            <span className="w-8 h-[1px] bg-surface-alt" />
                            <span className="text-xs font-medium text-text-secondary">
                                {sectionTitle}
                            </span>
                        </div>

                        <h2 className="font-extrabold text-3xl sm:text-4xl text-primary tracking-tight leading-tight max-w-md">
                            {headingTitle}
                        </h2>
                    </div>

                    {subtitle && (
                        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed max-w-xs lg:text-right">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* 2-Column Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left Dark Donut Card */}
                    <div className="lg:col-span-5 rounded-[28px] bg-primary-deep p-7 sm:p-8 text-white flex flex-col justify-between shadow-md">
                        {/* Year Pill / Selector */}
                        <div className="flex justify-center">
                            {batches.length > 1 ? (
                                <select
                                    value={selectedBatchIdx}
                                    onChange={(e) => {
                                        setSelectedBatchIdx(Number(e.target.value));
                                        setHoveredIndex(null);
                                    }}
                                    className="rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-semibold text-surface-alt focus:outline-none cursor-pointer"
                                >
                                    {batches.map((b, i) => (
                                        <option key={i} value={i} className="text-primary-deep">
                                            Tahun Ajaran {b.academicYear}
                                        </option>
                                    ))}
                                </select>
                            ) : (
                                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-medium text-surface-alt">
                                    <svg
                                        className="w-3.5 h-3.5 text-accent"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                                    </svg>
                                    <span>Tahun Ajaran {academicYear}</span>
                                </span>
                            )}
                        </div>

                        {/* Interactive SVG Donut Chart */}
                        <div className="my-8 flex items-center justify-center">
                            <div className="relative w-56 h-56 sm:w-64 sm:h-64">
                                <svg
                                    viewBox="0 0 240 240"
                                    className="w-full h-full -rotate-90"
                                >
                                    {/* Base track */}
                                    <circle
                                        cx="120"
                                        cy="120"
                                        r={radius}
                                        fill="none"
                                        stroke="#293E19"
                                        strokeWidth="28"
                                    />

                                    {/* Unallocated remainder */}
                                    {remainderDashLength > 0 && (
                                        <circle
                                            cx="120"
                                            cy="120"
                                            r={radius}
                                            fill="none"
                                            stroke="#293E19"
                                            strokeWidth="28"
                                            strokeDasharray={`${remainderDashLength} ${circumference}`}
                                            strokeDashoffset={remainderDashOffset}
                                        />
                                    )}

                                    {/* School Segments */}
                                    {segments.map((seg) => {
                                        const isHovered = hoveredIndex === seg.idx;
                                        return (
                                            <circle
                                                key={seg.idx}
                                                cx="120"
                                                cy="120"
                                                r={radius}
                                                fill="none"
                                                stroke={isHovered ? '#F4991A' : seg.color}
                                                strokeWidth={isHovered ? 35 : 28}
                                                strokeDasharray={`${Math.max(0, seg.dashLength - 1.5)} ${circumference}`}
                                                strokeDashoffset={seg.dashOffset}
                                                className="transition-all duration-200 cursor-pointer"
                                                style={{
                                                    opacity:
                                                        hoveredIndex !== null && !isHovered ? 0.55 : 1,
                                                }}
                                                onMouseEnter={() => setHoveredIndex(seg.idx)}
                                                onMouseLeave={() => setHoveredIndex(null)}
                                            />
                                        );
                                    })}
                                </svg>

                                {/* Center Display */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
                                    {hoveredSchool ? (
                                        <>
                                            <p className="font-extrabold text-2xl sm:text-3xl text-white leading-none tracking-tight">
                                                {formatPercent(hoveredSchool.student_count)}
                                            </p>
                                            <p className="mt-1.5 text-[11px] font-medium text-surface-alt/85 line-clamp-2 leading-snug">
                                                {hoveredSchool.school_name}
                                            </p>
                                        </>
                                    ) : (
                                        <>
                                            <p className="font-extrabold text-4xl sm:text-5xl text-white leading-none tracking-tight">
                                                {safeTotal}
                                            </p>
                                            <p className="mt-1.5 text-xs font-medium text-surface-alt/80">
                                                lulusan
                                            </p>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Bottom Mini Stat Boxes (only > 0) */}
                        {(() => {
                            const statBoxes = [
                                { label: 'Negeri', value: Number(negeriCount || 0) },
                                { label: 'Swasta', value: Number(swastaCount || 0) },
                                { label: 'Luar negeri', value: Number(abroadCount || 0) },
                                { label: 'Lainnya', value: Number(otherCount || 0) },
                            ].filter((box) => box.value > 0);

                            if (statBoxes.length === 0) return null;

                            const gridColsClass =
                                statBoxes.length === 1
                                    ? 'grid-cols-1'
                                    : statBoxes.length === 2
                                      ? 'grid-cols-2'
                                      : statBoxes.length === 3
                                        ? 'grid-cols-3'
                                        : 'grid-cols-2 sm:grid-cols-4';

                            return (
                                <div className={`grid ${gridColsClass} gap-2.5`}>
                                    {statBoxes.map((box) => (
                                        <div
                                            key={box.label}
                                            className="rounded-xl bg-white/[0.06] border border-white/10 py-3 px-2 text-center"
                                        >
                                            <p className="font-extrabold text-lg text-white leading-none">
                                                {box.value}
                                            </p>
                                            <p className="mt-1.5 text-[10px] font-medium text-surface-alt/75">
                                                {box.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            );
                        })()}
                    </div>

                    {/* Right Column: Top Highlight + Interactive School List */}
                    <div className="lg:col-span-7 flex flex-col gap-5">
                        {highlightTop && topSchool && (
                            <div
                                className="relative overflow-hidden rounded-[24px] p-7 sm:p-8 text-white flex items-center justify-between gap-4 shadow-lg"
                                style={{
                                    background:
                                        'linear-gradient(135deg, #263B16 0%, #344F1F 55%, #4A6B2F 100%)',
                                }}
                            >
                                <div className="relative z-10">
                                    <p className="text-xs font-medium text-surface-alt/85">
                                        Tujuan terbanyak
                                    </p>
                                    <div className="mt-2 flex flex-wrap items-center gap-5">
                                        <span className="font-extrabold text-4xl sm:text-5xl text-accent leading-none tracking-tight">
                                            {formatPercent(topSchool.student_count)}
                                        </span>
                                        <div>
                                            <p className="font-extrabold text-lg sm:text-xl text-white leading-snug">
                                                {topSchool.school_name}
                                            </p>
                                            <p className="text-xs sm:text-[13px] text-surface-alt/80 mt-0.5">
                                                {topSchool.student_count} dari {safeTotal} lulusan
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <svg
                                    className="w-28 h-28 text-accent/15 absolute -right-2 -top-3 pointer-events-none hidden sm:block"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                                    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                                    <path d="M4 22h16" />
                                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                                    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                                </svg>
                            </div>
                        )}

                        {/* School List */}
                        <div className="flex-1 rounded-[24px] bg-white border border-surface-alt p-4 sm:p-5 flex flex-col gap-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                            {schools.map((school, idx) => {
                                const isHovered = hoveredIndex === idx;
                                const isSecond = idx === 1 && hoveredIndex === null;
                                return (
                                    <div
                                        key={idx}
                                        onMouseEnter={() => setHoveredIndex(idx)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                        className={`rounded-2xl px-4 py-3 flex items-center justify-between gap-3 border transition-all cursor-pointer ${
                                            isHovered
                                                ? 'border-accent bg-accent/10 shadow-sm'
                                                : isSecond
                                                  ? 'border-transparent bg-accent/5'
                                                  : 'border-transparent bg-background/60 hover:border-accent hover:bg-accent/10'
                                        }`}
                                    >
                                        <div className="flex items-center gap-3.5 min-w-0">
                                            <span
                                                className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                                                    isHovered || idx === 1
                                                        ? 'bg-accent text-primary-deep'
                                                        : 'bg-primary text-white'
                                                }`}
                                            >
                                                {idx + 1}
                                            </span>
                                            <div className="flex flex-wrap items-center gap-2 min-w-0">
                                                <span className="font-bold text-xs sm:text-[13px] text-primary truncate">
                                                    {school.school_name}
                                                </span>
                                                <span className="px-2.5 py-0.5 rounded-full bg-surface-alt text-[10px] font-semibold text-text-secondary shrink-0">
                                                    {school.category}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="text-right shrink-0">
                                            <p className="font-extrabold text-xs sm:text-sm text-primary leading-none">
                                                {school.student_count}
                                            </p>
                                            {autoPercent && (
                                                <p className="mt-1 text-[10px] font-medium text-text-secondary">
                                                    {formatPercent(school.student_count)}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
