import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../../Layouts/AdminLayout';

export default function Form({ berita = {}, isEdit = false }) {
    const [coverPreview, setCoverPreview] = useState(
        berita.cover_image_url || '/images/admin/hero/lobby-default.png'
    );

    const { data, setData, post, processing, errors } = useForm({
        ...(isEdit ? { _method: 'PUT' } : {}),
        title: berita.title || '',
        excerpt: berita.excerpt || '',
        content: berita.content || '',
        status: berita.status || 'published',
        published_at: berita.published_at || '',
        cover_image_file: null,
    });

    const handleCoverChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setData('cover_image_file', file);
        setCoverPreview(URL.createObjectURL(file));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = isEdit
            ? `/admin/publikasi/berita/${berita.id}`
            : '/admin/publikasi/berita';
        post(url, {
            forceFormData: true,
        });
    };

    const firstError = Object.values(errors)[0];

    const topbarActions = (
        <>
            <Link
                href="/admin/publikasi/berita"
                className="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-surface-alt hover:bg-surface-alt/50 font-bold text-primary-soft text-[13px] tracking-[1.04px] transition-colors"
            >
                Kembali
            </Link>
            <button
                type="submit"
                form="berita-form"
                disabled={processing}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-background text-[13px] tracking-[1.04px] transition-colors"
            >
                <img src="/images/admin/hero/save.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
                <span>
                    {processing
                        ? 'Menyimpan...'
                        : isEdit
                        ? 'Simpan Perubahan'
                        : 'Publikasikan / Simpan'}
                </span>
            </button>
        </>
    );

    return (
        <AdminLayout
            title={isEdit ? 'Sunting Berita' : 'Tulis Berita Baru'}
            breadcrumb={`Admin Panel / Publikasi & Kesiswaan / Berita & Galeri / ${
                isEdit ? 'Sunting Berita' : 'Tulis Berita Baru'
            }`}
            pageTitle={isEdit ? 'Sunting Artikel Berita' : 'Tulis Berita Baru'}
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="berita-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Konten Artikel (8 kolom) */}
                <div className="lg:col-span-8 bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="title" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                            Judul Berita
                        </label>
                        <input
                            id="title"
                            type="text"
                            required
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            placeholder="Masukkan judul artikel berita..."
                            className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-bold text-primary focus:outline-none transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="excerpt" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                            Ringkasan / Kutipan Singkat
                        </label>
                        <textarea
                            id="excerpt"
                            rows={3}
                            required
                            value={data.excerpt}
                            onChange={(e) => setData('excerpt', e.target.value)}
                            placeholder="Ringkasan singkat yang tampil di daftar berita..."
                            className="px-[17px] py-3 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary leading-[22px] focus:outline-none transition-colors resize-y"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="content" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                            Isi Artikel Lengkap
                        </label>
                        <textarea
                            id="content"
                            rows={12}
                            required
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            placeholder="Tulis isi lengkap berita di sini..."
                            className="px-[17px] py-3.5 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary leading-[22px] focus:outline-none transition-colors resize-y"
                        />
                    </div>
                </div>

                {/* KOLOM KANAN: Cover & Pengaturan Tayang (4 kolom) */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
                        <div>
                            <h2 className="font-bold text-primary text-base leading-6">Foto Sampul Berita</h2>
                            <p className="mt-0.5 text-xs text-primary-soft">Rasio 16:9 (JPG/PNG/WebP, maks. 3MB).</p>
                        </div>

                        <div className="relative aspect-video rounded-2xl overflow-hidden border border-surface-alt bg-primary-deep">
                            <img src={coverPreview} alt="Foto sampul berita" className="w-full h-full object-cover" />
                            <label
                                htmlFor="cover_image_file"
                                className="cursor-pointer absolute bottom-3 right-3 px-3.5 py-1.5 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors"
                            >
                                Pilih Foto
                            </label>
                            <input
                                id="cover_image_file"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleCoverChange}
                                className="hidden"
                            />
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <h2 className="font-bold text-primary text-base leading-6">Pengaturan Publikasi</h2>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="status" className="font-bold text-primary text-[13px]">
                                Status Artikel
                            </label>
                            <select
                                id="status"
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                                className="h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-sm font-semibold text-primary focus:outline-none"
                            >
                                <option value="published">Terbit</option>
                                <option value="draft">Draf</option>
                                <option value="scheduled">Terjadwal</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="published_at" className="font-bold text-primary text-[13px]">
                                Tanggal &amp; Waktu Tayang
                            </label>
                            <input
                                id="published_at"
                                type="datetime-local"
                                value={data.published_at}
                                onChange={(e) => setData('published_at', e.target.value)}
                                className="h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-sm font-normal text-primary focus:outline-none"
                            />
                        </div>
                    </section>
                </div>
            </form>
        </AdminLayout>
    );
}
