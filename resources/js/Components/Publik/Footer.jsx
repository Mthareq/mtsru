import { Link, usePage } from '@inertiajs/react';

export default function Footer() {
    const { props } = usePage();
    const school = props.school || {};
    const publicNav = props.publicNav || {};

    const socials = school.socials || {};
    const footerLinks = Array.isArray(publicNav.footerLinks) ? publicNav.footerLinks : [];
    const showExternalArrow = Boolean(publicNav.showExternalArrow ?? true);
    const openNewTab = Boolean(publicNav.openNewTab ?? true);

    const quickMenus = [
        { label: 'Beranda', href: '/' },
        { label: 'Tentang Kami', href: '/tentang-kami' },
        { label: 'Panduan PSB', href: '/ppdb' },
        { label: 'Ekstrakurikuler', href: '/ekstrakurikuler' },
        { label: 'Galeri', href: '/galeri' },
        { label: 'Berita', href: '/berita' },
    ];

    const socialItems = [
        {
            key: 'facebook',
            label: 'Facebook',
            url: socials.facebook,
            icon: (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
            ),
        },
        {
            key: 'instagram',
            label: 'Instagram',
            url: socials.instagram,
            icon: (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
            ),
        },
        {
            key: 'tiktok',
            label: 'TikTok',
            url: socials.tiktok,
            icon: (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
                </svg>
            ),
        },
        {
            key: 'youtube',
            label: 'YouTube',
            url: socials.youtube,
            icon: (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                </svg>
            ),
        },
    ].filter((item) => item.url && item.url.trim() !== '');

    return (
        <footer className="bg-primary text-background mt-auto">
            {/* Main Dark Footer Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* COLUMN 1: Brand Identity, Vision Card & Socials */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <div className="flex items-center gap-3.5">
                            <div className="w-12 h-12 rounded-full border-2 border-accent p-1 bg-primary-deep flex items-center justify-center shrink-0 overflow-hidden">
                                <img
                                    src={school.logo || '/images/logo-mtsru.png'}
                                    alt={school.name || 'MTS Riyadlul Ulum'}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div className="flex flex-col">
                                <h2 className="font-extrabold text-xl text-white tracking-tight leading-tight">
                                    {school.name || 'MTS Riyadlul Ulum'}
                                </h2>
                                {school.foundation && (
                                    <p className="text-xs font-semibold text-accent mt-0.5">
                                        {school.foundation}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Vision Highlight Card */}
                        {school.footerDescription && (
                            <div className="rounded-2xl bg-white/5 border border-white/15 p-5">
                                <h3 className="font-bold text-sm text-white mb-2">Visi Kami</h3>
                                <p className="text-xs text-surface-alt/85 leading-relaxed">
                                    {school.footerDescription}
                                </p>
                            </div>
                        )}

                        {/* Social Media Block */}
                        {socialItems.length > 0 && (
                            <div>
                                <p className="font-bold text-xs text-white mb-3">Ikuti Kami</p>
                                <div className="flex flex-wrap items-center gap-3">
                                    {socialItems.map((item) => (
                                        <a
                                            key={item.key}
                                            href={item.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={item.label}
                                            title={item.label}
                                            className="w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white hover:bg-accent hover:text-primary-deep hover:border-accent flex items-center justify-center transition-colors"
                                        >
                                            {item.icon}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* COLUMN 2: Menu Utama & Tautan Eksternal */}
                    <div className="lg:col-span-3 flex flex-col gap-6">
                        <div>
                            <h3 className="font-bold text-base text-white mb-4">Menu Utama</h3>
                            <ul className="space-y-2.5 text-xs text-surface-alt/85">
                                {quickMenus.map((menu) => (
                                    <li key={menu.label}>
                                        <Link
                                            href={menu.href}
                                            className="hover:text-accent transition-colors"
                                        >
                                            {menu.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {footerLinks.length > 0 && (
                            <div>
                                <h4 className="font-bold text-xs uppercase tracking-wider text-accent mb-3">
                                    Lembaga &amp; Portal
                                </h4>
                                <ul className="space-y-2 text-xs text-surface-alt/85">
                                    {footerLinks.map((item, idx) => (
                                        <li key={idx}>
                                            <a
                                                href={item.url}
                                                target={openNewTab || item.open_in_new_tab ? '_blank' : undefined}
                                                rel={openNewTab || item.open_in_new_tab ? 'noopener noreferrer' : undefined}
                                                className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                                            >
                                                <span>{item.label}</span>
                                                {showExternalArrow && (
                                                    <span className="text-accent text-[11px]">&#8599;</span>
                                                )}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* COLUMN 3: Kontak Kami & Kredensial */}
                    <div className="lg:col-span-4 flex flex-col">
                        <h3 className="font-bold text-base text-white mb-4">Kontak Kami</h3>

                        <ul className="space-y-3.5 text-xs text-surface-alt/85">
                            {school.address && (
                                <li className="flex items-start gap-3">
                                    <svg
                                        className="w-4 h-4 text-accent mt-0.5 shrink-0"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                    {school.googleMapsUrl ? (
                                        <a
                                            href={school.googleMapsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="leading-relaxed hover:text-accent transition-colors"
                                        >
                                            {school.address}
                                        </a>
                                    ) : (
                                        <span className="leading-relaxed">{school.address}</span>
                                    )}
                                </li>
                            )}

                            {(school.phone || school.whatsapp) && (
                                <li className="flex items-start gap-3">
                                    <svg
                                        className="w-4 h-4 text-accent mt-0.5 shrink-0"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                    </svg>
                                    <div className="space-y-0.5">
                                        {school.phone && <p>{school.phone}</p>}
                                        {school.whatsapp && <p>WA: {school.whatsapp}</p>}
                                    </div>
                                </li>
                            )}

                            {school.email && (
                                <li className="flex items-center gap-3">
                                    <svg
                                        className="w-4 h-4 text-accent shrink-0"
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
                                    <a
                                        href={`mailto:${school.email}`}
                                        className="hover:text-accent transition-colors break-all"
                                    >
                                        {school.email}
                                    </a>
                                </li>
                            )}

                            {school.serviceHours && (
                                <li className="flex items-start gap-3">
                                    <svg
                                        className="w-4 h-4 text-accent mt-0.5 shrink-0"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                    <span>{school.serviceHours}</span>
                                </li>
                            )}
                        </ul>

                        <div className="my-5 border-t border-white/15" />

                        <div className="space-y-1 text-xs text-surface-alt/75">
                            {school.npsn && <p>NPSN: {school.npsn}</p>}
                            {school.accreditation && <p>{school.accreditation}</p>}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="bg-primary-deep border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-surface-alt/75">
                    <div className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full border border-accent p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                            <img
                                src={school.logo || '/images/logo-mtsru.png'}
                                alt=""
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <span>
                            {school.footerCopyright ||
                                '© 2026 MTS Riyadlul Ulum. Hak Cipta Dilindungi Undang-Undang.'}
                        </span>
                    </div>

                    <div className="flex items-center gap-5">
                        <Link href="/privacy-policy" className="hover:text-accent transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-accent transition-colors">
                            Terms &amp; Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
