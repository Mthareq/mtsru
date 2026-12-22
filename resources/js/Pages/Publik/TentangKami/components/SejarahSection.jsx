export default function SejarahSection({ sejarah = {} }) {
    const {
        sectionIndex = '03',
        sectionTitle = 'Sejarah',
        headingTitle = 'Tumbuh dan Mengabdi.',
        subtitle = '',
        bannerImageUrl = '/images/admin/hero/lobby-default.png',
        milestones = [],
    } = sejarah;

    return (
        <section id="sejarah" className="scroll-mt-16 bg-background py-14 lg:py-20 border-t border-surface-alt/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Left Sticky Column */}
                    <div className="lg:col-span-5 lg:sticky lg:top-24">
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

                        <h2 className="font-extrabold text-3xl sm:text-4xl text-primary tracking-tight leading-tight">
                            {headingTitle}
                        </h2>

                        {subtitle && (
                            <p className="mt-3 text-xs sm:text-sm text-text-secondary leading-relaxed max-w-md">
                                {subtitle}
                            </p>
                        )}

                        <div className="mt-8 rounded-[24px] overflow-hidden bg-primary-deep aspect-[4/3] shadow-sm border border-surface-alt">
                            <img
                                src={bannerImageUrl}
                                alt={headingTitle}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Right Timeline Column */}
                    <div className="lg:col-span-7">
                        <div className="relative pl-8 space-y-10 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-surface-alt">
                            {milestones.map((item, idx) => (
                                <div key={idx} className="relative">
                                    <span className="absolute -left-8 top-1 w-5 h-5 rounded-full bg-surface-alt border-2 border-white shadow-sm flex items-center justify-center">
                                        <span className="w-2 h-2 rounded-full bg-primary" />
                                    </span>

                                    <p className="font-extrabold text-2xl sm:text-3xl text-primary leading-none tracking-tight">
                                        {item.year}
                                    </p>

                                    <p className="mt-2 text-xs sm:text-[13px] font-bold text-accent-dark">
                                        {item.phase_title}
                                    </p>

                                    <p className="mt-2 text-xs sm:text-sm text-text-secondary leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
