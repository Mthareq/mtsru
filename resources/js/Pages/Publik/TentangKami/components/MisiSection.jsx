export default function MisiSection({ misi = {} }) {
    const {
        sectionIndex = '02',
        sectionTitle = 'Misi Sekolah',
        heading = 'Delapan langkah mewujudkan visi.',
        subheading = '',
        items = [],
    } = misi;

    if (!items || items.length === 0) {
        return null;
    }

    return (
        <section id="misi" className="scroll-mt-16 bg-background py-14 lg:py-20">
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
                            {heading}
                        </h2>
                    </div>

                    {subheading && (
                        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed max-w-xs lg:text-right">
                            {subheading}
                        </p>
                    )}
                </div>

                {/* 2-Column Mission Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map((text, idx) => (
                        <div
                            key={idx}
                            className="rounded-2xl bg-white border border-surface-alt hover:border-accent px-6 py-5 flex items-start gap-5 transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                        >
                            <span className="font-extrabold text-accent-dark text-xl leading-none pt-0.5 shrink-0">
                                {String(idx + 1).padStart(2, '0')}
                            </span>
                            <p className="text-sm sm:text-[15px] text-text-main leading-relaxed">
                                {text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
