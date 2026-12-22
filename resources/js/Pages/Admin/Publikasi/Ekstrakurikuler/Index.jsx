import { useEffect, useMemo, useState } from 'react';
import { router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../../Layouts/AdminLayout';

function CategoryIcon({ name }) {
    switch (name) {
        case 'dumbbell':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M3 9v6M6.5 6.5v11M17.5 6.5v11M21 9v6M6.5 12h11" />
                </svg>
            );
        case 'music':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M9 17V5l11-2v12" />
                    <circle cx="6" cy="17" r="3" />
                    <circle cx="17" cy="15" r="3" />
                </svg>
            );
        case 'camera':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <rect x="3" y="6" width="18" height="14" rx="2" />
                    <circle cx="12" cy="13" r="3.5" />
                </svg>
            );
        case 'heart':
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M20.5 5.5a5.2 5.2 0 0 0-7.4 0L12 6.6l-1.1-1.1a5.2 5.2 0 0 0-7.4 7.4L12 21l8.5-8.1a5.2 5.2 0 0 0 0-7.4Z" />
                </svg>
            );
        case 'book':
        default:
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M12 6.5C10.5 5 8.5 4.5 5 4.5v13c3.5 0 5.5.5 7 2 1.5-1.5 3.5-2 7-2v-13c-3.5 0-5.5.5-7 2Z" />
                    <path d="M12 6.5v13" />
                </svg>
            );
    }
}

export default function Index({
    kategoris: initialKategoris = [],
    kategoriEdit = null,
    totalKategori = 0,
    totalEkskul = 0,
    totalPeserta = 0,
    icons = {},
    search: initialSearch = '',
    heroBannerUrl = '/images/admin/hero/lobby-default.png',
    heroBannerFilename = 'lobby-default.png',
    heroImages = [],
    heroInterval = 3,
}) {
    const initialHeroImages =
        Array.isArray(heroImages) && heroImages.length > 0
            ? heroImages
            : [{ path: '', url: heroBannerUrl, filename: heroBannerFilename }];

    const [kategoris, setKategoris] = useState(initialKategoris);
    const [searchQuery, setSearchQuery] = useState(initialSearch);
    const [draggedId, setDraggedId] = useState(null);
    const [addModalOpen, setAddModalOpen] = useState(false);
    const [previewHeroBg, setPreviewHeroBg] = useState(initialHeroImages[0]?.url || heroBannerUrl);
    const [heroFileName, setHeroFileName] = useState(initialHeroImages[0]?.filename || heroBannerFilename);
    const [newHeroPreviews, setNewHeroPreviews] = useState([]);
    const [heroDirty, setHeroDirty] = useState(false);

    const heroForm = useForm({
        banner_image_file: null,
        banner_image_files: [],
        existing_hero_images: initialHeroImages.map((img) => img.path).filter(Boolean),
        hero_interval: heroInterval,
    });

    const handleHeroFileChange = (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;
        const nextFiles = [...(heroForm.data.banner_image_files || []), ...files];
        const nextPreviews = [
            ...newHeroPreviews,
            ...files.map((f) => ({ url: URL.createObjectURL(f), filename: f.name })),
        ];
        heroForm.setData('banner_image_files', nextFiles);
        setNewHeroPreviews(nextPreviews);
        setPreviewHeroBg(nextPreviews[nextPreviews.length - 1].url);
        setHeroFileName(nextPreviews[nextPreviews.length - 1].filename);
        setHeroDirty(true);
        e.target.value = '';
    };

    const removeExistingHeroImage = (path) => {
        const nextPaths = (heroForm.data.existing_hero_images || []).filter((p) => p !== path);
        heroForm.setData('existing_hero_images', nextPaths);
        setHeroDirty(true);
    };

    const removeNewHeroImage = (idx) => {
        const nextFiles = (heroForm.data.banner_image_files || []).filter((_, i) => i !== idx);
        const nextPreviews = newHeroPreviews.filter((_, i) => i !== idx);
        heroForm.setData('banner_image_files', nextFiles);
        setNewHeroPreviews(nextPreviews);
        if (nextPreviews.length === 0 && (heroForm.data.existing_hero_images || []).length === initialHeroImages.length) {
            setHeroDirty(false);
        }
    };

    const handleHeroSubmit = (e) => {
        e.preventDefault();
        heroForm.post('/admin/publikasi/ekstrakurikuler/hero-banner', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setNewHeroPreviews([]);
                setHeroDirty(false);
                heroForm.setData('banner_image_files', []);
                heroForm.setData('banner_image_file', null);
            },
        });
    };

    useEffect(() => {
        setKategoris(initialKategoris);
    }, [initialKategoris]);

    const editForm = useForm({
        name: kategoriEdit?.name || '',
        icon_name: kategoriEdit?.icon_name || 'book',
        description: kategoriEdit?.description || '',
        sort_order: kategoriEdit?.sort_order ?? 1,
        is_active: Boolean(kategoriEdit?.is_active ?? true),
    });

    useEffect(() => {
        if (!kategoriEdit) return;
        editForm.setData({
            name: kategoriEdit.name || '',
            icon_name: kategoriEdit.icon_name || 'book',
            description: kategoriEdit.description || '',
            sort_order: kategoriEdit.sort_order ?? 1,
            is_active: Boolean(kategoriEdit.is_active),
        });
    }, [kategoriEdit]);

    const addForm = useForm({
        name: '',
        icon_name: 'book',
        description: '',
        is_active: true,
    });

    const filteredKategoris = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return kategoris;
        return kategoris.filter((k) =>
            `${k.name} ${k.description}`.toLowerCase().includes(q)
        );
    }, [kategoris, searchQuery]);

    const filterPreview = useMemo(
        () => kategoris.filter((k) => k.is_active),
        [kategoris]
    );

    const handleToggleStatus = async (kategori) => {
        const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
        try {
            const res = await fetch(`/admin/publikasi/ekstrakurikuler/kategori/${kategori.id}/status`, {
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
                setKategoris((prev) =>
                    prev.map((k) => (k.id === kategori.id ? { ...k, is_active: result.is_active } : k))
                );
            }
        } catch {
            // ignore
        }
    };

    const handleDropRow = async (targetId) => {
        if (!draggedId || draggedId === targetId) return;
        const fromIdx = kategoris.findIndex((k) => k.id === draggedId);
        const toIdx = kategoris.findIndex((k) => k.id === targetId);
        if (fromIdx === -1 || toIdx === -1) return;

        const next = [...kategoris];
        const [moved] = next.splice(fromIdx, 1);
        next.splice(toIdx, 0, moved);
        setKategoris(next);
        setDraggedId(null);

        const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
        try {
            await fetch('/admin/publikasi/ekstrakurikuler/kategori/urutan', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrf,
                    Accept: 'application/json',
                },
                body: JSON.stringify({ urutan: next.map((k) => k.id) }),
            });
        } catch {
            // ignore
        }
    };

    const handleDelete = (id) => {
        if (!window.confirm('Hapus kategori ini?')) return;
        router.delete(`/admin/publikasi/ekstrakurikuler/kategori/${id}`, { preserveScroll: true });
    };

    const topbarActions = (
        <button
            type="button"
            onClick={() => {
                addForm.reset();
                setAddModalOpen(true);
            }}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-accent hover:bg-accent-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
        >
            <span className="font-bold text-[13px] text-text-main whitespace-nowrap">+ Tambah Kategori</span>
        </button>
    );

    const iconEntries = Object.entries(icons);

    return (
        <AdminLayout
            title="Manajemen Kategori Ekstrakurikuler"
            breadcrumb="Admin Panel / Publikasi & Kesiswaan / Ekstrakurikuler / Kategori Ekstrakurikuler"
            pageTitle="Manajemen Kategori Ekstrakurikuler"
            topbarActions={topbarActions}
        >
            {/* Ringkasan */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                <div className="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-6 py-5">
                    <div>
                        <p className="text-[13px] font-semibold text-primary-soft">Total Kategori</p>
                        <p className="mt-1 font-bold text-[26px] leading-8 text-primary">{totalKategori}</p>
                    </div>
                    <span className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5">
                            <rect x="3" y="3" width="7" height="7" rx="1.5" />
                            <rect x="14" y="3" width="7" height="7" rx="1.5" />
                            <rect x="3" y="14" width="7" height="7" rx="1.5" />
                            <rect x="14" y="14" width="7" height="7" rx="1.5" />
                        </svg>
                    </span>
                </div>
                <div className="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-6 py-5">
                    <div>
                        <p className="text-[13px] font-semibold text-primary-soft">Total Unit Ekskul</p>
                        <p className="mt-1 font-bold text-[26px] leading-8 text-primary">{totalEkskul}</p>
                    </div>
                    <span className="w-11 h-11 rounded-full bg-accent/15 text-[#B56D05] flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5">
                            <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                            <path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4" />
                        </svg>
                    </span>
                </div>
                <div className="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-6 py-5">
                    <div>
                        <p className="text-[13px] font-semibold text-primary-soft">Total Peserta Aktif</p>
                        <p className="mt-1 font-bold text-[26px] leading-8 text-primary">
                            {Number(totalPeserta).toLocaleString('id-ID')}+
                        </p>
                    </div>
                    <span className="w-11 h-11 rounded-full bg-surface-alt text-primary flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-5 h-5">
                            <circle cx="9" cy="8" r="3" />
                            <path d="M3 20v-2a6 6 0 0 1 12 0v2" />
                            <path d="M16 5.5a3 3 0 0 1 0 5.5M18 14a6 6 0 0 1 3 5v1" />
                        </svg>
                    </span>
                </div>
            </section>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
                {/* Daftar kategori */}
                <section className="xl:col-span-2 rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                    <div className="flex flex-wrap items-center justify-between gap-4 px-6 pt-6 pb-5">
                        <div>
                            <h2 className="font-bold text-[16px] text-primary">
                                Daftar Kategori Ekstrakurikuler ({totalKategori} Kategori)
                            </h2>
                            <p className="mt-1 text-[12px] text-text-secondary">
                                Seret baris untuk mengubah urutan tombol filter pada halaman Aktivitas.
                            </p>
                        </div>
                        <label className="flex items-center gap-2 h-10 w-[240px] px-4 rounded-full bg-background border border-surface-alt focus-within:border-primary transition-colors">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-primary-soft shrink-0">
                                <circle cx="11" cy="11" r="7" />
                                <path d="m20 20-3.5-3.5" />
                            </svg>
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari kategori..."
                                className="w-full bg-transparent text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                            />
                        </label>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left min-w-[680px]">
                            <thead>
                                <tr className="bg-surface-alt/50 text-[11px] font-bold tracking-[0.6px] text-text-secondary">
                                    <th className="px-6 py-3.5">URUTAN &amp; IKON</th>
                                    <th className="px-4 py-3.5">NAMA &amp; DESKRIPSI KATEGORI</th>
                                    <th className="px-4 py-3.5">JUMLAH EKSKUL</th>
                                    <th className="px-4 py-3.5">STATUS</th>
                                    <th className="px-6 py-3.5">AKSI</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-alt">
                                {filteredKategoris.length > 0 ? (
                                    filteredKategoris.map((kategori) => (
                                        <tr
                                            key={kategori.id}
                                            draggable
                                            onDragStart={() => setDraggedId(kategori.id)}
                                            onDragEnd={() => setDraggedId(null)}
                                            onDragOver={(e) => e.preventDefault()}
                                            onDrop={() => handleDropRow(kategori.id)}
                                            className={`group hover:bg-background/70 transition-colors cursor-grab ${
                                                draggedId === kategori.id ? 'opacity-40' : ''
                                            }`}
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-primary-soft/60" title="Seret untuk mengurutkan">
                                                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                                            <circle cx="9" cy="6" r="1.5" />
                                                            <circle cx="15" cy="6" r="1.5" />
                                                            <circle cx="9" cy="12" r="1.5" />
                                                            <circle cx="15" cy="12" r="1.5" />
                                                            <circle cx="9" cy="18" r="1.5" />
                                                            <circle cx="15" cy="18" r="1.5" />
                                                        </svg>
                                                    </span>
                                                    <span className="w-10 h-10 rounded-full bg-primary text-accent flex items-center justify-center shrink-0">
                                                        <CategoryIcon name={kategori.icon_name} />
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4">
                                                <p className="font-bold text-[14px] text-primary">{kategori.name}</p>
                                                <p className="mt-1 text-[12px] leading-[18px] text-text-secondary max-w-[340px]">
                                                    {kategori.description}
                                                </p>
                                            </td>
                                            <td className="px-4 py-4">
                                                <span className="inline-flex items-center rounded-full bg-surface-alt px-3 py-1.5 text-[12px] font-semibold text-primary">
                                                    {kategori.ekskul_count} ekskul
                                                </span>
                                            </td>
                                            <td className="px-4 py-4">
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggleStatus(kategori)}
                                                    className={`relative w-11 h-6 rounded-full transition-colors ${
                                                        kategori.is_active ? 'bg-primary' : 'bg-[#D8D2C4]'
                                                    }`}
                                                    aria-label="Ubah status kategori"
                                                >
                                                    <span
                                                        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-accent transition-transform ${
                                                            kategori.is_active ? 'translate-x-5' : ''
                                                        }`}
                                                    />
                                                </button>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            router.get(
                                                                `/admin/publikasi/ekstrakurikuler?edit=${kategori.id}`,
                                                                {},
                                                                { preserveScroll: true }
                                                            )
                                                        }
                                                        className="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt transition-colors"
                                                        title="Edit kategori"
                                                    >
                                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4">
                                                            <path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z" />
                                                            <path d="m14 6 3 3" />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(kategori.id)}
                                                        className="w-8 h-8 rounded-full flex items-center justify-center text-red-600 hover:bg-red-50 transition-colors"
                                                        title="Hapus kategori"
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
                                        <td colSpan={5} className="px-6 py-10 text-center text-[13px] text-text-secondary">
                                            Belum ada kategori.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Kolom kanan */}
                <aside className="space-y-6">
                    <section className="rounded-[24px] bg-white border border-surface-alt p-6">
                        <div className="flex items-start justify-between gap-3">
                            <h2 className="font-bold text-[16px] text-primary">Edit Kategori Terpilih</h2>
                            {kategoriEdit && (
                                <span className="rounded-full bg-surface-alt px-3 py-1 text-[11px] font-bold text-primary">
                                    {kategoriEdit.name}
                                </span>
                            )}
                        </div>

                        {kategoriEdit ? (
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    editForm.put(`/admin/publikasi/ekstrakurikuler/kategori/${kategoriEdit.id}`, {
                                        preserveScroll: true,
                                    });
                                }}
                                className="mt-5 space-y-4"
                            >
                                <div>
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Nama Kategori</label>
                                    <input
                                        type="text"
                                        maxLength={100}
                                        required
                                        value={editForm.data.name}
                                        onChange={(e) => editForm.setData('name', e.target.value)}
                                        className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <span className="block text-[12px] font-bold text-primary-soft mb-2">Pilih Ikon Kategori</span>
                                    <div className="flex flex-wrap gap-2">
                                        {iconEntries.map(([key, label]) => (
                                            <label key={key} className="relative cursor-pointer" title={label}>
                                                <input
                                                    type="radio"
                                                    name="edit_icon_name"
                                                    value={key}
                                                    checked={editForm.data.icon_name === key}
                                                    onChange={() => editForm.setData('icon_name', key)}
                                                    className="peer sr-only"
                                                />
                                                <span className="w-10 h-10 rounded-full border border-surface-alt bg-background/60 text-primary-soft flex items-center justify-center peer-checked:bg-primary peer-checked:text-accent peer-checked:border-primary transition-colors">
                                                    <CategoryIcon name={key} />
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2">Deskripsi Singkat</label>
                                    <textarea
                                        rows={3}
                                        maxLength={255}
                                        value={editForm.data.description}
                                        onChange={(e) => editForm.setData('description', e.target.value)}
                                        className="w-full rounded-[16px] bg-background/60 border border-surface-alt px-4 py-3 text-[13px] leading-5 text-primary focus:border-primary focus:outline-none"
                                    />
                                </div>

                                <label className="flex items-center gap-3 text-[12px] font-semibold text-text-secondary">
                                    <input
                                        type="checkbox"
                                        checked={editForm.data.is_active}
                                        onChange={(e) => editForm.setData('is_active', e.target.checked)}
                                        className="w-4 h-4 accent-primary"
                                    />
                                    Kategori aktif ditampilkan pada filter publik
                                </label>

                                <button
                                    type="submit"
                                    disabled={editForm.processing}
                                    className="w-full h-11 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 transition-colors text-[13px] font-bold text-background"
                                >
                                    {editForm.processing ? 'Menyimpan...' : 'Simpan Kategori'}
                                </button>
                            </form>
                        ) : (
                            <p className="mt-5 rounded-[16px] bg-background px-4 py-4 text-[12px] leading-5 text-text-secondary">
                                Belum ada kategori. Tambahkan kategori baru melalui tombol <strong>Tambah Kategori</strong> untuk mulai mengeditnya di panel ini.
                            </p>
                        )}
                    </section>

                    <section className="rounded-[24px] bg-white border border-surface-alt p-6">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <h2 className="font-bold text-[16px] text-primary">Pratinjau Filter Aktivitas</h2>
                                <p className="mt-1 text-[12px] text-text-secondary">Section 01 · Aktivitas</p>
                            </div>
                            <span className="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-bold text-[#B56D05]">
                                Live Preview
                            </span>
                        </div>

                        <div className="mt-5 rounded-[16px] bg-background border border-surface-alt p-4">
                            <p className="text-[11px] font-bold text-primary-soft">01 — Pilih Ekskul</p>
                            <h3 className="mt-1 font-bold text-[14px] text-primary">Kategori Ekstrakurikuler</h3>
                            <div className="mt-4 flex flex-wrap gap-2">
                                <span className="rounded-full bg-primary px-3 py-2 text-[11px] font-bold text-background">
                                    Semua Kategori {totalEkskul}
                                </span>
                                {filterPreview.map((item) => (
                                    <span
                                        key={item.id}
                                        className="rounded-full bg-white border border-surface-alt px-3 py-2 text-[11px] font-semibold text-primary"
                                    >
                                        {item.name} {item.ekskul_count}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Card: Foto Latar Hero Ekstrakurikuler (sama seperti Beranda) */}
                    <section className="rounded-[24px] bg-white border border-surface-alt p-6 flex flex-col gap-3.5">
                        <div>
                            <h2 className="font-bold text-[16px] text-primary">
                                Foto Latar Hero Ekstrakurikuler
                            </h2>
                            <p className="mt-1 text-[12px] text-text-secondary">
                                Rasio 16:9, maksimal 3 MB (JPG, PNG, WEBP).
                            </p>
                        </div>

                        <form onSubmit={handleHeroSubmit} className="flex flex-col gap-3">
                            <div className="relative h-[180px] rounded-2xl overflow-hidden border border-surface-alt bg-primary-deep">
                                <img src={previewHeroBg} alt="Foto Latar Hero Ekstrakurikuler" className="w-full h-full object-cover" />
                                <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-primary-deep/90 to-transparent flex items-end justify-between px-3.5 pb-3">
                                    <span className="font-semibold text-background text-xs leading-4 truncate pr-2">
                                        {heroFileName}
                                    </span>
                                    <label
                                        htmlFor="ekskul_hero_banner_file"
                                        className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent hover:bg-accent-hover font-semibold text-primary-deep text-xs leading-4 shrink-0 transition-colors"
                                    >
                                        <span>+ Tambah Foto</span>
                                    </label>
                                </div>
                                <input
                                    id="ekskul_hero_banner_file"
                                    type="file"
                                    multiple
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleHeroFileChange}
                                    className="hidden"
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                                {initialHeroImages
                                    .filter((img) => heroForm.data.existing_hero_images.includes(img.path))
                                    .map((img, idx) => (
                                        <div
                                            key={img.path || idx}
                                            className="relative h-14 rounded-xl overflow-hidden border border-surface-alt cursor-pointer"
                                            onClick={() => {
                                                setPreviewHeroBg(img.url);
                                                setHeroFileName(img.filename);
                                            }}
                                        >
                                            <img src={img.url} alt="" className="w-full h-full object-cover" />
                                            {heroForm.data.existing_hero_images.length + newHeroPreviews.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={(ev) => {
                                                        ev.stopPropagation();
                                                        removeExistingHeroImage(img.path);
                                                    }}
                                                    className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center opacity-90 hover:opacity-100 cursor-pointer"
                                                    title="Hapus foto"
                                                >
                                                    &times;
                                                </button>
                                            )}
                                        </div>
                                    ))}

                                {newHeroPreviews.map((img, idx) => (
                                    <div
                                        key={`new-ekskul-${idx}`}
                                        className="relative h-14 rounded-xl overflow-hidden border-2 border-accent cursor-pointer"
                                        onClick={() => {
                                            setPreviewHeroBg(img.url);
                                            setHeroFileName(img.filename);
                                        }}
                                    >
                                        <img src={img.url} alt="" className="w-full h-full object-cover" />
                                        <span className="absolute bottom-0.5 left-0.5 px-1 rounded bg-accent text-primary-deep text-[8px] font-bold">
                                            Baru
                                        </span>
                                        <button
                                            type="button"
                                            onClick={(ev) => {
                                                ev.stopPropagation();
                                                removeNewHeroImage(idx);
                                            }}
                                            className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center opacity-90 hover:opacity-100 cursor-pointer"
                                            title="Hapus foto baru"
                                        >
                                            &times;
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <div className="flex items-center justify-between gap-3 pt-1">
                                <label
                                    htmlFor="ekskul_hero_interval"
                                    className="text-[11px] font-semibold text-text-secondary"
                                >
                                    Durasi ganti slide (detik)
                                </label>
                                <div className="flex items-center gap-1.5">
                                    <input
                                        id="ekskul_hero_interval"
                                        type="number"
                                        min="1"
                                        max="60"
                                        value={heroForm.data.hero_interval}
                                        onChange={(e) => {
                                            heroForm.setData('hero_interval', e.target.value);
                                            setHeroDirty(true);
                                        }}
                                        className="w-16 h-8 px-2 rounded-lg border border-surface-alt bg-background text-xs font-bold text-primary text-center focus:outline-none focus:border-primary"
                                    />
                                    <span className="text-[11px] text-text-secondary">detik</span>
                                </div>
                            </div>

                            {heroForm.errors.banner_image_file && (
                                <p className="text-xs font-semibold text-red-600">
                                    {heroForm.errors.banner_image_file}
                                </p>
                            )}

                            {heroDirty && (
                                <button
                                    type="submit"
                                    disabled={heroForm.processing}
                                    className="w-full h-10 rounded-full bg-primary hover:bg-primary-hover text-background font-bold text-xs transition-colors cursor-pointer disabled:opacity-60"
                                >
                                    {heroForm.processing ? 'Menyimpan Foto...' : 'Simpan Foto Hero'}
                                </button>
                            )}
                        </form>
                    </section>
                </aside>
            </div>

            {/* Modal Tambah Kategori */}
            {addModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
                    <div className="absolute inset-0 bg-text-main/50" onClick={() => setAddModalOpen(false)} />

                    <div className="relative w-full max-w-lg rounded-[24px] bg-white border border-surface-alt shadow-xl overflow-hidden">
                        <div className="flex items-center justify-between px-6 py-5 border-b border-surface-alt">
                            <div>
                                <h2 className="font-bold text-[16px] text-primary">Tambah Kategori</h2>
                                <p className="mt-1 text-[12px] text-text-secondary">
                                    Kategori baru akan muncul sebagai tombol filter pada halaman Aktivitas.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setAddModalOpen(false)}
                                className="w-9 h-9 rounded-full flex items-center justify-center text-primary-soft hover:bg-surface-alt transition-colors"
                                aria-label="Tutup"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                                    <path d="m6 6 12 12M18 6 6 18" />
                                </svg>
                            </button>
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                addForm.post('/admin/publikasi/ekstrakurikuler/kategori', {
                                    preserveScroll: true,
                                    onSuccess: () => setAddModalOpen(false),
                                });
                            }}
                            className="px-6 py-6 space-y-5"
                        >
                            <div>
                                <label className="block text-[12px] font-bold text-primary-soft mb-2">Nama Kategori</label>
                                <input
                                    type="text"
                                    maxLength={100}
                                    required
                                    value={addForm.data.name}
                                    onChange={(e) => addForm.setData('name', e.target.value)}
                                    placeholder="Contoh: Olahraga"
                                    className="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                />
                            </div>

                            <div>
                                <span className="block text-[12px] font-bold text-primary-soft mb-2">Pilih Ikon Kategori</span>
                                <div className="flex flex-wrap gap-2">
                                    {iconEntries.map(([key, label]) => (
                                        <label key={key} className="relative cursor-pointer" title={label}>
                                            <input
                                                type="radio"
                                                name="add_icon_name"
                                                value={key}
                                                checked={addForm.data.icon_name === key}
                                                onChange={() => addForm.setData('icon_name', key)}
                                                className="peer sr-only"
                                            />
                                            <span className="w-10 h-10 rounded-full border border-surface-alt bg-background/60 text-primary-soft flex items-center justify-center peer-checked:bg-primary peer-checked:text-accent peer-checked:border-primary transition-colors">
                                                <CategoryIcon name={key} />
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-[12px] font-bold text-primary-soft mb-2">Deskripsi Singkat</label>
                                <textarea
                                    rows={3}
                                    maxLength={255}
                                    value={addForm.data.description}
                                    onChange={(e) => addForm.setData('description', e.target.value)}
                                    placeholder="Tulis deskripsi singkat kategori..."
                                    className="w-full rounded-[16px] bg-background/60 border border-surface-alt px-4 py-3 text-[13px] leading-5 text-primary focus:border-primary focus:outline-none"
                                />
                            </div>

                            <label className="flex items-center gap-3 text-[12px] font-semibold text-text-secondary">
                                <input
                                    type="checkbox"
                                    checked={addForm.data.is_active}
                                    onChange={(e) => addForm.setData('is_active', e.target.checked)}
                                    className="w-4 h-4 accent-primary"
                                />
                                Aktifkan kategori pada filter publik
                            </label>

                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setAddModalOpen(false)}
                                    className="h-10 px-5 rounded-full border border-surface-alt text-[13px] font-bold text-text-secondary hover:bg-background transition-colors"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={addForm.processing}
                                    className="h-10 px-6 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 transition-colors text-[13px] font-bold text-background"
                                >
                                    {addForm.processing ? 'Menyimpan...' : 'Simpan Kategori'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
