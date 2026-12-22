export default function ShowcaseBandsSection({
    bands = [],
    options = {},
    schoolLogo = '/images/logo-mtsru.png',
    onOpenPoster,
}) {
    if (bands.length === 0) return null;

    return (
        <section className="bg-primary-deep text-white py-12 lg:py-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                {bands.map((band, bandIdx) => {
                    const primaryPoster = band.posters?.[0] || null;
                    const isReversed = bandIdx % 2 === 1;

                    const posterCard = (
                        <div
                            onClick={() => onOpenPoster?.(primaryPoster)}
                            className={`lg:col-span-7 rounded-2xl bg-white/[0.04] border border-white/15 overflow-hidden relative min-h-[300px] sm:min-h-[340px] flex flex-col justify-between p-5 ${
                                options.lightbox && primaryPoster
                                    ? 'cursor-pointer hover:border-accent/60 transition-colors'
                                    : ''
                            }`}
                        >
                            {primaryPoster?.photo_url && (
                                <img
                                    src={primaryPoster.photo_url}
                                    alt={primaryPoster.competition_name}
                                    className="absolute inset-0 w-full h-full object-cover opacity-35"
                                />
                            )}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        'linear-gradient(180deg, rgba(25,41,14,0.45) 0%, rgba(25,41,14,0.92) 100%)',
                                }}
                            />

                            {/* Top Bar */}
                            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-2 rounded-full bg-white text-primary-deep px-3 py-1 text-[11px] font-extrabold shadow-sm">
                                    <img
                                        src={schoolLogo}
                                        alt=""
                                        className="w-4 h-4 object-contain rounded-full"
                                    />
                                    <span>MTs RU</span>
                                    {primaryPoster?.award_title && (
                                        <span className="text-accent-dark">
                                            &middot; {primaryPoster.award_title}
                                        </span>
                                    )}
                                </span>

                                {primaryPoster && (
                                    <div className="flex items-center gap-1.5">
                                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold">
                                            {primaryPoster.field_category}
                                        </span>
                                        <span className="px-2.5 py-0.5 rounded-full bg-accent text-primary-deep text-[10px] font-extrabold">
                                            {primaryPoster.level}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Bottom Info */}
                            {primaryPoster && (
                                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-16">
                                    <div className="rounded-xl bg-black/30 border border-white/10 p-3.5">
                                        <p className="text-[10px] uppercase tracking-wider text-accent font-bold">
                                            Kompetisi
                                        </p>
                                        <p className="mt-1 text-xs font-bold text-white leading-snug">
                                            {primaryPoster.competition_name}
                                        </p>
                                    </div>
                                    <div className="rounded-xl bg-black/30 border border-white/10 p-3.5">
                                        <p className="text-[10px] uppercase tracking-wider text-accent font-bold">
                                            Peraih Prestasi
                                        </p>
                                        <p className="mt-1 text-xs font-bold text-white">
                                            {primaryPoster.student_name}
                                        </p>
                                        <p className="text-[11px] text-white/70">
                                            {primaryPoster.student_class}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    );

                    const infoCard = (
                        <div className="lg:col-span-5 rounded-2xl bg-white/[0.04] border border-white/15 p-6 flex flex-col justify-between gap-4">
                            <div>
                                <div className="flex items-start justify-between gap-2">
                                    <div>
                                        <h2 className="font-extrabold text-2xl text-accent leading-none">
                                            {band.judul}
                                        </h2>
                                        <p className="mt-1.5 text-xs text-white/75 font-medium">
                                            {band.bidang}
                                        </p>
                                    </div>
                                    <span className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-[11px] font-bold text-accent shrink-0">
                                        {String(bandIdx + 1).padStart(2, '0')}
                                    </span>
                                </div>

                                <div className="mt-4">
                                    <span className="inline-block rounded-full bg-accent text-primary-deep px-4 py-1 text-[11px] font-extrabold">
                                        {band.posters?.length || 0} Prestasi Terpilih
                                    </span>
                                </div>

                                {band.keterangan && (
                                    <p className="mt-3 text-xs text-white/75 leading-relaxed">
                                        {band.keterangan}
                                    </p>
                                )}
                            </div>

                            {band.posters?.length > 0 && (
                                <div className="space-y-2.5">
                                    {band.posters.map((p) => (
                                        <div
                                            key={p.id}
                                            onClick={() => onOpenPoster?.(p)}
                                            className={`rounded-xl bg-black/25 border border-white/10 p-3.5 ${
                                                options.lightbox
                                                    ? 'cursor-pointer hover:border-accent/60 transition-colors'
                                                    : ''
                                            }`}
                                        >
                                            <p className="text-xs font-bold text-white">
                                                {p.student_name}
                                            </p>
                                            <p className="mt-1 text-[11px] font-semibold text-accent">
                                                {p.award_title} &middot; {p.level}
                                            </p>
                                            <p className="mt-0.5 text-[11px] text-white/65 line-clamp-1">
                                                {p.competition_name}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );

                    return (
                        <div
                            key={bandIdx}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
                        >
                            {isReversed ? (
                                <>
                                    {infoCard}
                                    {posterCard}
                                </>
                            ) : (
                                <>
                                    {posterCard}
                                    {infoCard}
                                </>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
