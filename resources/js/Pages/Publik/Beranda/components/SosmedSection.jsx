export default function SosmedSection({ sosmed = {} }) {
    const {
        showWidget = true,
        showStats = true,
        openNewTab = true,
        logoUrl = '/images/logo-mtsru.png',
        username = 'mtsriyadlululum',
        displayName = 'MTS Riyadlul Ulum',
        postsCount = '1.168',
        followersCount = '8.813',
        followingCount = '71',
        bio1 = '',
        bio2 = '',
        bioLink = '',
        ctaLabel = 'Lihat selengkapnya di Instagram',
        ctaUrl = 'https://instagram.com/mtsriyadlululum',
        posts = [],
    } = sosmed;

    if (!showWidget) {
        return null;
    }

    const linkProps = openNewTab
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {};

    const cleanBioHref = bioLink
        ? /^https?:\/\//i.test(bioLink)
            ? bioLink
            : `https://${bioLink}`
        : '';

    return (
        <section className="bg-background py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="rounded-[28px] bg-white border border-surface-alt shadow-sm overflow-hidden">
                    {/* Profile Header */}
                    <div className="p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
                        {/* Gradient Ring Avatar */}
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[3px] bg-gradient-to-tr from-accent to-accent-hover shrink-0">
                            <div className="w-full h-full rounded-full bg-white p-1.5 flex items-center justify-center overflow-hidden">
                                <img
                                    src={logoUrl}
                                    alt={displayName}
                                    className="w-full h-full object-contain rounded-full"
                                />
                            </div>
                        </div>

                        {/* Profile Details */}
                        <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-3.5">
                                <h2 className="font-extrabold text-xl sm:text-2xl text-primary tracking-tight">
                                    {username}
                                </h2>
                                <a
                                    href={ctaUrl || `https://instagram.com/${username}`}
                                    {...linkProps}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs px-4 py-1.5 transition-colors shadow-sm"
                                >
                                    <svg
                                        className="w-3.5 h-3.5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                                    </svg>
                                    <span>Ikuti</span>
                                </a>
                            </div>

                            {showStats && (
                                <div className="mt-3 flex flex-wrap items-center gap-6 text-xs sm:text-[13px] text-text-secondary">
                                    <span>
                                        <strong className="font-extrabold text-primary">{postsCount}</strong>{' '}
                                        posts
                                    </span>
                                    <span>
                                        <strong className="font-extrabold text-primary">{followersCount}</strong>{' '}
                                        followers
                                    </span>
                                    <span>
                                        <strong className="font-extrabold text-primary">{followingCount}</strong>{' '}
                                        following
                                    </span>
                                </div>
                            )}

                            <div className="mt-3.5 space-y-0.5 text-xs sm:text-[13px]">
                                <p className="font-extrabold text-primary">{displayName}</p>
                                {bio1 && <p className="text-text-secondary">{bio1}</p>}
                                {bio2 && <p className="text-primary font-medium">{bio2}</p>}
                                {bioLink && (
                                    <a
                                        href={cleanBioHref}
                                        {...linkProps}
                                        className="inline-flex items-center gap-1.5 text-primary font-semibold hover:text-accent-dark transition-colors pt-0.5"
                                    >
                                        <svg
                                            className="w-3.5 h-3.5"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                                            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                                        </svg>
                                        <span>{bioLink}</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* POSTS Tab Bar */}
                    <div className="border-t border-surface-alt flex justify-center">
                        <div className="inline-flex items-center gap-2 border-t-2 border-accent px-6 py-3 text-[11px] font-extrabold tracking-[0.15em] uppercase text-primary -mt-[1px]">
                            <svg
                                className="w-3.5 h-3.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                            >
                                <rect x="3" y="3" width="7" height="7" />
                                <rect x="14" y="3" width="7" height="7" />
                                <rect x="3" y="14" width="7" height="7" />
                                <rect x="14" y="14" width="7" height="7" />
                            </svg>
                            <span>POSTS</span>
                        </div>
                    </div>

                    {/* 6-Column Feed Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[2px] bg-surface-alt/60">
                        {posts.map((post, idx) => {
                            const href = post.post_url || ctaUrl || `https://instagram.com/${username}`;
                            return (
                                <a
                                    key={idx}
                                    href={href}
                                    {...linkProps}
                                    className="group relative aspect-square bg-background/80 overflow-hidden flex items-center justify-center"
                                >
                                    {post.thumbnail_url ? (
                                        <img
                                            src={post.thumbnail_url}
                                            alt={post.caption || `Post ${idx + 1}`}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="p-3 text-center flex flex-col items-center gap-1.5 text-primary/40">
                                            <svg
                                                className="w-7 h-7"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                                                <circle cx="9" cy="9" r="2" />
                                                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                                            </svg>
                                            {post.caption && (
                                                <span className="text-[10px] font-semibold line-clamp-2 text-text-secondary/70">
                                                    {post.caption}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    {post.caption && (
                                        <div className="absolute inset-0 bg-primary-deep/75 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex items-end">
                                            <p className="text-[11px] font-semibold text-white line-clamp-3 leading-snug">
                                                {post.caption}
                                            </p>
                                        </div>
                                    )}
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom CTA Button */}
                {ctaLabel && (
                    <div className="mt-8 flex justify-center">
                        <a
                            href={ctaUrl || `https://instagram.com/${username}`}
                            {...linkProps}
                            className="inline-flex items-center justify-center rounded-full bg-white border border-surface-alt hover:border-primary px-7 py-3 text-xs font-bold text-primary shadow-sm transition-colors"
                        >
                            {ctaLabel}
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
}
