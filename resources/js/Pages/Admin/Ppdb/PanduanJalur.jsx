import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function PanduanJalur({
    isPublished = true,
    academicYear = 'TP 2027/2028',
    eyebrow = '',
    title = 'Panduan PSB',
    ctaLabel = 'Daftar di website PSB',
    subtitle = '',
    ctaUrl = '',
    flipbookUrl = '',
    tes = {},
    prestasi = {},
}) {
    const [coverPreview, setCoverPreview] = useState(
        prestasi.cover_image_url || '/images/admin/hero/lobby-default.png'
    );
    const [coverName, setCoverName] = useState(prestasi.cover_filename || 'lobby-default.png');
    const [tesPdfName, setTesPdfName] = useState(tes.pdf_filename || 'Pedoman-PSB-Jalur-Tes.pdf');
    const [prestasiPdfName, setPrestasiPdfName] = useState(
        prestasi.pdf_filename || 'Pedoman-PSB-Prestasi.pdf'
    );

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        is_published: Boolean(isPublished),
        academic_year: academicYear,
        eyebrow,
        title,
        cta_label: ctaLabel,
        subtitle,
        cta_url: ctaUrl,
        flipbook_url: flipbookUrl,
        tes_is_open: Boolean(tes.is_open ?? true),
        prestasi_is_open: Boolean(prestasi.is_open ?? true),
        tes: {
            tab_title: tes.tab_title || '',
            sub_label: tes.sub_label || '',
            summary: tes.summary || '',
        },
        prestasi: {
            tab_title: prestasi.tab_title || '',
            sub_label: prestasi.sub_label || '',
            summary: prestasi.summary || '',
        },
        prestasi_cover_file: null,
        tes_pdf_file: null,
        prestasi_pdf_file: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/ppdb/panduan', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const firstError = Object.values(errors)[0];

    const topbarActions = (
        <>
            <Link
                href="/admin/ppdb/jadwal"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-surface-alt hover:border-primary font-bold text-primary text-[13px] transition-colors"
            >
                <img src="/images/admin/sidebar/psb-jadwal.svg" alt="" width={16} height={16} className="w-4 h-4 invert-[0.3]" />
                <span>Atur Jadwal &amp; Biaya</span>
            </Link>
            <button
                type="submit"
                form="panduan-jalur-form"
                disabled={processing}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-background text-[13px] tracking-[1.04px] transition-colors"
            >
                <img src="/images/admin/hero/save.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
                <span>{processing ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
        </>
    );

    return (
        <AdminLayout
            title="Jalur & Dokumen Panduan PSB"
            breadcrumb="Admin Panel / Penerimaan (PSB) / Panduan & Jalur PSB"
            pageTitle="Jalur & Dokumen Panduan PSB"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="panduan-jalur-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Header & Konfigurasi Jalur (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Card 1: Header Halaman & Tautan Portal Utama */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Header Halaman &amp; Tautan Portal Utama
                            </h2>

                            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                                <span className="font-semibold text-primary-soft text-xs">Publikasikan Halaman PSB</span>
                                <span className="relative inline-flex items-center">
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
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                            <div className="sm:col-span-4 flex flex-col gap-1.5">
                                <label htmlFor="academic_year" className="font-bold text-primary text-[13px]">
                                    Tahun Pelajaran Aktif
                                </label>
                                <input
                                    id="academic_year"
                                    type="text"
                                    required
                                    value={data.academic_year}
                                    onChange={(e) => setData('academic_year', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm text-primary focus:outline-none"
                                />
                            </div>

                            <div className="sm:col-span-8 flex flex-col gap-1.5">
                                <label htmlFor="eyebrow" className="font-bold text-primary text-[13px]">
                                    Teks Eyebrow Atas
                                </label>
                                <input
                                    id="eyebrow"
                                    type="text"
                                    required
                                    value={data.eyebrow}
                                    onChange={(e) => setData('eyebrow', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm text-primary focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="title" className="font-bold text-primary text-[13px]">
                                    Judul Utama Halaman (H1)
                                </label>
                                <input
                                    id="title"
                                    type="text"
                                    required
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-bold text-primary focus:outline-none"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="cta_label" className="font-bold text-primary text-[13px]">
                                    Label Tombol Utama Sidebar
                                </label>
                                <input
                                    id="cta_label"
                                    type="text"
                                    required
                                    value={data.cta_label}
                                    onChange={(e) => setData('cta_label', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm text-primary focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="subtitle" className="font-bold text-primary text-[13px]">
                                Sub-judul Pengantar Kanan
                            </label>
                            <textarea
                                id="subtitle"
                                rows={2}
                                value={data.subtitle}
                                onChange={(e) => setData('subtitle', e.target.value)}
                                className="px-[17px] py-3 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm text-primary leading-[22px] focus:outline-none resize-y"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="cta_url" className="font-bold text-primary text-[13px]">
                                URL Portal Pendaftaran Eksternal (CTA Utama)
                            </label>
                            <div className="flex items-center gap-2.5 h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus-within:border-primary focus-within:bg-white">
                                <img src="/images/admin/sosmed/link.svg" alt="" width={16} height={16} className="w-4 h-4 shrink-0 opacity-75" />
                                <input
                                    id="cta_url"
                                    type="url"
                                    required
                                    value={data.cta_url}
                                    onChange={(e) => setData('cta_url', e.target.value)}
                                    className="w-full bg-transparent text-sm text-primary focus:outline-none"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Card 2: Konfigurasi Jalur Tes & Jalur Prestasi */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex flex-col gap-1.5">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Konfigurasi Jalur Tes &amp; Jalur Prestasi
                            </h2>
                            <p className="font-normal text-primary-soft text-xs">
                                Mengatur tampilan kartu pemilih jalur di bagian atas halaman PSB.
                            </p>
                            <span className="self-start mt-1 px-3 py-1 rounded-full bg-surface-alt font-bold text-primary text-[11px]">
                                2 Jalur Terdaftar
                            </span>
                        </div>

                        {/* Jalur 01: Jalur Tes */}
                        <div className="rounded-2xl bg-background/60 border border-surface-alt p-5 flex flex-col gap-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shrink-0">
                                        <img src="/images/admin/sidebar/psb-panduan.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                    </div>
                                    <span className="font-bold text-primary text-sm">Jalur 01 &mdash; Jalur Tes (Reguler)</span>
                                </div>

                                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                                    <span
                                        className={`px-3 py-1 rounded-full font-bold text-xs transition-colors ${
                                            data.tes_is_open
                                                ? 'bg-accent/20 text-accent-dark'
                                                : 'bg-red-50 text-red-700'
                                        }`}
                                    >
                                        {data.tes_is_open ? 'Jalur Aktif' : 'Jalur Nonaktif'}
                                    </span>
                                    <span className="relative inline-flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={data.tes_is_open}
                                            onChange={(e) => setData('tes_is_open', e.target.checked)}
                                            className="peer sr-only"
                                        />
                                        <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                        <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                                    </span>
                                </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1">
                                    <label className="font-semibold text-primary-soft text-xs">Judul Kartu Tab</label>
                                    <input
                                        type="text"
                                        required
                                        value={data.tes.tab_title}
                                        onChange={(e) => setData('tes', { ...data.tes, tab_title: e.target.value })}
                                        className="h-[42px] px-4 rounded-[22px] bg-white border border-surface-alt focus:border-primary text-[13px] font-semibold text-primary focus:outline-none"
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="font-semibold text-primary-soft text-xs">Sub-label Tahun</label>
                                    <input
                                        type="text"
                                        required
                                        value={data.tes.sub_label}
                                        onChange={(e) => setData('tes', { ...data.tes, sub_label: e.target.value })}
                                        className="h-[42px] px-4 rounded-[22px] bg-white border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="font-semibold text-primary-soft text-xs">Ringkasan Tentang Jalur Tes</label>
                                <textarea
                                    rows={2}
                                    required
                                    value={data.tes.summary}
                                    onChange={(e) => setData('tes', { ...data.tes, summary: e.target.value })}
                                    className="px-4 py-2.5 rounded-2xl bg-white border border-surface-alt focus:border-primary text-xs text-primary leading-[18px] focus:outline-none resize-y"
                                />
                            </div>
                        </div>

                        {/* Jalur 02: Jalur Prestasi */}
                        <div className="rounded-2xl bg-background/60 border border-surface-alt p-5 flex flex-col gap-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-xl bg-surface-alt flex items-center justify-center shrink-0">
                                        <img src="/images/admin/dashboard/kpi-prestasi.svg" alt="" width={16} height={16} className="w-4 h-4 invert-[0.3]" />
                                    </div>
                                    <span className="font-bold text-primary text-sm">Jalur 02 &mdash; Jalur Prestasi</span>
                                </div>

                                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                                    <span
                                        className={`px-3 py-1 rounded-full font-bold text-xs transition-colors ${
                                            data.prestasi_is_open
                                                ? 'bg-accent/20 text-accent-dark'
                                                : 'bg-red-50 text-red-700'
                                        }`}
                                    >
                                        {data.prestasi_is_open ? 'Jalur Aktif' : 'Jalur Nonaktif'}
                                    </span>
                                    <span className="relative inline-flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={data.prestasi_is_open}
                                            onChange={(e) => setData('prestasi_is_open', e.target.checked)}
                                            className="peer sr-only"
                                        />
                                        <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                        <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                                    </span>
                                </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1">
                                    <label className="font-semibold text-primary-soft text-xs">Judul Kartu Tab</label>
                                    <input
                                        type="text"
                                        required
                                        value={data.prestasi.tab_title}
                                        onChange={(e) => setData('prestasi', { ...data.prestasi, tab_title: e.target.value })}
                                        className="h-[42px] px-4 rounded-[22px] bg-white border border-surface-alt focus:border-primary text-[13px] font-semibold text-primary focus:outline-none"
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label className="font-semibold text-primary-soft text-xs">Sub-label Tahun</label>
                                    <input
                                        type="text"
                                        required
                                        value={data.prestasi.sub_label}
                                        onChange={(e) => setData('prestasi', { ...data.prestasi, sub_label: e.target.value })}
                                        className="h-[42px] px-4 rounded-[22px] bg-white border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label className="font-semibold text-primary-soft text-xs">Ringkasan Tentang Jalur Prestasi</label>
                                <textarea
                                    rows={2}
                                    required
                                    value={data.prestasi.summary}
                                    onChange={(e) => setData('prestasi', { ...data.prestasi, summary: e.target.value })}
                                    className="px-4 py-2.5 rounded-2xl bg-white border border-surface-alt focus:border-primary text-xs text-primary leading-[18px] focus:outline-none resize-y"
                                />
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                                <div className="flex items-center gap-3">
                                    <img
                                        src={coverPreview}
                                        alt=""
                                        className="w-14 h-14 rounded-xl object-cover border border-surface-alt bg-surface-alt"
                                    />
                                    <div className="flex flex-col">
                                        <span className="font-bold text-primary text-xs">{coverName}</span>
                                        <span className="text-[11px] text-primary-soft">Thumbnail kartu pemilih jalur</span>
                                    </div>
                                </div>

                                <label
                                    htmlFor="prestasi_cover_file"
                                    className="cursor-pointer px-4 py-2 rounded-full bg-white border border-primary/30 hover:bg-surface-alt/60 font-bold text-primary text-xs transition-colors"
                                >
                                    Ganti Gambar
                                </label>
                                <input
                                    id="prestasi_cover_file"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={(e) => {
                                        const f = e.target.files?.[0];
                                        if (!f) return;
                                        setData('prestasi_cover_file', f);
                                        setCoverPreview(URL.createObjectURL(f));
                                        setCoverName(f.name);
                                    }}
                                    className="hidden"
                                />
                            </div>
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: File PDF, Flipbook & Pratinjau (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div>
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                File Unduhan &amp; Tautan Flipbook
                            </h2>
                            <p className="mt-1 font-normal text-primary-soft text-xs leading-4">
                                Terhubung langsung ke tombol &lsquo;Lihat versi flipbook&rsquo; dan &lsquo;Unduh PDF&rsquo; di sidebar publik.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0 font-bold text-accent text-[10px]">
                                    PDF
                                </div>
                                <div className="min-w-0">
                                    <p className="font-bold text-primary text-xs truncate">{tesPdfName}</p>
                                    <p className="text-[11px] text-primary-soft">Dokumen Jalur Tes</p>
                                </div>
                            </div>
                            <label
                                htmlFor="tes_pdf_file"
                                className="cursor-pointer px-3.5 py-1.5 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs shrink-0 transition-colors"
                            >
                                Ganti PDF
                            </label>
                            <input
                                id="tes_pdf_file"
                                type="file"
                                accept="application/pdf"
                                onChange={(e) => {
                                    const f = e.target.files?.[0];
                                    if (!f) return;
                                    setData('tes_pdf_file', f);
                                    setTesPdfName(f.name);
                                }}
                                className="hidden"
                            />
                        </div>

                        <div className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 rounded-xl bg-surface-alt flex items-center justify-center shrink-0 font-bold text-primary text-[10px]">
                                    PDF
                                </div>
                                <div className="min-w-0">
                                    <p className="font-bold text-primary text-xs truncate">{prestasiPdfName}</p>
                                    <p className="text-[11px] text-primary-soft">Dokumen Jalur Prestasi</p>
                                </div>
                            </div>
                            <label
                                htmlFor="prestasi_pdf_file"
                                className="cursor-pointer px-3.5 py-1.5 rounded-full bg-white border border-primary/30 hover:bg-surface-alt/60 font-bold text-primary text-xs shrink-0 transition-colors"
                            >
                                Ganti PDF
                            </label>
                            <input
                                id="prestasi_pdf_file"
                                type="file"
                                accept="application/pdf"
                                onChange={(e) => {
                                    const f = e.target.files?.[0];
                                    if (!f) return;
                                    setData('prestasi_pdf_file', f);
                                    setPrestasiPdfName(f.name);
                                }}
                                className="hidden"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5 pt-1">
                            <label htmlFor="flipbook_url" className="font-bold text-primary text-[13px]">
                                Tautan Versi Flipbook Interaktif
                            </label>
                            <input
                                id="flipbook_url"
                                type="url"
                                value={data.flipbook_url}
                                onChange={(e) => setData('flipbook_url', e.target.value)}
                                placeholder="https://flipbook.mtsriyadlululum.sch.id/ppdb-2027"
                                className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-xs font-semibold text-primary focus:outline-none"
                            />
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pratinjau Header &amp; Tab PSB
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs">
                                Halaman PSB
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background border border-surface-alt p-4 flex flex-col gap-3">
                            <div>
                                <p className="text-[10px] font-bold text-accent-dark">{data.eyebrow}</p>
                                <h3 className="font-extrabold text-primary text-base leading-snug">{data.title}</h3>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                <div className="rounded-xl bg-white border-2 border-primary p-3 flex flex-col gap-1">
                                    <span className="text-[9px] font-bold text-accent-dark">{data.tes.sub_label}</span>
                                    <span className="text-[11px] font-bold text-primary leading-tight">{data.tes.tab_title}</span>
                                </div>

                                <div className="rounded-xl bg-white border border-surface-alt p-3 flex flex-col gap-1">
                                    <span className="text-[9px] font-semibold text-primary-soft">{data.prestasi.sub_label}</span>
                                    <span className="text-[11px] font-bold text-primary leading-tight">{data.prestasi.tab_title}</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 pt-1">
                                <span className="w-full py-2 rounded-full bg-primary text-center font-bold text-background text-xs">
                                    {data.cta_label} &nearr;
                                </span>

                                <div className="grid grid-cols-2 gap-2">
                                    <span className="py-1.5 rounded-full bg-white border border-surface-alt text-center font-semibold text-primary text-[10px]">
                                        Lihat versi flipbook
                                    </span>
                                    <span className="py-1.5 rounded-full bg-white border border-surface-alt text-center font-semibold text-primary text-[10px]">
                                        Unduh PDF
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </form>
        </AdminLayout>
    );
}
