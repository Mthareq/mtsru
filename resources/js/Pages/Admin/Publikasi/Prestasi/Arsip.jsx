import { useEffect, useState } from 'react';
import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../../../Layouts/AdminLayout';
import PosterModal from '../../../../Components/Admin/PosterModal';

export default function Arsip({
    posters: initialPosters = { data: [], total: 0, current_page: 1, last_page: 1, pages: [] },
    bidangs = [],
    tingkats = [],
    search = '',
    bidangFilter = '',
    tingkatFilter = '',
    totalPoster = 0,
    bidangPilihan = [],
    tingkatPilihan = [],
}) {
    const [rows, setRows] = useState(initialPosters.data || []);
    const [q, setQ] = useState(search);
    const [bidang, setBidang] = useState(bidangFilter);
    const [tingkat, setTingkat] = useState(tingkatFilter);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingPoster, setEditingPoster] = useState(null);

    useEffect(() => {
        setRows(initialPosters.data || []);
    }, [initialPosters]);

    const handleFilter = (e) => {
        e.preventDefault();
        router.get(
            '/admin/publikasi/prestasi/arsip',
            { q, bidang, tingkat },
            { preserveState: true, replace: true }
        );
    };

    const handleToggle = async (poster) => {
        const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
        try {
            const res = await fetch(`/admin/publikasi/prestasi/poster/${poster.id}/tampil`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrf,
                    Accept: 'application/json',
                },
                body: '{}',
            });
            const result = await res.json();
            if (result.success) {
                setRows((prev) =>
                    prev.map((p) => (p.id === poster.id ? { ...p, is_visible: result.is_visible } : p))
                );
            }
        } catch {
            // ignore transient error
        }
    };

    const handleDelete = (posterId) => {
        if (!window.confirm('Hapus poster prestasi ini?')) return;
        router.delete(`/admin/publikasi/prestasi/poster/${posterId}`, { preserveScroll: true });
    };

    const topbarActions = (
        <button
            type="button"
            onClick={() => {
                setEditingPoster(null);
                setModalOpen(true);
            }}
            className="inline-flex items-center h-10 px-4 rounded-full bg-accent hover:bg-accent-hover transition-colors"
        >
            <span className="font-bold text-[13px] text-text-main whitespace-nowrap">+ Tambah Poster Prestasi</span>
        </button>
    );

    return (
        <AdminLayout
            title="Arsip Prestasi Siswa"
            breadcrumb="Admin Panel / Publikasi & Kesiswaan / Prestasi Siswa / Arsip Tabel Prestasi"
            pageTitle="Arsip Data Prestasi"
            topbarActions={topbarActions}
        >
            <section className="rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 border-b border-surface-alt">
                    <div>
                        <h2 className="font-bold text-[16px] text-primary">Arsip Data Prestasi ({totalPoster})</h2>
                        <p className="mt-1 text-[12px] text-text-secondary">Kelola seluruh poster prestasi siswa.</p>
                    </div>
                    <form onSubmit={handleFilter} className="flex flex-wrap items-center gap-2">
                        <input
                            type="search"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Cari siswa / lomba..."
                            className="h-10 w-[220px] px-4 rounded-full bg-background border border-surface-alt text-[12px] text-primary focus:outline-none"
                        />
                        <select
                            value={bidang}
                            onChange={(e) => setBidang(e.target.value)}
                            className="h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none"
                        >
                            <option value="">Semua Bidang</option>
                            {bidangs.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                        <select
                            value={tingkat}
                            onChange={(e) => setTingkat(e.target.value)}
                            className="h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none"
                        >
                            <option value="">Semua Tingkat</option>
                            {tingkats.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                        <button
                            type="submit"
                            className="h-10 px-4 rounded-full border border-surface-alt text-[12px] font-bold text-primary hover:border-primary transition-colors"
                        >
                            Cari
                        </button>
                    </form>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[900px]">
                        <thead>
                            <tr className="bg-surface-alt/50 text-[11px] font-bold tracking-[0.6px] text-text-secondary">
                                <th className="px-6 py-3.5">SISWA / TIM</th>
                                <th className="px-4 py-3.5">KOMPETISI</th>
                                <th className="px-4 py-3.5">BIDANG</th>
                                <th className="px-4 py-3.5">TINGKAT</th>
                                <th className="px-4 py-3.5">PENGHARGAAN</th>
                                <th className="px-4 py-3.5">TANGGAL</th>
                                <th className="px-6 py-3.5">TAMPIL &amp; AKSI</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-surface-alt">
                            {rows.length > 0 ? (
                                rows.map((poster) => (
                                    <tr key={poster.id} className="hover:bg-background/70 transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-[13px] font-bold text-primary">{poster.student_name}</p>
                                            <p className="text-[11px] text-text-secondary">{poster.student_class}</p>
                                        </td>
                                        <td className="px-4 py-4">
                                            <p className="text-[12px] text-primary">{poster.competition_name}</p>
                                            <p className="text-[11px] text-text-secondary">{poster.organizer}</p>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className="rounded-full bg-surface-alt px-3 py-1 text-[11px] font-semibold text-primary">
                                                {poster.field_category}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-[12px] text-primary">{poster.level}</td>
                                        <td className="px-4 py-4 text-[12px] text-primary">{poster.award_title}</td>
                                        <td className="px-4 py-4 text-[12px] text-primary">{poster.achievement_date_formatted}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggle(poster)}
                                                    className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
                                                        poster.is_visible ? 'bg-primary' : 'bg-[#D8D2C4]'
                                                    }`}
                                                    aria-label="Ubah tampilan poster"
                                                >
                                                    <span
                                                        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-accent transition-transform ${
                                                            poster.is_visible ? 'translate-x-5' : ''
                                                        }`}
                                                    />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setEditingPoster(poster);
                                                        setModalOpen(true);
                                                    }}
                                                    className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt transition-colors"
                                                >
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4">
                                                        <path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z" />
                                                        <path d="m14 6 3 3" />
                                                    </svg>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(poster.id)}
                                                    className="w-8 h-8 rounded-full flex items-center justify-center text-red-600 hover:bg-red-50 transition-colors"
                                                >
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4">
                                                        <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="px-6 py-10 text-center text-[13px] text-text-secondary">
                                        Belum ada data prestasi.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 border-t border-surface-alt">
                    <p className="text-[12px] text-text-secondary">
                        Menampilkan {rows.length} dari {initialPosters.total} prestasi
                    </p>
                    <nav className="flex items-center gap-1.5">
                        {initialPosters.prev_page_url ? (
                            <Link href={initialPosters.prev_page_url} className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt">
                                &lsaquo;
                            </Link>
                        ) : (
                            <span className="w-8 h-8 rounded-full flex items-center justify-center text-primary-soft/40">&lsaquo;</span>
                        )}
                        {initialPosters.pages.map((p) => (
                            <Link
                                key={p.page}
                                href={p.url}
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold ${
                                    p.page === initialPosters.current_page
                                        ? 'bg-primary text-background'
                                        : 'text-primary hover:bg-surface-alt'
                                }`}
                            >
                                {p.page}
                            </Link>
                        ))}
                        {initialPosters.next_page_url ? (
                            <Link href={initialPosters.next_page_url} className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt">
                                &rsaquo;
                            </Link>
                        ) : (
                            <span className="w-8 h-8 rounded-full flex items-center justify-center text-primary-soft/40">&rsaquo;</span>
                        )}
                    </nav>
                </div>
            </section>

            <PosterModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                poster={editingPoster}
                bidangPilihan={bidangPilihan}
                tingkatPilihan={tingkatPilihan}
            />
        </AdminLayout>
    );
}
