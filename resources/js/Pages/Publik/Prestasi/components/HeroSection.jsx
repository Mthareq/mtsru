export default function HeroSection({ hero = {}, heroPosters = [], total = 0 }) {
    const collageColumns =
        heroPosters.length > 0
            ? Array.from({ length: 5 }, (_, colIdx) =>
                  Array.from(
                      { length: 4 },
                      (__, rowIdx) => heroPosters[(colIdx * 4 + rowIdx) % heroPosters.length],
                  ),
              )
            : [];

    return (
        <>
            <style>{`
                @keyframes prestasiHeroUp {
                    0% { transform: translateY(0%); }
                    100% { transform: translateY(-50%); }
                }
                @keyframes prestasiHeroDown {
                    0% { transform: translateY(-50%); }
                    100% { transform: translateY(0%); }
                }
                .animate-prestasi-up {
                    animation: prestasiHeroUp 26s linear infinite;
                    will-change: transform;
                }
                .animate-prestasi-down {
                    animation: prestasiHeroDown 26s linear infinite;
                    will-change: transform;
                }
            `}</style>

            <section className="relative overflow-hidden bg-primary-deep text-white min-h-[560px] lg:min-h-[680px] flex items-center py-20 lg:py-28">
                {hero.collage_mode === 'manual' && hero.collage_image_url ? (
                    <img
                        src={hero.collage_image_url}
                        alt={hero.line1}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                ) : (
                    collageColumns.length > 0 && (
                        <div className="hidden lg:grid grid-cols-5 gap-3.5 absolute -right-12 -top-24 -bottom-24 w-[66%] opacity-60 -rotate-6 pointer-events-none">
                            {collageColumns.map((colItems, colIdx) => {
                                const isUp = colIdx % 2 === 0;
                                const loopedItems = [...colItems, ...colItems];
                                return (
                                    <div key={colIdx} className="overflow-hidden h-full">
                                        <div
                                            className={`flex flex-col gap-3.5 ${
                                                isUp
                                                    ? 'animate-prestasi-up'
                                                    : 'animate-prestasi-down'
                                            }`}
                                            style={{
                                                animationDuration: `${24 + (colIdx % 3) * 4}s`,
                                            }}
                                        >
                                            {loopedItems.map((item, idx) => (
                                                <div
                                                    key={idx}
                                                    className="relative overflow-hidden rounded-xl bg-white/95 text-primary-deep p-2.5 shadow-md aspect-[3/4] flex flex-col justify-between border border-white/25 shrink-0"
                                                >
                                                    {item.photo_url && (
                                                        <>
                                                            <img
                                                                src={item.photo_url}
                                                                alt={item.competition_name}
                                                                className="absolute inset-0 w-full h-full object-cover"
                                                            />
                                                            <div
                                                                className="absolute inset-0"
                                                                style={{
                                                                    background:
                                                                        'linear-gradient(180deg, rgba(25,41,14,0.35) 0%, rgba(25,41,14,0.82) 100%)',
                                                                }}
                                                            />
                                                        </>
                                                    )}
                                                    <div className="relative z-10 flex items-center justify-between gap-1">
                                                        <span
                                                            className={`text-[8px] font-extrabold ${
                                                                item.photo_url
                                                                    ? 'text-white/90'
                                                                    : 'text-primary'
                                                            }`}
                                                        >
                                                            MTs RU
                                                        </span>
                                                        <span className="px-1.5 py-0.5 rounded-full bg-accent text-primary-deep text-[7px] font-extrabold truncate max-w-[68px]">
                                                            {item.award_title}
                                                        </span>
                                                    </div>
                                                    <p
                                                        className={`relative z-10 text-[9px] font-bold line-clamp-3 leading-tight ${
                                                            item.photo_url
                                                                ? 'text-white'
                                                                : 'text-primary'
                                                        }`}
                                                    >
                                                        {item.competition_name}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )
                )}

                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(90deg, rgba(25, 41, 14, 0.99) 0%, rgba(25, 41, 14, 0.95) 45%, rgba(44, 68, 25, 0.52) 78%, rgba(44, 68, 25, 0.3) 100%)',
                    }}
                />

                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-surface-alt mb-6">
                            <svg
                                className="w-3.5 h-3.5 text-accent"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="8" r="6" />
                                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                            </svg>
                            <span>{hero.eyebrow || 'Prestasi MTs RU'}</span>
                        </div>

                        <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-[60px] leading-[1.08] tracking-tight">
                            <span className="block text-accent">{hero.line1 || 'Prestasi Siswa'}</span>
                            <span className="block text-white">{hero.line2 || 'MTs Riyadlul Ulum'}</span>
                        </h1>

                        {hero.subtitle && (
                            <p className="mt-5 text-base sm:text-[17px] text-white/80 leading-relaxed max-w-xl">
                                {hero.subtitle}
                            </p>
                        )}

                        <div className="mt-9 grid grid-cols-3 gap-4 max-w-lg">
                            <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
                                <svg
                                    className="w-5 h-5 text-accent mb-2.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                                </svg>
                                <p className="font-extrabold text-3xl text-white leading-none">
                                    {hero.kabar_value ?? total}
                                </p>
                                <p className="mt-2 text-xs text-white/75">Kabar Prestasi</p>
                            </div>

                            <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
                                <svg
                                    className="w-5 h-5 text-accent mb-2.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <circle cx="12" cy="8" r="6" />
                                    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                                </svg>
                                <p className="font-extrabold text-3xl text-white leading-none">
                                    {hero.medali_osn ?? 0}
                                </p>
                                <p className="mt-2 text-xs text-white/75">Medali OSN</p>
                            </div>

                            <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm">
                                <svg
                                    className="w-5 h-5 text-accent mb-2.5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                                </svg>
                                <p className="font-extrabold text-3xl text-white leading-none">
                                    {hero.bidang_osn ?? 0}
                                </p>
                                <p className="mt-2 text-xs text-white/75">Bidang OSN</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
