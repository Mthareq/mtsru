import { useEffect, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';

const MENU_GROUPS = [
    {
        label: 'HALAMAN BERANDA',
        items: [
            {
                label: 'Hero & Running Text',
                icon: '/images/admin/sidebar/hero.svg',
                href: '/admin/beranda/hero',
                patterns: ['/admin/beranda/hero'],
            },
            {
                label: 'Statistik & Dalam Angka',
                icon: '/images/admin/sidebar/statistik.svg',
                href: '/admin/beranda/statistik',
                patterns: ['/admin/beranda/statistik'],
            },
            {
                label: 'Pilar & Sambutan',
                icon: '/images/admin/sidebar/pilar.svg',
                href: '/admin/beranda/pilar',
                patterns: ['/admin/beranda/pilar'],
            },
            {
                label: 'Widget Media Sosial',
                icon: '/images/admin/sidebar/sosmed.svg',
                href: '/admin/beranda/sosmed',
                patterns: ['/admin/beranda/sosmed'],
            },
        ],
    },
    {
        label: 'PROFIL & KELEMBAGAAN',
        items: [
            {
                label: 'Visi & Misi Sekolah',
                icon: '/images/admin/sidebar/visi-misi.svg',
                href: '/admin/kelembagaan/visi-misi',
                patterns: ['/admin/kelembagaan/visi-misi'],
            },
            {
                label: 'Sejarah & Linimasa',
                icon: '/images/admin/sidebar/sejarah.svg',
                href: '/admin/kelembagaan/sejarah',
                patterns: ['/admin/kelembagaan/sejarah'],
            },
            {
                label: 'Data Sebaran Lulusan',
                icon: '/images/admin/sidebar/sebaran.svg',
                href: '/admin/kelembagaan/sebaran',
                patterns: ['/admin/kelembagaan/sebaran'],
            },
            {
                label: 'Para Guru',
                icon: '/images/admin/sidebar/kepemimpinan.svg',
                href: '/admin/kelembagaan/kepemimpinan',
                patterns: ['/admin/kelembagaan/kepemimpinan'],
            },
        ],
    },
    {
        label: 'PUBLIKASI & KESISWAAN',
        items: [
            {
                label: 'Berita & Galeri',
                icon: '/images/admin/sidebar/berita.svg',
                href: '/admin/publikasi/berita',
                patterns: ['/admin/publikasi/berita', '/admin/publikasi/galeri'],
                children: [
                    {
                        label: 'Kelola Galeri Foto',
                        href: '/admin/publikasi/galeri',
                        patterns: ['/admin/publikasi/galeri'],
                    },
                    {
                        label: 'Kelola Semua Berita',
                        href: '/admin/publikasi/berita',
                        patterns: ['/admin/publikasi/berita'],
                    },
                ],
            },
            {
                label: 'Ekstrakurikuler',
                icon: '/images/admin/sidebar/ekskul.svg',
                href: '/admin/publikasi/ekstrakurikuler',
                patterns: ['/admin/publikasi/ekstrakurikuler'],
                children: [
                    {
                        label: 'Kelola Data Eskul',
                        href: '/admin/publikasi/ekstrakurikuler/data',
                        patterns: ['/admin/publikasi/ekstrakurikuler/data'],
                    },
                    {
                        label: 'Kelola Kategori',
                        href: '/admin/publikasi/ekstrakurikuler',
                        exactOrPrefix: ['/admin/publikasi/ekstrakurikuler/kategori'],
                        exact: '/admin/publikasi/ekstrakurikuler',
                    },
                ],
            },
            {
                label: 'Prestasi Siswa',
                icon: '/images/admin/sidebar/prestasi.svg',
                href: '/admin/publikasi/prestasi',
                patterns: ['/admin/publikasi/prestasi'],
                children: [
                    {
                        label: 'Halaman Prestasi',
                        href: '/admin/publikasi/prestasi',
                        exact: '/admin/publikasi/prestasi',
                    },
                    {
                        label: 'Arsip Tabel Prestasi',
                        href: '/admin/publikasi/prestasi/arsip',
                        patterns: ['/admin/publikasi/prestasi/arsip'],
                    },
                ],
            },
        ],
    },
    {
        label: 'PENERIMAAN (PSB)',
        items: [
            {
                label: 'Panduan & Jalur\nPSB',
                icon: '/images/admin/sidebar/psb-panduan.svg',
                href: '/admin/ppdb/panduan',
                patterns: ['/admin/ppdb/panduan'],
            },
            {
                label: 'Jadwal, Biaya & Syarat',
                icon: '/images/admin/sidebar/psb-jadwal.svg',
                href: '/admin/ppdb/jadwal',
                patterns: ['/admin/ppdb/jadwal', '/admin/ppdb/syarat', '/admin/ppdb/materi', '/admin/ppdb/biaya'],
            },
        ],
    },
    {
        label: 'PENGATURAN',
        items: [
            {
                label: 'Kontak, Footer & Akun',
                icon: '/images/admin/sidebar/pengaturan.svg',
                href: '/admin/pengaturan/identitas',
                patterns: ['/admin/pengaturan'],
            },
        ],
    },
];

function matchPath(currentUrl, item) {
    const cleanUrl = currentUrl.split('?')[0];
    if (item.exact && cleanUrl === item.exact) return true;
    if (item.exactOrPrefix?.some((p) => cleanUrl.startsWith(p))) return true;
    if (item.patterns?.some((p) => cleanUrl.startsWith(p))) return true;
    return false;
}

export default function Sidebar() {
    const { url, props } = usePage();
    const cleanUrl = url.split('?')[0];
    const school = props.school || { name: 'MTS RIYADLUL ULUM', logo: '/images/logo-mtsru.png' };

    const [openMenus, setOpenMenus] = useState({});

    useEffect(() => {
        const next = {};
        MENU_GROUPS.forEach((group) => {
            group.items.forEach((item) => {
                if (item.children && matchPath(cleanUrl, item)) {
                    next[item.label] = true;
                }
            });
        });
        setOpenMenus((prev) => ({ ...prev, ...next }));
    }, [cleanUrl]);

    const toggleMenu = (label) => {
        setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
    };

    const handleLogout = (e) => {
        e.preventDefault();
        router.post('/logout');
    };

    const isDashboardActive = cleanUrl.startsWith('/admin/dashboard');

    return (
        <>
            <style>{`
                .sidebar-scroll::-webkit-scrollbar { width: 5px; }
                .sidebar-scroll::-webkit-scrollbar-track { background: #1A290F; }
                .sidebar-scroll::-webkit-scrollbar-thumb { background-color: #F4991A; border-radius: 9999px; }
                .sidebar-scroll::-webkit-scrollbar-thumb:hover { background-color: #DC840C; }
                .sidebar-scroll::-webkit-scrollbar-button { display: none; height: 0; }
            `}</style>
            <aside
                id="admin-sidebar"
                aria-label="Navigasi Admin CMS"
                className="sticky top-0 h-screen w-[270px] shrink-0 bg-gradient-to-b from-primary-sidebar to-primary-sidebar-end border-r border-surface-alt/15 flex flex-col justify-between select-none overflow-hidden"
            >
                <div className="flex flex-col w-full flex-1 min-h-0">
                    {/* Top Brand Header */}
                    <div className="flex items-center gap-3 px-5 pt-6 pb-[25px] border-b border-surface-alt/15 shrink-0">
                        <img
                            src={school.logo || '/images/logo-mtsru.png'}
                            alt="Logo MTS Riyadlul Ulum"
                            className="w-10 h-10 object-contain rounded-full shrink-0"
                        />
                        <div className="flex flex-col min-w-0">
                            <span className="font-bold text-background text-[13px] tracking-[0.65px] leading-[18px] uppercase truncate">
                                {school.name || 'MTS RIYADLUL ULUM'}
                            </span>
                            <span className="font-semibold text-accent text-xs leading-4 mt-0.5">
                                Admin CMS Portal
                            </span>
                        </div>
                    </div>

                    {/* Scrollable Menu Navigation */}
                    <nav className="sidebar-scroll flex-1 min-h-0 flex flex-col gap-4 px-3.5 py-5 overflow-y-auto">
                        <Link
                            href="/admin/dashboard"
                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[24px] text-[13px] tracking-[1.04px] leading-[18px] transition-colors ${
                                isDashboardActive
                                    ? 'text-accent font-bold'
                                    : 'text-surface-alt font-semibold hover:bg-surface-alt/10 hover:text-background'
                            }`}
                        >
                            <span
                                className="w-[18px] h-[18px] shrink-0 bg-current"
                                style={{
                                    WebkitMask: "url('/images/admin/sidebar/dashboard.svg') no-repeat center / contain",
                                    mask: "url('/images/admin/sidebar/dashboard.svg') no-repeat center / contain",
                                }}
                                aria-hidden="true"
                            />
                            <span>Dashboard &amp; Ringkasan</span>
                        </Link>

                        {MENU_GROUPS.map((group) => (
                            <div key={group.label} className="flex flex-col gap-1.5 w-full">
                                <div className="px-3">
                                    <span className="font-semibold text-surface-alt/60 text-xs tracking-[0.6px] leading-4 uppercase">
                                        {group.label}
                                    </span>
                                </div>

                                <div className="flex flex-col gap-0.5 w-full">
                                    {group.items.map((item) => {
                                        const isActive = matchPath(cleanUrl, item);
                                        const isOpen = !!openMenus[item.label];

                                        if (item.children) {
                                            return (
                                                <div key={item.label} className="flex flex-col">
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleMenu(item.label)}
                                                        aria-expanded={isOpen}
                                                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-2xl text-[13px] leading-[18px] transition-colors ${
                                                            isActive
                                                                ? 'text-accent font-bold'
                                                                : 'text-surface-alt font-normal hover:bg-surface-alt/10 hover:text-background'
                                                        }`}
                                                    >
                                                        <span className="flex items-center gap-3 min-w-0">
                                                            <span
                                                                className="w-[17px] h-[17px] shrink-0 bg-current"
                                                                style={{
                                                                    WebkitMask: `url('${item.icon}') no-repeat center / contain`,
                                                                    mask: `url('${item.icon}') no-repeat center / contain`,
                                                                }}
                                                                aria-hidden="true"
                                                            />
                                                            <span className="whitespace-pre-line text-left">{item.label}</span>
                                                        </span>
                                                        <svg
                                                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                                                                isOpen ? 'rotate-180' : ''
                                                            }`}
                                                            viewBox="0 0 20 20"
                                                            fill="currentColor"
                                                            aria-hidden="true"
                                                        >
                                                            <path
                                                                fillRule="evenodd"
                                                                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                                                clipRule="evenodd"
                                                            />
                                                        </svg>
                                                    </button>

                                                    {isOpen && (
                                                        <div className="ml-5 pl-3.5 pr-1 py-1 flex flex-col gap-0.5 border-l border-surface-alt/15">
                                                            {item.children.map((child) => {
                                                                const isChildActive = matchPath(cleanUrl, child);
                                                                return (
                                                                    <Link
                                                                        key={child.href}
                                                                        href={child.href}
                                                                        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-[12px] leading-[17px] transition-colors ${
                                                                            isChildActive
                                                                                ? 'text-accent font-bold'
                                                                                : 'text-surface-alt/80 font-normal hover:bg-surface-alt/10 hover:text-background'
                                                                        }`}
                                                                    >
                                                                        <span
                                                                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                                                                isChildActive ? 'bg-accent' : 'bg-surface-alt/40'
                                                                            }`}
                                                                        />
                                                                        <span>{child.label}</span>
                                                                    </Link>
                                                                );
                                                            })}
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        }

                                        return (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-2xl text-[13px] leading-[18px] transition-colors ${
                                                    isActive
                                                        ? 'text-accent font-bold'
                                                        : 'text-surface-alt font-normal hover:bg-surface-alt/10 hover:text-background'
                                                }`}
                                            >
                                                <span className="flex items-center gap-3 min-w-0">
                                                    <span
                                                        className="w-[17px] h-[17px] shrink-0 bg-current"
                                                        style={{
                                                            WebkitMask: `url('${item.icon}') no-repeat center / contain`,
                                                            mask: `url('${item.icon}') no-repeat center / contain`,
                                                        }}
                                                        aria-hidden="true"
                                                    />
                                                    <span className="whitespace-pre-line">{item.label}</span>
                                                </span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Bagian Bawah: Quick Link & Keluar */}
                <div className="border-t border-surface-alt/15 px-5 pt-[17px] pb-4 flex flex-col gap-2.5">
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-[24px] bg-surface-alt/[0.08] hover:bg-surface-alt/15 transition-colors"
                    >
                        <span className="flex items-center gap-2">
                            <img
                                src="/images/admin/sidebar/external-site.svg"
                                alt=""
                                width={16}
                                height={16}
                                className="w-4 h-4 shrink-0"
                            />
                            <span className="font-semibold text-background text-xs leading-4">
                                Lihat Website Publik
                            </span>
                        </span>
                        <img
                            src="/images/admin/sidebar/chevron-right.svg"
                            alt=""
                            width={16}
                            height={16}
                            className="w-4 h-4 shrink-0"
                        />
                    </a>

                    <form onSubmit={handleLogout}>
                        <button
                            type="submit"
                            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-[24px] bg-surface-alt/[0.06] hover:bg-red-500/20 border border-surface-alt/10 hover:border-red-400/30 text-surface-alt hover:text-background transition-colors"
                        >
                            <span className="flex items-center gap-2">
                                <svg
                                    className="w-4 h-4 shrink-0 text-accent"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                                <span className="font-semibold text-xs leading-4">Keluar</span>
                            </span>
                            <img
                                src="/images/admin/sidebar/chevron-right.svg"
                                alt=""
                                width={16}
                                height={16}
                                className="w-4 h-4 shrink-0 opacity-70"
                            />
                        </button>
                    </form>
                </div>
            </aside>
        </>
    );
}
