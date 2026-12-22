import { useMemo, useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../../Layouts/AdminLayout';
import PosterModal from '../../../../Components/Admin/PosterModal';

export default function Tampilan({
    posters: initialPosters = [],
    totalPoster = 0,
    totalTampil = 0,
    bidangs = [],
    tingkats = [],
    hero = {},
    bands: initialBands = [],
    posterOptions = [],
    publik = { per_page: 24, lightbox: true, hashtag: true },
    bidangPilihan = [],
    tingkatPilihan = [],
}) {
    const [posters, setPosters] = useState(initialPosters);
    const [cariPoster, setCariPoster] = useState('');
    const [filterBidang, setFilterBidang] = useState('');
    const [filterTingkat, setFilterTingkat] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingPoster, setEditingPoster] = useState(null);

    const { data, setData, put, processing, errors } = useForm({
        eyebrow: hero.eyebrow || '',
        line1: hero.line1 || '',
        line2: hero.line2 || '',
        subtitle: hero.subtitle || '',
        kabar_mode: hero.kabar_mode || 'auto',
        kabar_manual: hero.kabar_value ?? 0,
        medali_osn: hero.medali_osn ?? 0,
        bidang_osn: hero.bidang_osn ?? 0,
        collage_mode: hero.collage_mode || 'auto',
        collage_image: hero.collage_image || '',
        bands: initialBands,
        per_page: publik.per_page || 24,
        lightbox: Boolean(publik.lightbox),
        hashtag: Boolean(publik.hashtag),
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/admin/publikasi/prestasi', { preserveScroll: true });
    };

    const addBand = () => {
        setData('bands', [
            ...data.bands,
            { judul: '', bidang: '', keterangan: '', poster_ids: [] },
        ]);
    };

    const removeBand = (idx) => {
        setData(
            'bands',
            data.bands.filter((_, i) => i !== idx)
        );
    };

    const updateBand = (idx, field, value) => {
        setData(
            'bands',
            data.bands.map((b, i) => (i === idx ? { ...b, [field]: value } : b))
        );
    };

    const filteredPosters = useMemo(() => {
        const q = cariPoster.trim().toLowerCase();
        return posters.filter((p) => {
            const matchQ =
                !q ||
                `${p.student_name} ${p.competition_name}`.toLowerCase().includes(q);
            const matchBidang = !filterBidang || p.field_category === filterBidang;
            const matchTingkat = !filterTingkat || p.level === filterTingkat;
            return matchQ && matchBidang && matchTingkat;
        });
    }, [posters, cariPoster, filterBidang, filterTingkat]);

    const handleTogglePoster = async (poster) => {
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
                setPosters((prev) =>
                    prev.map((p) => (p.id === poster.id ? { ...p, is_visible: result.is_visible } : p))
                );
            }
        } catch {
            // ignore transient network error
        }
    };

    const firstError = Object.values(errors)[0];

    const topbarActions = (
        <button
            type="button"
            onClick={() => {
                setEditingPoster(null);
                setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-accent hover:bg-accent-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
        >
            <span className="font-bold text-[13px] text-text-main whitespace-nowrap">+ Tambah Poster Prestasi</span>
        </button>
    );

    return (
        <AdminLayout
            title="Kelola Halaman Prestasi Siswa"
            breadcrumb="Admin Panel / Publikasi & Kesiswaan / Prestasi Siswa / Kelola Tampilan & Arsip"
            pageTitle="Kelola Halaman Prestasi Siswa"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form id="form-prestasi" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* KOLOM KIRI */}
                    <div className="lg:col-span-7 space-y-6">
                        {/* Card 1: Hero */}
                        <section className="rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                            <div className="flex items-start justify-between gap-3 px-6 py-5 border-b border-surface-alt">
                                <div>
                                    <p className="text-[11px] font-bold tracking-[0.6px] text-primary-soft">
                                        SECTION 1 — HERO BANNER &amp; 3 KARTU STATISTIK
                                    </p>
                                    <h2 className="mt-1 font-bold text-[16px] text-primary">Hero Banner Prestasi</h2>
                                </div>
                                <span className="rounded-full bg-surface-alt px-3 py-1 text-[11px] font-bold text-primary">
                                    Bagian Atas Halaman
                                </span>
                            </div>

                            <div className="px-6 py-6 space-y-5">
                                <div>
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2" htmlFor="eyebrow">
                                        Eyebrow Pill
                                    </label>
                                    <input
                                        id="eyebrow"
                                        type="text"
                                        maxLength={100}
                                        value={data.eyebrow}
                                        onChange={(e) => setData('eyebrow', e.target.value)}
                                        className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-[12px] font-bold text-primary-soft mb-2" htmlFor="line1">
                                            Judul Baris 1 (Warna Emas)
                                        </label>
                                        <input
                                            id="line1"
                                            type="text"
                                            maxLength={150}
                                            value={data.line1}
                                            onChange={(e) => setData('line1', e.target.value)}
                                            className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[12px] font-bold text-primary-soft mb-2" htmlFor="line2">
                                            Judul Baris 2 (Putih)
                                        </label>
                                        <input
                                            id="line2"
                                            type="text"
                                            maxLength={150}
                                            value={data.line2}
                                            onChange={(e) => setData('line2', e.target.value)}
                                            className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[12px] font-bold text-primary-soft mb-2" htmlFor="subtitle">
                                        Deskripsi Subjudul
                                    </label>
                                    <input
                                        id="subtitle"
                                        type="text"
                                        maxLength={500}
                                        value={data.subtitle}
                                        onChange={(e) => setData('subtitle', e.target.value)}
                                        className="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>

                                <div>
                                    <p className="mb-3 text-[12px] font-bold text-primary">3 Kartu Statistik</p>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        <div className="rounded-[16px] bg-background border border-surface-alt p-4">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-[11px] font-semibold text-text-secondary">Kabar Prestasi</span>
                                                <select
                                                    value={data.kabar_mode}
                                                    onChange={(e) => setData('kabar_mode', e.target.value)}
                                                    className="rounded-full bg-white border border-surface-alt px-2 py-1 text-[11px] font-bold text-primary focus:outline-none"
                                                >
                                                    <option value="auto">Auto-sync</option>
                                                    <option value="manual">Manual</option>
                                                </select>
                                            </div>
                                            <input
                                                type="number"
                                                min={0}
                                                value={data.kabar_manual}
                                                onChange={(e) => setData('kabar_manual', e.target.value)}
                                                className="mt-3 w-full h-10 px-3 rounded-[12px] bg-white border border-surface-alt text-[18px] font-bold text-primary focus:outline-none"
                                            />
                                            <p className="mt-1 text-[10px] text-primary-soft/70">{totalPoster} poster di arsip</p>
                                        </div>
                                        <div className="rounded-[16px] bg-background border border-surface-alt p-4">
                                            <span className="text-[11px] font-semibold text-text-secondary">Medali OSN</span>
                                            <input
                                                type="number"
                                                min={0}
                                                value={data.medali_osn}
                                                onChange={(e) => setData('medali_osn', e.target.value)}
                                                className="mt-3 w-full h-10 px-3 rounded-[12px] bg-white border border-surface-alt text-[18px] font-bold text-[#B56D05] focus:outline-none"
                                            />
                                            <p className="mt-1 text-[10px] text-primary-soft/70">Manual</p>
                                        </div>
                                        <div className="rounded-[16px] bg-background border border-surface-alt p-4">
                                            <span className="text-[11px] font-semibold text-text-secondary">Bidang OSN</span>
                                            <input
                                                type="number"
                                                min={0}
                                                value={data.bidang_osn}
                                                onChange={(e) => setData('bidang_osn', e.target.value)}
                                                className="mt-3 w-full h-10 px-3 rounded-[12px] bg-white border border-surface-alt text-[18px] font-bold text-primary focus:outline-none"
                                            />
                                            <p className="mt-1 text-[10px] text-primary-soft/70">Manual</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-3 rounded-[16px] bg-background px-4 py-3">
                                    <span className="text-[12px] font-semibold text-text-secondary">Kolase Latar Hero:</span>
                                    <select
                                        value={data.collage_mode}
                                        onChange={(e) => setData('collage_mode', e.target.value)}
                                        className="rounded-full bg-white border border-surface-alt px-3 py-1.5 text-[11px] font-bold text-primary focus:outline-none"
                                    >
                                        <option value="auto">Otomatis dari poster terbaru</option>
                                        <option value="manual">Ganti Manual</option>
                                    </select>
                                    <input
                                        type="text"
                                        maxLength={500}
                                        value={data.collage_image}
                                        onChange={(e) => setData('collage_image', e.target.value)}
                                        placeholder="Path gambar manual"
                                        className="flex-1 min-w-[180px] h-9 px-3 rounded-full bg-white border border-surface-alt text-[11px] text-primary focus:outline-none"
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Card 2: Sorotan */}
                        <section className="rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                            <div className="flex items-start justify-between gap-3 px-6 py-5 border-b border-surface-alt">
                                <div>
                                    <p className="text-[11px] font-bold tracking-[0.6px] text-primary-soft">
                                        SECTION 2 — SOROTAN UTAMA OSN / KSM
                                    </p>
                                    <h2 className="mt-1 font-bold text-[16px] text-primary">Kartu Showcase Prestasi</h2>
                                </div>
                                <button
                                    type="button"
                                    onClick={addBand}
                                    className="rounded-full bg-accent px-4 py-2 text-[11px] font-bold text-text-main hover:bg-accent-hover transition-colors"
                                >
                                    + Tambah Band
                                </button>
                            </div>

                            <div className="px-6 py-6 space-y-5">
                                {data.bands.length > 0 ? (
                                    data.bands.map((band, index) => (
                                        <div key={index} className="rounded-[16px] bg-background border border-surface-alt p-4 space-y-4">
                                            <div className="flex items-center justify-between gap-3">
                                                <span className="text-[11px] font-bold text-primary-soft">
                                                    BAND {String(index + 1).padStart(2, '0')}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeBand(index)}
                                                    className="text-[11px] font-bold text-red-600 hover:underline"
                                                >
                                                    Hapus Band
                                                </button>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-[11px] font-bold text-primary-soft mb-1.5">Judul</label>
                                                    <input
                                                        type="text"
                                                        maxLength={150}
                                                        value={band.judul || ''}
                                                        onChange={(e) => updateBand(index, 'judul', e.target.value)}
                                                        className="w-full h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-[11px] font-bold text-primary-soft mb-1.5">Bidang</label>
                                                    <input
                                                        type="text"
                                                        maxLength={100}
                                                        value={band.bidang || ''}
                                                        onChange={(e) => updateBand(index, 'bidang', e.target.value)}
                                                        className="w-full h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-[11px] font-bold text-primary-soft mb-1.5">
                                                    Poster (pilih satu atau dua)
                                                </label>
                                                <select
                                                    multiple
                                                    size={3}
                                                    value={(band.poster_ids || []).map(String)}
                                                    onChange={(e) => {
                                                        const selected = Array.from(e.target.selectedOptions, (o) => Number(o.value));
                                                        updateBand(index, 'poster_ids', selected);
                                                    }}
                                                    className="w-full rounded-[12px] bg-white border border-surface-alt px-3 py-2 text-[12px] text-primary focus:outline-none"
                                                >
                                                    {posterOptions.map((option) => (
                                                        <option key={option.id} value={option.id}>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-[11px] font-bold text-primary-soft mb-1.5">Keterangan</label>
                                                <textarea
                                                    rows={2}
                                                    maxLength={500}
                                                    value={band.keterangan || ''}
                                                    onChange={(e) => updateBand(index, 'keterangan', e.target.value)}
                                                    className="w-full rounded-[12px] bg-white border border-surface-alt px-3 py-2 text-[12px] text-primary focus:outline-none"
                                                />
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="rounded-[16px] bg-background px-4 py-4 text-[12px] text-text-secondary">
                                        Belum ada band sorotan. Klik <strong>+ Tambah Band</strong> untuk membuatnya.
                                    </p>
                                )}
                            </div>
                        </section>

                        {/* Card 3: Dinding */}
                        <section className="rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                            <div className="flex items-start justify-between gap-3 px-6 py-5 border-b border-surface-alt">
                                <div>
                                    <p className="text-[11px] font-bold tracking-[0.6px] text-primary-soft">
                                        SECTION 3 — DINDING PRESTASI (GALERI GRID)
                                    </p>
                                    <h2 className="mt-1 font-bold text-[16px] text-primary">Wajah Dibalik Setiap Prestasi</h2>
                                </div>
                                <span className="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-bold text-[#B56D05]">
                                    {totalTampil} Poster Aktif
                                </span>
                            </div>

                            <div className="px-6 py-5">
                                <div className="flex flex-wrap items-center gap-3">
                                    <input
                                        type="search"
                                        value={cariPoster}
                                        onChange={(e) => setCariPoster(e.target.value)}
                                        placeholder="Cari nama siswa / lomba..."
                                        className="h-10 w-full max-w-[280px] px-4 rounded-full bg-background border border-surface-alt text-[12px] text-primary focus:outline-none"
                                    />
                                    <select
                                        value={filterBidang}
                                        onChange={(e) => setFilterBidang(e.target.value)}
                                        className="h-10 px-4 rounded-full bg-white border border-surface-alt text-[12px] font-semibold text-primary focus:outline-none"
                                    >
                                        <option value="">Semua Bidang</option>
                                        {bidangs.map((item) => (
                                            <option key={item} value={item}>{item}</option>
                                        ))}
                                    </select>
                                    <select
                                        value={filterTingkat}
                                        onChange={(e) => setFilterTingkat(e.target.value)}
                                        className="h-10 px-4 rounded-full bg-white border border-surface-alt text-[12px] font-semibold text-primary focus:outline-none"
                                    >
                                        <option value="">Semua Tingkat</option>
                                        {tingkats.map((item) => (
                                            <option key={item} value={item}>{item}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {filteredPosters.length > 0 ? (
                                        filteredPosters.map((poster) => (
                                            <div
                                                key={poster.id}
                                                className="rounded-[16px] bg-background border border-surface-alt overflow-hidden"
                                            >
                                                <div className="h-28 bg-primary-deep flex items-center justify-center overflow-hidden">
                                                    {poster.photo_preview ? (
                                                        <img src={poster.photo_preview} alt="" className="w-full h-full object-cover" />
                                                    ) : (
                                                        <span className="text-[11px] font-bold text-accent">{poster.award_title}</span>
                                                    )}
                                                </div>
                                                <div className="p-3">
                                                    <p className="truncate text-[11px] font-bold text-primary">{poster.student_name}</p>
                                                    <div className="mt-2 flex items-center justify-between gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleTogglePoster(poster)}
                                                            className={`relative w-9 h-5 rounded-full transition-colors ${
                                                                poster.is_visible ? 'bg-primary' : 'bg-[#D8D2C4]'
                                                            }`}
                                                            aria-label="Ubah tampilan poster"
                                                        >
                                                            <span
                                                                className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-accent transition-transform ${
                                                                    poster.is_visible ? 'translate-x-4' : ''
                                                                }`}
                                                            />
                                                        </button>
                                                        <span className="text-[10px] font-semibold text-text-secondary">Tampil</span>
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setEditingPoster(poster);
                                                                setModalOpen(true);
                                                            }}
                                                            className="text-[10px] font-bold text-primary hover:underline"
                                                        >
                                                            Edit
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="col-span-full rounded-[16px] bg-background px-4 py-6 text-center text-[12px] text-text-secondary">
                                            Belum ada poster prestasi.
                                        </p>
                                    )}
                                </div>

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-surface-alt pt-4">
                                    <p className="text-[11px] text-text-secondary">
                                        Menampilkan {posters.length} poster per halaman ({data.per_page} di situs publik)
                                    </p>
                                    <Link
                                        href="/admin/publikasi/prestasi/arsip"
                                        className="text-[11px] font-bold text-primary hover:underline"
                                    >
                                        Kelola Semua {totalPoster} Poster &rarr;
                                    </Link>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* KOLOM KANAN */}
                    <aside className="lg:col-span-5 space-y-6">
                        <section className="rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                            <div className="flex items-center justify-between gap-3 px-6 py-5 border-b border-surface-alt">
                                <h2 className="font-bold text-[16px] text-primary">Live Preview — /prestasi</h2>
                                <span className="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold text-primary">
                                    Tersinkron
                                </span>
                            </div>
                            <div className="p-4 bg-primary-sidebar">
                                <div className="mb-3 flex items-center gap-2 rounded-t-[10px] bg-[#2B3F1B] px-3 py-2">
                                    <span className="w-2 h-2 rounded-full bg-accent" />
                                    <span className="text-[10px] text-background/70">mtsru.sch.id/prestasi</span>
                                    <span className="ml-auto text-[9px] text-background/50">1440px</span>
                                </div>
                                <div className="rounded-[12px] bg-primary-deep p-4">
                                    <p className="text-[9px] font-bold text-accent">{data.eyebrow}</p>
                                    <p className="mt-1 text-[15px] font-bold leading-5 text-background">
                                        <span className="text-accent">{data.line1}</span>
                                        <br />
                                        <span>{data.line2}</span>
                                    </p>
                                    <p className="mt-1 text-[9px] text-background/60">{data.subtitle}</p>
                                    <div className="mt-3 flex gap-2">
                                        <div className="flex-1 rounded-[8px] bg-background/10 p-2 text-center">
                                            <span className="block text-[14px] font-bold text-accent">{data.kabar_manual}</span>
                                            <span className="text-[8px] text-background/60">Kabar</span>
                                        </div>
                                        <div className="flex-1 rounded-[8px] bg-background/10 p-2 text-center">
                                            <span className="block text-[14px] font-bold text-background">{data.medali_osn}</span>
                                            <span className="text-[8px] text-background/60">Medali</span>
                                        </div>
                                        <div className="flex-1 rounded-[8px] bg-background/10 p-2 text-center">
                                            <span className="block text-[14px] font-bold text-background">{data.bidang_osn}</span>
                                            <span className="text-[8px] text-background/60">Bidang</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 grid grid-cols-4 gap-2">
                                        {posters.slice(0, 4).map((poster) => (
                                            <div key={poster.id} className="aspect-[3/4] rounded-[6px] bg-surface-alt/20" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="rounded-[24px] bg-white border border-surface-alt p-6">
                            <h2 className="font-bold text-[16px] text-primary">Opsi Tampilan Publik</h2>
                            <div className="mt-5 space-y-5">
                                <div className="flex items-center justify-between gap-3">
                                    <label className="text-[12px] font-semibold text-text-secondary" htmlFor="per_page">
                                        Jumlah Poster per Halaman
                                    </label>
                                    <select
                                        id="per_page"
                                        value={data.per_page}
                                        onChange={(e) => setData('per_page', Number(e.target.value))}
                                        className="h-9 rounded-full bg-background border border-surface-alt px-3 text-[12px] font-bold text-primary focus:outline-none"
                                    >
                                        {[12, 24, 36].map((jumlah) => (
                                            <option key={jumlah} value={jumlah}>{jumlah} Poster</option>
                                        ))}
                                    </select>
                                </div>
                                <label className="flex items-center justify-between gap-3 text-[12px] font-semibold text-text-secondary">
                                    Aktifkan Fitur Perbesar Poster (Lightbox)
                                    <input
                                        type="checkbox"
                                        checked={data.lightbox}
                                        onChange={(e) => setData('lightbox', e.target.checked)}
                                        className="w-4 h-4 accent-primary"
                                    />
                                </label>
                                <label className="flex items-center justify-between gap-3 text-[12px] font-semibold text-text-secondary">
                                    Tampilkan Hashtag #MTsRUBerprestasi
                                    <input
                                        type="checkbox"
                                        checked={data.hashtag}
                                        onChange={(e) => setData('hashtag', e.target.checked)}
                                        className="w-4 h-4 accent-primary"
                                    />
                                </label>
                            </div>
                        </section>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-background text-[13px] tracking-[1.04px] transition-colors"
                        >
                            <img src="/images/admin/hero/save.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
                            <span>{processing ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
                        </button>
                    </aside>
                </div>
            </form>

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
