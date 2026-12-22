import { usePage } from '@inertiajs/react';

export default function HeroSection({ hero = {} }) {
    const { props } = usePage();
    const schoolLogo = props.school?.logo || '/images/logo-mtsru.png';

    const {
        eyebrow = 'Tentang Kami · MTS Riyadlul Ulum',
        title = 'MTS Riyadlul Ulum',
        titleHighlight = '',
        description = '',
        bannerImageUrl = '/images/admin/hero/lobby-default.png',
        anchors = [],
        stats = [],
    } = hero;

    return (
        <section className="relative overflow-hidden bg-primary-deep text-white min-h-[calc(100vh-4rem)] flex items-center py-12 lg:py-16">
            {/* Background Photo on Right */}
            <img
                src={bannerImageUrl}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover object-center"
            />

            {/* Forest-Green Left-to-Right Gradient Overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        'linear-gradient(90deg, rgba(29, 46, 17, 0.99) 0%, rgba(29, 46, 17, 0.94) 40%, rgba(44, 68, 25, 0.58) 68%, rgba(44, 68, 25, 0.12) 100%)',
                }}
            />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                    {/* Eyebrow */}
                    {eyebrow && (
                        <div className="inline-flex items-center gap-2.5 text-surface-alt/90 text-xs sm:text-[13px] font-medium mb-6">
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
                    <h1 className="font-extrabold text-white text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight">
                        <span>{title}</span>
                        {titleHighlight && (
                            <span className="block text-accent">{titleHighlight}</span>
                        )}
                    </h1>

                    {/* Description */}
                    {description && (
                        <p className="mt-5 text-white/80 text-sm sm:text-[15px] leading-relaxed max-w-xl">
                            {description}
                        </p>
                    )}

                    {/* Section Anchor Pills */}
                    {anchors.length > 0 && (
                        <div className="mt-7 flex flex-wrap items-center gap-2.5">
                            {anchors.map((item, idx) => (
                                <a
                                    key={idx}
                                    href={item.href}
                                    className="inline-flex items-center rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-1.5 text-xs font-medium text-white/90 transition-colors"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    )}

                    {/* Divider + 4 Stats */}
                    {stats.length > 0 && (
                        <>
                            <div className="my-8 border-t border-white/15 max-w-xl" />

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
                                {stats.map((stat, idx) => (
                                    <div key={idx}>
                                        <p className="font-extrabold text-white text-2xl sm:text-[28px] leading-none tracking-tight">
                                            {stat.value}
                                        </p>
                                        <p className="mt-1.5 text-xs text-white/75 font-medium">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
