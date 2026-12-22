import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../../../Layouts/AdminLayout';

export default function Index({
    category = 'all',
    search = '',
    categories = [],
    categoryCounts = {},
    totalAlbum = 0,
    totalFoto = 0,
    totalSorotan = 0,
    totalTerhubungBerita = 0,
    albums = [],
}) {
    const [searchQuery, setSearchQuery] = useState(search);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(
            '/admin/publikasi/galeri',
            { kategori: category, q: searchQuery },
            { preserveState: true, replace: true }
        );
    };

    const handleFilterCategory = (cat) => {
        router.get(
            '/admin/publikasi/galeri',
            { kategori: cat, q: searchQuery },
            { preserveState: true, replace: true }
        );
    };

    const handleTogglePublish = (albumId) => {
        router.post(`/admin/publikasi/galeri/${albumId}/status`, {}, { preserveScroll: true });
    };

    const handleDelete = (albumId) => {
        if (!window.confirm('Hapus album beserta seluruh fotonya?')) return;
        router.delete(`/admin/publikasi/galeri/${albumId}`, { preserveScroll: true });
    };

    const topbarActions = (
        <Link
            href="/admin/publikasi/galeri/unggah?mode=new"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-background text-[13px] tracking-[1.04px] transition-colors"
        >
            <img src="/images/admin/dashboard/plus.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
            <span>Buat Album Baru</span>
        </Link>
    );

    return (
        <AdminLayout
            title="Manajemen Galeri Kegiatan"
            breadcrumb="Admin Panel / Publikasi & Kesiswaan / Berita & Galeri / Galeri Kegiatan"
            pageTitle="Manajemen Galeri Kegiatan"
            topbarActions={topbarActions}
        >
            <div className="flex flex-col gap-6">
                {/* ROW 1: 4 Kartu Ringkasan */}
                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="font-normal text-primary-soft text-[13px]">Total Album Kegiatan</span>
                            <p className="font-bold text-primary text-[32px] leading-[38px]">{totalAlbum}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                            <img src="/images/admin/dashboard/kpi-berita.svg" alt="" width={20} height={20} className="w-5 h-5" />
                        </div>
                    </article>

                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="font-normal text-primary-soft text-[13px]">Total Foto Terunggah</span>
                            <p className="font-bold text-primary text-[32px] leading-[38px]">{totalFoto}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-surface-alt/70 flex items-center justify-center shrink-0">
                            <img src="/images/admin/sosmed/camera.svg" alt="" width={18} height={18} className="w-[18px] h-[18px]" />
                        </div>
                    </article>

                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="font-normal text-primary-soft text-[13px]">Album Sorotan Utama</span>
                            <p className="font-bold text-accent-dark text-[32px] leading-[38px]">{totalSorotan}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0 text-accent-dark font-bold">
                            &#9733;
                        </div>
                    </article>

                    <article className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <span className="font-normal text-primary-soft text-[13px]">Terhubung ke Berita</span>
                            <p className="font-bold text-primary text-[32px] leading-[38px]">{totalTerhubungBerita}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-surface-alt/70 flex items-center justify-center shrink-0">
                            <img src="/images/admin/sosmed/link.svg" alt="" width={18} height={18} className="w-[18px] h-[18px]" />
                        </div>
                    </article>
                </section>

                {/* Filter & Pencarian */}
                <section className="bg-white border border-surface-alt rounded-2xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() => handleFilterCategory('all')}
                            className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                                category === 'all'
                                    ? 'bg-primary text-background'
                                    : 'bg-background border border-surface-alt text-primary-soft hover:bg-surface-alt/60'
                            }`}
                        >
                            Semua Album ({totalAlbum})
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => handleFilterCategory(cat)}
                                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                                    category === cat
                                        ? 'bg-primary text-background'
                                        : 'bg-background border border-surface-alt text-primary-soft hover:bg-surface-alt/60'
                                }`}
                            >
                                {cat} ({categoryCounts[cat] || 0})
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <form
                            onSubmit={handleSearch}
                            className="flex items-center gap-2 h-10 w-full sm:w-[260px] px-4 rounded-full bg-background/70 border border-surface-alt focus-within:border-primary"
                        >
                            <img src="/images/admin/dashboard/search.svg" alt="" width={16} height={16} className="w-4 h-4 shrink-0" />
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari nama album..."
                                className="w-full bg-transparent text-xs text-primary placeholder:text-primary-soft/60 focus:outline-none"
                            />
                        </form>

                        <Link
                            href="/admin/publikasi/galeri/unggah"
                            className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-primary/30 hover:bg-surface-alt/50 font-bold text-primary text-xs transition-colors"
                        >
                            <img src="/images/admin/sosmed/upload.svg" alt="" width={15} height={15} className="w-[15px] h-[15px]" />
                            <span>Unggah Foto Cepat</span>
                        </Link>
                    </div>
                </section>

                {/* Grid Kartu Album */}
                <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {albums.length > 0 ? (
                        albums.map((album) => (
                            <article
                                key={album.id}
                                className="bg-white border border-surface-alt rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col justify-between"
                            >
                                <div>
                                    <div className="relative aspect-video bg-primary-deep overflow-hidden">
                                        <img
                                            src={album.cover_image_url}
                                            alt={album.title}
                                            className="w-full h-full object-cover"
                                        />
                                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-surface-alt/95 font-bold text-primary text-[11px]">
                                            {album.category}
                                        </span>
                                        <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-primary-deep/85 font-semibold text-background text-[11px]">
                                            {album.fotos_count} Foto
                                        </span>
                                    </div>

                                    <div className="p-5 flex flex-col gap-2">
                                        <div className="flex items-center justify-between gap-2 text-xs">
                                            <span className="font-medium text-primary-soft">
                                                {album.event_date_formatted}
                                            </span>
                                            {album.is_featured && (
                                                <span className="px-2.5 py-0.5 rounded-full bg-accent/20 font-bold text-accent-dark text-[11px]">
                                                    &#9733; Sorotan
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="font-bold text-primary text-[15px] leading-snug line-clamp-2">
                                            {album.title}
                                        </h3>

                                        <p className="font-normal text-primary-soft text-xs leading-relaxed line-clamp-2">
                                            {album.description || 'Dokumentasi kegiatan MTS Riyadlul Ulum.'}
                                        </p>
                                    </div>
                                </div>

                                <div className="px-5 py-3.5 border-t border-surface-alt flex items-center justify-between gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleTogglePublish(album.id)}
                                        className="inline-flex items-center gap-2 text-xs font-semibold text-primary"
                                    >
                                        <span
                                            className={`w-8 h-[18px] rounded-full relative transition-colors ${
                                                album.is_published ? 'bg-primary' : 'bg-surface-alt'
                                            }`}
                                        >
                                            <span
                                                className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full transition-transform ${
                                                    album.is_published ? 'translate-x-3.5 bg-accent' : 'bg-white'
                                                }`}
                                            />
                                        </span>
                                        <span>{album.is_published ? 'Publik' : 'Arsip'}</span>
                                    </button>

                                    <div className="flex items-center gap-1.5">
                                        <Link
                                            href={`/admin/publikasi/galeri/unggah?album_id=${album.id}`}
                                            className="px-3 py-1.5 rounded-full bg-primary hover:bg-primary-hover font-bold text-background text-[11px] transition-colors"
                                        >
                                            + Tambah Foto
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(album.id)}
                                            title="Hapus album"
                                            className="w-8 h-8 rounded-full border border-surface-alt hover:bg-red-50 flex items-center justify-center transition-colors"
                                        >
                                            <img src="/images/admin/hero/trash.svg" alt="Hapus" width={14} height={14} className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="col-span-full bg-white border border-surface-alt rounded-2xl p-10 text-center flex flex-col items-center gap-3">
                            <p className="font-bold text-primary text-sm">Belum ada album galeri kegiatan.</p>
                            <Link
                                href="/admin/publikasi/galeri/unggah?mode=new"
                                className="px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors"
                            >
                                + Buat Album Pertama
                            </Link>
                        </div>
                    )}
                </section>
            </div>
        </AdminLayout>
    );
}
