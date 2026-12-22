import { useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';

const ROLE_LABELS = {
    super_admin: 'Tata Usaha',
    editor_publikasi: 'Tim Publikasi',
    operator_ppdb: 'Operator PSB',
    operator_kesiswaan: 'Kesiswaan',
};

export default function Topbar({
    breadcrumb = 'Admin Panel / Dashboard',
    pageTitle = 'Ringkasan Sistem',
    actions = null,
    initialSearch = '',
}) {
    const { url, props } = usePage();
    const user = props.auth?.user;
    const userName = user?.name || 'Admin Utama';
    const initials =
        userName
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((p) => p[0]?.toUpperCase() || '')
            .join('') || 'AD';
    const roleLabel = ROLE_LABELS[user?.role] || 'Administrator';

    const [searchQuery, setSearchQuery] = useState(initialSearch);

    const handleSearch = (e) => {
        e.preventDefault();
        const cleanUrl = url.split('?')[0];
        router.get(cleanUrl, { q: searchQuery }, { preserveState: true, replace: true });
    };

    return (
        <header className="h-20 bg-background border-b border-surface-alt px-6 lg:px-9 flex items-center justify-between gap-4 shrink-0">
            <div className="flex flex-col min-w-0">
                <span className="font-semibold text-primary-soft text-xs leading-4 truncate">
                    {breadcrumb}
                </span>
                <h1 className="font-bold text-primary text-lg leading-6 tracking-[-0.45px] truncate">
                    {pageTitle}
                </h1>
            </div>

            <div className="flex items-center gap-3 lg:gap-4 shrink-0">
                {actions ? (
                    actions
                ) : (
                    <>
                        <form
                            onSubmit={handleSearch}
                            className="hidden md:flex items-center gap-2 h-10 w-[240px] px-[17px] rounded-full bg-white border border-surface-alt focus-within:border-primary transition-colors"
                        >
                            <img
                                src="/images/admin/dashboard/search.svg"
                                alt=""
                                width={18}
                                height={18}
                                className="w-[18px] h-[18px] shrink-0"
                            />
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari berita, ekskul, data..."
                                className="w-full bg-transparent text-[13px] font-normal text-primary placeholder:text-primary-soft/60 focus:outline-none"
                            />
                        </form>

                        <Link
                            href="/admin/publikasi/berita/buat"
                            className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-primary hover:bg-primary-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                        >
                            <img
                                src="/images/admin/dashboard/plus.svg"
                                alt=""
                                width={18}
                                height={18}
                                className="w-[18px] h-[18px] shrink-0"
                            />
                            <span className="hidden sm:inline font-bold text-background text-[13px] tracking-[1.04px] leading-[18px] whitespace-nowrap">
                                Buat Berita Baru
                            </span>
                        </Link>

                        <div className="flex items-center gap-2.5 pl-[7px] pr-[15px] py-[5px] rounded-full bg-white border border-surface-alt">
                            <div className="w-8 h-8 rounded-full bg-primary-deep flex items-center justify-center shrink-0">
                                <span className="font-semibold text-accent text-xs leading-4">
                                    {initials}
                                </span>
                            </div>
                            <div className="hidden sm:flex flex-col leading-tight">
                                <span className="font-semibold text-primary text-xs leading-4">
                                    {userName}
                                </span>
                                <span className="font-semibold text-primary-soft text-xs leading-4">
                                    {roleLabel}
                                </span>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
