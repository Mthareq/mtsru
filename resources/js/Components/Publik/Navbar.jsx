import { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function Navbar() {
    const { url, props } = usePage();
    const school = props.school || {
        name: 'MTS RIYADLUL ULUM',
        logo: '/images/logo-mtsru.png',
    };
    const publicNav = props.publicNav || {};
    const cta = publicNav.cta || { label: 'SATUPEMUDA', url: '/ppdb' };
    const portalLinks = Array.isArray(publicNav.portalLinks) ? publicNav.portalLinks : [];
    const showPortalDropdown = Boolean(publicNav.showPortalDropdown && portalLinks.length > 0);
    const openNewTab = Boolean(publicNav.openNewTab ?? true);

    const [openDropdown, setOpenDropdown] = useState(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navRef = useRef(null);

    const currentPath = url.split('?')[0];

    const isActive = (prefix) => {
        if (prefix === '/') return currentPath === '/';
        return currentPath === prefix || currentPath.startsWith(`${prefix}/`);
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setOpenDropdown(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        setOpenDropdown(null);
        setMobileOpen(false);
    }, [url]);

    const handleTentangClick = (e, href) => {
        const [targetPath, hash] = href.split('#');
        if (currentPath === targetPath) {
            e.preventDefault();
            setOpenDropdown(null);
            setMobileOpen(false);
            if (hash) {
                const el = document.getElementById(hash);
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    window.history.replaceState(null, '', href);
                }
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                window.history.replaceState(null, '', targetPath);
            }
        }
    };

    const tentangItems = [
        { label: 'Tentang Sekolah', href: '/tentang-kami' },
        { label: 'Visi & Misi', href: '/tentang-kami#visi' },
        { label: 'Sejarah & Linimasa', href: '/tentang-kami#sejarah' },
        { label: 'Sebaran Lulusan', href: '/tentang-kami#lulusan' },
        { label: 'Para Guru', href: '/tentang-kami#guru' },
    ];

    const aktivitasItems = [
        { label: 'Ekstrakurikuler', href: '/ekstrakurikuler' },
        { label: 'Prestasi Siswa', href: '/prestasi' },
        { label: 'Galeri Kegiatan', href: '/galeri' },
    ];

    const isExternal = (href) => /^https?:\/\//i.test(href || '');

    return (
        <header
            ref={navRef}
            className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-surface-alt"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                {/* Left: Circular School Emblem + Stacked Bold Brand Name */}
                <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
                    <img
                        src={school.logo || '/images/logo-mtsru.png'}
                        alt={school.name}
                        className="w-9 h-9 object-contain rounded-full shrink-0"
                    />
                    <div className="flex flex-col leading-[1.15]">
                        <span className="font-extrabold text-primary text-[11px] tracking-wide uppercase">
                            {school.name || 'MTS RIYADLUL ULUM'}
                        </span>
                        <span className="font-extrabold text-primary text-[11px] tracking-wide uppercase">
                            BENDUNGAN
                        </span>
                    </div>
                </Link>

                {/* Right-aligned: Navigasi Utama */}
                <nav className="hidden lg:flex items-center gap-6 ml-auto mr-2">
                    <Link
                        href="/"
                        className={`group relative py-1.5 inline-flex items-center text-sm transition-colors ${isActive('/')
                            ? 'font-bold text-primary'
                            : 'font-semibold text-primary/85 hover:text-primary'
                            }`}
                    >
                        <span>Beranda</span>
                        <span
                            className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-accent origin-left transition-transform duration-300 ${isActive('/') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                }`}
                        />
                    </Link>

                    <Link
                        href="/ppdb"
                        className={`group relative py-1.5 inline-flex items-center text-sm transition-colors ${isActive('/ppdb')
                            ? 'font-bold text-primary'
                            : 'font-semibold text-primary/85 hover:text-primary'
                            }`}
                    >
                        <span>PSB</span>
                        <span
                            className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-accent origin-left transition-transform duration-300 ${isActive('/ppdb') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                }`}
                        />
                    </Link>

                    {/* Dropdown Tentang */}
                    <div
                        className="relative flex items-center"
                        onMouseEnter={() => setOpenDropdown('tentang')}
                        onMouseLeave={() => setOpenDropdown(null)}
                    >
                        <button
                            type="button"
                            onClick={() =>
                                setOpenDropdown((prev) => (prev === 'tentang' ? null : 'tentang'))
                            }
                            className={`group relative py-1.5 inline-flex items-center gap-1.5 text-sm transition-colors cursor-pointer ${isActive('/tentang-kami')
                                ? 'font-bold text-primary'
                                : 'font-semibold text-primary/85 hover:text-primary'
                                }`}
                        >
                            <span>Tentang</span>
                            <svg
                                className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'tentang' ? 'rotate-180' : ''
                                    }`}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                            <span
                                className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-accent origin-left transition-transform duration-300 ${isActive('/tentang-kami')
                                    ? 'scale-x-100'
                                    : 'scale-x-0 group-hover:scale-x-100'
                                    }`}
                            />
                        </button>

                        {openDropdown === 'tentang' && (
                            <div className="absolute top-full left-0 pt-2 w-52 z-50">
                                <div className="rounded-2xl bg-white border border-surface-alt shadow-lg py-2">
                                    {tentangItems.map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            onClick={(e) => handleTentangClick(e, item.href)}
                                            className="block px-4 py-2 text-xs font-semibold text-primary hover:bg-background hover:text-primary-hover transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <Link
                        href="/berita"
                        className={`group relative py-1.5 inline-flex items-center text-sm transition-colors ${isActive('/berita')
                            ? 'font-bold text-primary'
                            : 'font-semibold text-primary/85 hover:text-primary'
                            }`}
                    >
                        <span>Berita</span>
                        <span
                            className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-accent origin-left transition-transform duration-300 ${isActive('/berita') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                }`}
                        />
                    </Link>

                    {/* Dropdown Aktivitas & Prestasi */}
                    <div
                        className="relative flex items-center"
                        onMouseEnter={() => setOpenDropdown('aktivitas')}
                        onMouseLeave={() => setOpenDropdown(null)}
                    >
                        <button
                            type="button"
                            onClick={() =>
                                setOpenDropdown((prev) => (prev === 'aktivitas' ? null : 'aktivitas'))
                            }
                            className={`group relative py-1.5 inline-flex items-center gap-1.5 text-sm transition-colors cursor-pointer ${isActive('/ekstrakurikuler') ||
                                isActive('/prestasi') ||
                                isActive('/galeri')
                                ? 'font-bold text-primary'
                                : 'font-semibold text-primary/85 hover:text-primary'
                                }`}
                        >
                            <span>Aktivitas &amp; Prestasi</span>
                            <svg
                                className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'aktivitas' ? 'rotate-180' : ''
                                    }`}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m6 9 6 6 6-6" />
                            </svg>
                            <span
                                className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-accent origin-left transition-transform duration-300 ${isActive('/ekstrakurikuler') ||
                                    isActive('/prestasi') ||
                                    isActive('/galeri')
                                    ? 'scale-x-100'
                                    : 'scale-x-0 group-hover:scale-x-100'
                                    }`}
                            />
                        </button>

                        {openDropdown === 'aktivitas' && (
                            <div className="absolute top-full left-0 pt-2 w-52 z-50">
                                <div className="rounded-2xl bg-white border border-surface-alt shadow-lg py-2">
                                    {aktivitasItems.map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            className="block px-4 py-2 text-xs font-semibold text-primary hover:bg-background hover:text-primary-hover transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-3 shrink-0">
                    {showPortalDropdown && (
                        <div
                            className="relative hidden md:block"
                            onMouseEnter={() => setOpenDropdown('portal')}
                            onMouseLeave={() => setOpenDropdown(null)}
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    setOpenDropdown((prev) => (prev === 'portal' ? null : 'portal'))
                                }
                                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-white border border-surface-alt hover:border-primary text-xs font-bold text-primary transition-colors cursor-pointer"
                            >
                                <span>Portal</span>
                                <svg
                                    className="w-3 h-3"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                >
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </button>

                            {openDropdown === 'portal' && (
                                <div className="absolute right-0 top-full pt-2 w-56 z-50">
                                    <div className="rounded-2xl bg-white border border-surface-alt shadow-lg py-2">
                                        {portalLinks.map((item, idx) => (
                                            <a
                                                key={idx}
                                                href={item.url}
                                                target={openNewTab || item.open_in_new_tab ? '_blank' : undefined}
                                                rel={openNewTab || item.open_in_new_tab ? 'noopener noreferrer' : undefined}
                                                className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-primary hover:bg-background transition-colors"
                                            >
                                                <span>{item.label}</span>
                                                <span className="text-accent text-[11px]">&#8599;</span>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Theme Icon Button */}
                    <button
                        type="button"
                        aria-label="Ubah tema tampilan"
                        className="hidden sm:inline-flex w-8 h-8 rounded-lg bg-surface-alt/50 hover:bg-surface-alt items-center justify-center text-primary transition-colors cursor-pointer"
                    >
                        <svg
                            className="w-4 h-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="12" r="4" />
                            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                        </svg>
                    </button>

                    {/* Solid Accent CTA */}
                    {cta?.url &&
                        (isExternal(cta.url) ? (
                            <a
                                href={cta.url}
                                target={openNewTab ? '_blank' : undefined}
                                rel={openNewTab ? 'noopener noreferrer' : undefined}
                                className="hidden sm:inline-flex items-center justify-center h-9 px-5 rounded-xl bg-accent hover:bg-accent-hover text-primary-deep font-extrabold text-xs tracking-wider uppercase transition-colors shadow-sm"
                            >
                                {cta.label || 'SATUPEMUDA'}
                            </a>
                        ) : (
                            <Link
                                href={cta.url}
                                className="hidden sm:inline-flex items-center justify-center h-9 px-5 rounded-xl bg-accent hover:bg-accent-hover text-primary-deep font-extrabold text-xs tracking-wider uppercase transition-colors shadow-sm"
                            >
                                {cta.label || 'SATUPEMUDA'}
                            </Link>
                        ))}

                    {/* Mobile Hamburger Button */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label="Toggle menu navigasi"
                        className="lg:hidden w-10 h-10 rounded-full border border-surface-alt bg-white inline-flex items-center justify-center text-primary cursor-pointer"
                    >
                        <svg
                            className="w-5 h-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                        >
                            {mobileOpen ? (
                                <path d="M18 6 6 18M6 6l12 12" />
                            ) : (
                                <path d="M4 7h16M4 12h16M4 17h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            {mobileOpen && (
                <div className="lg:hidden border-t border-surface-alt bg-background px-4 py-4 space-y-2">
                    <Link href="/" className="block px-3 py-2 rounded-xl text-xs font-bold text-primary hover:bg-white">
                        Beranda
                    </Link>
                    <Link href="/ppdb" className="block px-3 py-2 rounded-xl text-xs font-bold text-primary hover:bg-white">
                        PSB
                    </Link>
                    <div className="px-3 py-1.5 space-y-1">
                        <p className="text-[11px] font-extrabold uppercase text-primary-soft">Tentang</p>
                        {tentangItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={(e) => handleTentangClick(e, item.href)}
                                className="block pl-3 py-1.5 text-xs font-semibold text-primary hover:text-accent-dark"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                    <Link href="/berita" className="block px-3 py-2 rounded-xl text-xs font-bold text-primary hover:bg-white">
                        Berita
                    </Link>
                    <div className="px-3 py-1.5 space-y-1">
                        <p className="text-[11px] font-extrabold uppercase text-primary-soft">
                            Aktivitas &amp; Prestasi
                        </p>
                        {aktivitasItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="block pl-3 py-1.5 text-xs font-semibold text-primary hover:text-accent-dark"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                    {cta?.url && (
                        <div className="pt-2">
                            <Link
                                href={cta.url}
                                className="w-full inline-flex items-center justify-center h-10 px-6 rounded-full bg-accent hover:bg-accent-hover text-primary-deep font-extrabold text-xs tracking-wider uppercase"
                            >
                                {cta.label || 'SATUPEMUDA'}
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}
