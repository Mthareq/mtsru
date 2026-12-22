export default function VisiSection({ visi = {} }) {
    const {
        sectionIndex = '01',
        sectionTitle = 'Visi Sekolah',
        visionText = 'Menciptakan lingkungan pendidikan yang positif, bersemangat, serta menginspirasi yang menghargai dan mendorong peserta didik menjadi pembelajar sepanjang hayat.',
        highlightedWords = [],
        bannerImageUrl = '/images/admin/hero/lobby-default.png',
    } = visi;

    const renderHighlightedText = (text, highlights) => {
        if (!text) return null;
        const cleanHighlights = (Array.isArray(highlights) ? highlights : [])
            .map((h) => String(h || '').trim())
            .filter(Boolean);

        if (cleanHighlights.length === 0) {
            return <span className="text-white">{text}</span>;
        }

        const escaped = cleanHighlights
            .sort((a, b) => b.length - a.length)
            .map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
        const parts = text.split(regex);

        return parts.map((part, idx) => {
            const isMatch = cleanHighlights.some(
                (h) => h.toLowerCase() === part.toLowerCase()
            );
            return (
                <span key={idx} className={isMatch ? 'text-accent' : 'text-white'}>
                    {part}
                </span>
            );
        });
    };

    return (
        <section id="visi" className="scroll-mt-16 bg-background py-14 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-[28px] overflow-hidden bg-primary-deep shadow-md">
                    {/* Right Decorative Photo */}
                    <img
                        src={bannerImageUrl}
                        alt={sectionTitle}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                    />

                    {/* Forest-Green Gradient Overlay */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                'linear-gradient(90deg, #1D2E11 0%, #1D2E11 45%, rgba(29, 46, 17, 0.78) 72%, rgba(29, 46, 17, 0.28) 100%)',
                        }}
                    />

                    <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-2xl">
                        {/* Eyebrow Row */}
                        <div className="flex items-center gap-2.5 mb-6">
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
                            <span className="text-xs font-medium text-white/85">
                                {sectionTitle}
                            </span>
                        </div>

                        {/* Vision Statement */}
                        <h2 className="font-extrabold text-2xl sm:text-3xl lg:text-[34px] leading-[1.3] tracking-tight">
                            {renderHighlightedText(visionText, highlightedWords)}
                        </h2>
                    </div>
                </div>
            </div>
        </section>
    );
}
