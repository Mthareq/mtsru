export default function ParaGuruSection({ guru = {} }) {
    const {
        sectionIndex = '05',
        eyebrow = 'Pendidik & Pimpinan',
        headingTitle = 'Para Guru',
        subtitle = '',
        showEmail = true,
        gridFourCols = true,
        members = [],
    } = guru;

    if (!members || members.length === 0) {
        return null;
    }

    const gridColsClass = gridFourCols
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

    return (
        <section
            id="guru"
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
                                {eyebrow}
                            </span>
                        </div>

                        <h2 className="font-extrabold text-3xl sm:text-4xl text-primary tracking-tight leading-tight">
                            {headingTitle}
                        </h2>
                    </div>

                    {subtitle && (
                        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed max-w-sm lg:text-right">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Teachers Grid (wraps cleanly downward as members grow) */}
                <div className={`grid ${gridColsClass} gap-6 lg:gap-7`}>
                    {members.map((member, idx) => (
                        <article key={idx} className="flex flex-col">
                            {/* Portrait Photo Card */}
                            <div className="rounded-[24px] overflow-hidden bg-primary-deep aspect-[3/4] shadow-sm border border-surface-alt">
                                <img
                                    src={member.photo_url || '/images/admin/pilar/kepala-default.png'}
                                    alt={member.full_name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Details */}
                            <div className="mt-4 flex-1 flex flex-col">
                                <p className="text-xs font-bold text-accent-dark leading-snug">
                                    {member.role_title}
                                </p>
                                <h3 className="mt-1 font-extrabold text-base sm:text-lg text-primary leading-snug">
                                    {member.full_name}
                                </h3>
                                {member.bio && (
                                    <p className="mt-2 text-xs text-text-secondary leading-relaxed flex-1">
                                        {member.bio}
                                    </p>
                                )}

                                {showEmail && member.email && (
                                    <a
                                        href={`mailto:${member.email}`}
                                        className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-text-secondary hover:text-primary transition-colors break-all"
                                    >
                                        <svg
                                            className="w-3.5 h-3.5 text-accent shrink-0"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <rect width="20" height="16" x="2" y="4" rx="2" />
                                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                        </svg>
                                        <span>{member.email}</span>
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
