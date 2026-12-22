import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../../../Layouts/AdminLayout';

const STATUS_BADGES = {
    published: { label: 'Terbit', className: 'bg-surface-alt text-primary' },
    draft: { label: 'Draf', className: 'bg-accent/25 text-accent-dark' },
    scheduled: { label: 'Terjadwal', className: 'bg-surface-alt/60 text-primary-soft' },
};

export default function Index({
    status = 'all',
    search = '',
    periode = 'all',
    totalBerita = 0,
    totalPublished = 0,
    totalDraft = 0,
    totalScheduled = 0,
    beritaList = { data: [], from: 0, to: 0, total: 0, current_page: 1, last_page: 1, pages: [] },
}) {
    const [searchQuery, setSearchQuery] = useState(search);
    const [selectedIds, setSelectedIds] = useState([]);

    const rows = beritaList.data || [];

    const visitWithFilters = (overrides = {}) => {
        router.get(
            '/admin/publikasi/berita',
            { status, q: searchQuery, periode, ...overrides },
            { preserveState: true, replace: true }
        );
    };

    const handleSearch = (e) => {
        e.preventDefault();
        visitWithFilters({ q: searchQuery });
    };

    const handleDelete = (id) => {
        if (!window.confirm('Hapus berita ini?')) return;
        router.delete(`/admin/publikasi/berita/${id}`, { preserveScroll: true });
    };

    const allChecked = rows.length > 0 && rows.every((b) => selectedIds.includes(b.id));

    const toggleAll = (checked) => {
        setSelectedIds(checked ? rows.map((b) => b.id) : []);
    };

    const toggleOne = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const tabs = [
        { key: 'all', label: `Semua (${totalBerita})` },
        { key: 'published', label: `Terbit (${totalPublished})` },
        { key: 'draft', label: `Draf (${totalDraft})` },
        { key: 'scheduled', label: `Terjadwal (${totalScheduled})` },
    ];

    const topbarActions = (
        <Link
            href="/admin/publikasi/berita/buat"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-background text-[13px] tracking-[1.04px] transition-colors"
        >
            <img src="/images/admin/dashboard/plus.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
            <span>Tulis Berita Baru</span>
        </Link>
    );

    return (
        <AdminLayout
            title="Manajemen Berita & Publikasi"
            breadcrumb="Admin Panel / Publikasi & Kesiswaan / Berita & Galeri"
            pageTitle="Manajemen Berita & Publikasi"
            topbarActions={topbarActions}
        >
            <div className="flex flex-col gap-6">
                {/* ROW 1: 3 Kartu Ringkasan */}
                <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="font-normal text-primary-soft text-[13px] leading-[18px]">Total Berita</span>
                            <p className="font-bold text-primary text-[32px] leading-[38px] tracking-[-0.5px]">{totalBerita}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                            <img src="/images/admin/dashboard/kpi-berita.svg" alt="" width={20} height={20} className="w-5 h-5" />
                        </div>
                    </article>

                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="font-normal text-primary-soft text-[13px] leading-[18px]">Sudah Terbit</span>
                            <p className="font-bold text-primary text-[32px] leading-[38px] tracking-[-0.5px]">{totalPublished}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-surface-alt/70 flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="9" />
                                <path d="m9 12 2 2 4-4" />
                            </svg>
                        </div>
                    </article>

                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="font-normal text-primary-soft text-[13px] leading-[18px]">Draf Tersimpan</span>
                            <p className="font-bold text-accent-dark text-[32px] leading-[38px] tracking-[-0.5px]">{totalDraft}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                            <img src="/images/admin/dashboard/action-edit.svg" alt="" width={18} height={18} className="w-[18px] h-[18px]" />
                        </div>
                    </article>
                </section>

                {/* ROW 2: Tabel Daftar Berita */}
                <section className="bg-white border border-surface-alt rounded-2xl shadow-[0_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
                    <div className="p-5 sm:p-6 border-b border-surface-alt flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.key}
                                    type="button"
                                    onClick={() => visitWithFilters({ status: tab.key })}
                                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                                        status === tab.key
                                            ? 'bg-primary text-background'
                                            : 'bg-background border border-surface-alt text-primary-soft hover:bg-surface-alt/60 hover:text-primary'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <form onSubmit={handleSearch} className="flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-2 h-10 w-full sm:w-[240px] px-4 rounded-full bg-background/70 border border-surface-alt focus-within:border-primary focus-within:bg-white transition-colors">
                                <img src="/images/admin/dashboard/search.svg" alt="" width={16} height={16} className="w-4 h-4 shrink-0" />
                                <input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Cari judul atau kutipan berita..."
                                    className="w-full bg-transparent text-xs font-normal text-primary placeholder:text-primary-soft/60 focus:outline-none"
                                />
                            </div>

                            <select
                                value={periode}
                                onChange={(e) => visitWithFilters({ periode: e.target.value })}
                                className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs font-semibold text-primary focus:outline-none focus:border-primary"
                            >
                                <option value="all">Semua Periode</option>
                                <option value="month">Bulan Ini</option>
                                <option value="year">Tahun Ini</option>
                            </select>
                        </form>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-background/70 border-b border-surface-alt">
                                    <th className="pl-6 pr-2 py-3.5 w-10">
                                        <input
                                            type="checkbox"
                                            checked={allChecked}
                                            onChange={(e) => toggleAll(e.target.checked)}
                                            className="w-4 h-4 rounded accent-primary"
                                            aria-label="Pilih semua berita"
                                        />
                                    </th>
                                    <th className="px-4 py-3.5 font-semibold text-primary-soft text-xs tracking-[0.6px] uppercase">ARTIKEL &amp; RINGKASAN</th>
                                    <th className="px-4 py-3.5 font-semibold text-primary-soft text-xs tracking-[0.6px] uppercase whitespace-nowrap">PENULIS</th>
                                    <th className="px-4 py-3.5 font-semibold text-primary-soft text-xs tracking-[0.6px] uppercase whitespace-nowrap">TANGGAL TAYANG</th>
                                    <th className="px-4 py-3.5 font-semibold text-primary-soft text-xs tracking-[0.6px] uppercase">STATUS</th>
                                    <th className="pl-4 pr-6 py-3.5 font-semibold text-primary-soft text-xs tracking-[0.6px] uppercase text-right">AKSI</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-alt">
                                {rows.length > 0 ? (
                                    rows.map((berita) => {
                                        const badge = STATUS_BADGES[berita.status] || STATUS_BADGES.draft;
                                        return (
                                            <tr key={berita.id} className="hover:bg-background/50 transition-colors">
                                                <td className="pl-6 pr-2 py-4">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedIds.includes(berita.id)}
                                                        onChange={() => toggleOne(berita.id)}
                                                        className="w-4 h-4 rounded accent-primary"
                                                        aria-label="Pilih berita"
                                                    />
                                                </td>
                                                <td className="px-4 py-4">
                                                    <div className="flex items-center gap-3.5 min-w-[260px] max-w-[460px]">
                                                        <img
                                                            src={berita.cover_image_url}
                                                            alt=""
                                                            className="w-12 h-12 rounded-xl object-cover shrink-0 border border-surface-alt bg-background"
                                                        />
                                                        <div className="flex flex-col gap-0.5 min-w-0">
                                                            <Link
                                                                href={`/admin/publikasi/berita/${berita.id}/edit`}
                                                                className="font-bold text-primary text-[13px] leading-[18px] hover:underline line-clamp-2"
                                                            >
                                                                {berita.title}
                                                            </Link>
                                                            <p className="font-normal text-primary-soft text-xs leading-4 line-clamp-1">
                                                                {berita.excerpt}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-4 font-medium text-primary-soft text-xs whitespace-nowrap">
                                                    {berita.author_name}
                                                </td>
                                                <td className="px-4 py-4 font-normal text-primary-soft text-xs whitespace-nowrap">
                                                    {berita.formatted_date}
                                                </td>
                                                <td className="px-4 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex items-center px-3 py-1 rounded-full font-semibold text-xs leading-4 ${badge.className}`}>
                                                        {badge.label}
                                                    </span>
                                                </td>
                                                <td className="pl-4 pr-6 py-4 text-right whitespace-nowrap">
                                                    <div className="inline-flex items-center gap-1.5">
                                                        <Link
                                                            href={`/admin/publikasi/berita/${berita.id}/edit`}
                                                            title="Sunting berita"
                                                            className="p-1.5 rounded-xl hover:bg-surface-alt/70 transition-colors"
                                                        >
                                                            <img src="/images/admin/dashboard/action-edit.svg" alt="Sunting" width={18} height={18} className="w-[18px] h-[18px]" />
                                                        </Link>
                                                        <a
                                                            href={`/berita/${berita.slug || berita.id}`}
                                                            title="Pratinjau berita"
                                                            className="p-1.5 rounded-xl hover:bg-surface-alt/70 transition-colors"
                                                        >
                                                            <img src="/images/admin/dashboard/action-eye.svg" alt="Pratinjau" width={18} height={18} className="w-[18px] h-[18px]" />
                                                        </a>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(berita.id)}
                                                            title="Hapus berita"
                                                            className="p-1.5 rounded-xl hover:bg-red-50 transition-colors"
                                                        >
                                                            <img src="/images/admin/hero/trash.svg" alt="Hapus" width={16} height={16} className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-10 text-center text-[13px] font-semibold text-primary-soft">
                                            Belum ada berita yang sesuai dengan filter.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer Tabel & Pagination */}
                    <div className="px-6 py-4 border-t border-surface-alt flex flex-wrap items-center justify-between gap-4">
                        <p className="font-medium text-xs text-primary-soft">
                            Menampilkan {beritaList.from}&ndash;{beritaList.to} dari {beritaList.total} berita
                        </p>

                        {beritaList.last_page > 1 && (
                            <div className="flex items-center gap-1.5">
                                {beritaList.prev_page_url ? (
                                    <Link
                                        href={beritaList.prev_page_url}
                                        className="w-8 h-8 rounded-full border border-surface-alt hover:bg-surface-alt/60 flex items-center justify-center text-xs text-primary"
                                    >
                                        &lsaquo;
                                    </Link>
                                ) : (
                                    <span className="w-8 h-8 rounded-full border border-surface-alt flex items-center justify-center text-xs text-primary-soft/40">
                                        &lsaquo;
                                    </span>
                                )}

                                {beritaList.pages.map((p) => (
                                    <Link
                                        key={p.page}
                                        href={p.url}
                                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                                            p.page === beritaList.current_page
                                                ? 'bg-primary text-background'
                                                : 'border border-surface-alt text-primary hover:bg-surface-alt/60'
                                        }`}
                                    >
                                        {p.page}
                                    </Link>
                                ))}

                                {beritaList.next_page_url ? (
                                    <Link
                                        href={beritaList.next_page_url}
                                        className="w-8 h-8 rounded-full border border-surface-alt hover:bg-surface-alt/60 flex items-center justify-center text-xs text-primary"
                                    >
                                        &rsaquo;
                                    </Link>
                                ) : (
                                    <span className="w-8 h-8 rounded-full border border-surface-alt flex items-center justify-center text-xs text-primary-soft/40">
                                        &rsaquo;
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}
