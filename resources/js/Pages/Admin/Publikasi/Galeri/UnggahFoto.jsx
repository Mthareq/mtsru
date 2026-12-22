import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../../Layouts/AdminLayout';

export default function UnggahFoto({
    albums = [],
    selectedAlbumId = null,
    selectedNewsId = null,
    selectedIsFeatured = false,
    selectedIsPublished = true,
    mode = 'existing',
    categories = [],
    beritaList = [],
    defaultEventDate = '',
}) {
    const [photoPreviews, setPhotoPreviews] = useState([]);

    const { data, setData, post, processing, errors } = useForm({
        album_mode: mode,
        cover_index: 0,
        album_id: selectedAlbumId || (albums[0]?.id ?? ''),
        new_title: '',
        category: categories[0] || 'Kesiswaan & OSIM',
        event_date: defaultEventDate,
        description: '',
        news_id: selectedNewsId || '',
        is_featured: selectedIsFeatured,
        is_published: selectedIsPublished,
        photos: [],
        captions: [],
    });

    const handleFilesSelected = (fileList) => {
        const files = Array.from(fileList || []);
        if (!files.length) return;
        setData((prev) => ({
            ...prev,
            photos: files,
            captions: files.map(() => ''),
            cover_index: 0,
        }));
        setPhotoPreviews(files.map((file) => URL.createObjectURL(file)));
    };

    const handleDrop = (e) => {
        e.preventDefault();
        if (e.dataTransfer?.files?.length) {
            handleFilesSelected(e.dataTransfer.files);
        }
    };

    const updateCaption = (idx, value) => {
        setData(
            'captions',
            data.captions.map((c, i) => (i === idx ? value : c))
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/publikasi/galeri/unggah', {
            forceFormData: true,
        });
    };

    const firstError = Object.values(errors)[0];

    const topbarActions = (
        <>
            <Link
                href="/admin/publikasi/galeri"
                className="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-surface-alt hover:bg-surface-alt/50 font-bold text-primary-soft text-[13px] transition-colors"
            >
                &larr; Kembali ke Daftar Album
            </Link>
            <button
                type="submit"
                form="unggah-foto-form"
                disabled={processing}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-background text-[13px] transition-colors"
            >
                <img src="/images/admin/hero/save.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
                <span>{processing ? 'Menyimpan...' : 'Simpan & Terbitkan Foto'}</span>
            </button>
        </>
    );

    return (
        <AdminLayout
            title="Unggah Foto Dokumentasi Kegiatan"
            breadcrumb="Admin Panel / Publikasi & Kesiswaan / Berita & Galeri / Galeri Kegiatan / Unggah Foto"
            pageTitle="Unggah Foto Dokumentasi Kegiatan"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="unggah-foto-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Dropzone & Preview Foto (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h2 className="font-bold text-primary text-lg">Pilih atau Seret File Foto Kegiatan</h2>
                                <p className="text-xs text-primary-soft">Unggah beberapa foto sekaligus ke dalam album terpilih.</p>
                            </div>
                            <span className="px-3 py-1 rounded-full bg-surface-alt/70 font-semibold text-primary text-[11px]">
                                JPG, PNG, WEBP &middot; Maks 5 MB/foto
                            </span>
                        </div>

                        <div
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={handleDrop}
                            className="rounded-2xl border-2 border-dashed border-primary-soft/35 bg-background/60 p-8 text-center flex flex-col items-center gap-3"
                        >
                            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                                <img src="/images/admin/sosmed/upload.svg" alt="" width={22} height={22} className="w-5 h-5 invert" />
                            </div>
                            <p className="font-bold text-primary text-sm">
                                Seret &amp; lepas foto dokumentasi di sini, atau klik untuk memilih file
                            </p>
                            <p className="text-xs text-primary-soft max-w-md">
                                Rasio foto 16:10 atau 4:3 disarankan untuk tampilan galeri publik MTS Riyadlul Ulum yang optimal.
                            </p>
                            <label
                                htmlFor="photos_input"
                                className="cursor-pointer mt-1 px-5 py-2.5 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors"
                            >
                                Pilih File dari Komputer
                            </label>
                            <input
                                id="photos_input"
                                type="file"
                                multiple
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => handleFilesSelected(e.target.files)}
                                className="hidden"
                            />
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div>
                            <h2 className="font-bold text-primary text-lg">Atur Urutan, Sampul Utama &amp; Keterangan Foto</h2>
                            <p className="text-xs text-primary-soft">Pilih salah satu foto sebagai sampul album dan isi keterangan singkat.</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {photoPreviews.length > 0 ? (
                                photoPreviews.map((url, idx) => {
                                    const isCover = data.cover_index === idx;
                                    return (
                                        <div key={idx} className="rounded-2xl bg-background/80 border border-surface-alt p-3 flex flex-col gap-2.5">
                                            <div className="relative aspect-video rounded-xl overflow-hidden bg-primary-deep">
                                                <img src={url} alt="" className="w-full h-full object-cover" />
                                                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-primary-deep/80 font-bold text-background text-[10px]">
                                                    #{idx + 1}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => setData('cover_index', idx)}
                                                    className={`absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                                                        isCover ? 'bg-accent text-primary-deep' : 'bg-primary-deep/75 text-background'
                                                    }`}
                                                >
                                                    {isCover ? '★ Sampul Album' : 'Jadikan Sampul'}
                                                </button>
                                            </div>
                                            <input
                                                type="text"
                                                value={data.captions[idx] || ''}
                                                onChange={(e) => updateCaption(idx, e.target.value)}
                                                placeholder="Keterangan foto..."
                                                className="h-9 px-3 rounded-xl bg-white border border-surface-alt text-xs text-primary focus:outline-none"
                                            />
                                        </div>
                                    );
                                })
                            ) : (
                                <p className="col-span-full py-6 text-center text-xs font-semibold text-primary-soft">
                                    Belum ada foto dipilih. Pilih file foto di atas untuk melihat pratinjau.
                                </p>
                            )}
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Album Tujuan & Pengaturan (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <h2 className="font-bold text-primary text-lg">Pilih atau Buat Album Tujuan</h2>

                        <div className="inline-flex p-1 rounded-full bg-background border border-surface-alt self-start">
                            <button
                                type="button"
                                onClick={() => setData('album_mode', 'existing')}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                                    data.album_mode === 'existing' ? 'bg-primary text-background' : 'text-primary-soft'
                                }`}
                            >
                                Album Ada
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('album_mode', 'new')}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                                    data.album_mode === 'new' ? 'bg-primary text-background' : 'text-primary-soft'
                                }`}
                            >
                                Album Baru
                            </button>
                        </div>

                        {data.album_mode === 'existing' ? (
                            <div className="flex flex-col gap-3">
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="album_id" className="font-bold text-primary text-xs">
                                        Album Kegiatan Tujuan
                                    </label>
                                    <select
                                        id="album_id"
                                        value={data.album_id}
                                        onChange={(e) => setData('album_id', e.target.value)}
                                        className="h-11 px-4 rounded-full bg-background/70 border border-surface-alt text-xs font-semibold text-primary focus:outline-none"
                                    >
                                        {albums.length > 0 ? (
                                            albums.map((alb) => (
                                                <option key={alb.id} value={alb.id}>
                                                    {alb.title} ({alb.fotos_count} Foto)
                                                </option>
                                            ))
                                        ) : (
                                            <option value="">Belum ada album — pilih tab Album Baru</option>
                                        )}
                                    </select>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-3">
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="new_title" className="font-bold text-primary text-xs">
                                        Nama Album Baru
                                    </label>
                                    <input
                                        id="new_title"
                                        type="text"
                                        value={data.new_title}
                                        onChange={(e) => setData('new_title', e.target.value)}
                                        placeholder="Contoh: Perkemahan Pramuka MTs RU 2026"
                                        className="h-11 px-4 rounded-full bg-background/70 border border-surface-alt text-xs font-semibold text-primary focus:outline-none"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="category" className="font-bold text-primary text-xs">
                                        Kategori Galeri
                                    </label>
                                    <select
                                        id="category"
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                        className="h-11 px-4 rounded-full bg-background/70 border border-surface-alt text-xs font-semibold text-primary focus:outline-none"
                                    >
                                        {categories.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="event_date" className="font-bold text-primary text-xs">
                                        Tanggal Pelaksanaan Kegiatan
                                    </label>
                                    <input
                                        id="event_date"
                                        type="date"
                                        value={data.event_date}
                                        onChange={(e) => setData('event_date', e.target.value)}
                                        className="h-11 px-4 rounded-full bg-background/70 border border-surface-alt text-xs font-semibold text-primary focus:outline-none"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="description" className="font-bold text-primary text-xs">
                                        Deskripsi Singkat Album
                                    </label>
                                    <textarea
                                        id="description"
                                        rows={2}
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        placeholder="Dokumentasi singkat kegiatan..."
                                        className="px-4 py-2.5 rounded-2xl bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none resize-none"
                                    />
                                </div>
                            </div>
                        )}
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
                        <h2 className="font-bold text-primary text-base">Integrasi Berita &amp; Galeri</h2>
                        <p className="text-xs text-primary-soft">
                            Hubungkan album ini agar otomatis tampil sebagai galeri foto di bawah artikel berita.
                        </p>
                        <select
                            value={data.news_id}
                            onChange={(e) => setData('news_id', e.target.value)}
                            className="h-11 px-4 rounded-full bg-background/70 border border-surface-alt text-xs font-semibold text-primary focus:outline-none"
                        >
                            <option value="">-- Tidak dihubungkan ke berita --</option>
                            {beritaList.map((b) => (
                                <option key={b.id} value={b.id}>
                                    Berita: {b.title}
                                </option>
                            ))}
                        </select>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
                        <h2 className="font-bold text-primary text-base">Pengaturan Gambar &amp; Publikasi</h2>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px]">Tandai Sebagai Album Sorotan</span>
                                <span className="text-xs text-primary-soft">Tampilkan di bagian atas halaman Galeri Publik</span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.is_featured}
                                    onChange={(e) => setData('is_featured', e.target.checked)}
                                    className="peer sr-only"
                                />
                                <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                            </span>
                        </label>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px]">Langsung Publikasikan Foto</span>
                                <span className="text-xs text-primary-soft">Foto langsung dapat dilihat pengunjung setelah disimpan</span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.is_published}
                                    onChange={(e) => setData('is_published', e.target.checked)}
                                    className="peer sr-only"
                                />
                                <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                            </span>
                        </label>
                    </section>
                </div>
            </form>
        </AdminLayout>
    );
}
