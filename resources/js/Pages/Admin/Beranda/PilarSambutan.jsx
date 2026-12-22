import { useMemo, useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function PilarSambutan({
    sectionIndex = '01',
    sectionTitle = 'Visi Kami',
    visionStatement = '',
    highlightedWords = [],
    subtitle = '',
    ctaLabel = '',
    ctaUrl = '',
    kepalaPhotoUrl = '/images/admin/pilar/kepala-default.png',
    kepalaJabatan = '',
    kepalaNama = '',
    pillars = [],
}) {
    const [previewPhoto, setPreviewPhoto] = useState(kepalaPhotoUrl);

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'PUT',
        section_index: sectionIndex,
        section_title: sectionTitle,
        vision_statement: visionStatement,
        highlighted_words: highlightedWords,
        subtitle,
        cta_label: ctaLabel,
        cta_url: ctaUrl,
        kepala_jabatan: kepalaJabatan,
        kepala_nama: kepalaNama,
        pillars,
        kepala_photo_file: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/beranda/pilar', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        reset();
        setPreviewPhoto(kepalaPhotoUrl);
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setData('kepala_photo_file', file);
        setPreviewPhoto(URL.createObjectURL(file));
    };

    const addHighlightWord = () => {
        const word = window.prompt('Masukkan kata dari pernyataan visi yang ingin disorot emas:');
        if (!word || !word.trim()) return;
        setData('highlighted_words', [...data.highlighted_words, word.trim()]);
    };

    const removeHighlightWord = (idx) => {
        setData(
            'highlighted_words',
            data.highlighted_words.filter((_, i) => i !== idx)
        );
    };

    const updatePillar = (idx, field, value) => {
        const next = data.pillars.map((p, i) => (i === idx ? { ...p, [field]: value } : p));
        setData('pillars', next);
    };

    const visionParts = useMemo(() => {
        const words = data.highlighted_words.map((w) => w.trim()).filter(Boolean);
        if (!words.length || !data.vision_statement) {
            return [{ text: data.vision_statement, highlighted: false }];
        }
        const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
        return data.vision_statement.split(regex).map((part) => ({
            text: part,
            highlighted: words.some((w) => w.toLowerCase() === part.toLowerCase()),
        }));
    }, [data.vision_statement, data.highlighted_words]);

    const firstError = Object.values(errors)[0];

    const topbarActions = (
        <>
            <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-surface-alt hover:bg-surface-alt/50 font-bold text-primary-soft text-[13px] tracking-[1.04px] transition-colors"
            >
                Batal / Reset
            </button>
            <button
                type="submit"
                form="pilar-sambutan-form"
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
            title="Pilar Keunggulan & Sambutan"
            breadcrumb="Admin Panel / Halaman Beranda / Pilar & Sambutan"
            pageTitle="Pilar Keunggulan & Sambutan"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="pilar-sambutan-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Form Pengaturan (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Card 1: Teks Visi & Sorotan Kata Kunci */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Teks Visi &amp; Sorotan Kata Kunci
                            </h2>
                            <span className="px-3 py-1 rounded-full bg-surface-alt/70 font-semibold text-primary text-xs leading-4 shrink-0">
                                Section {data.section_index} &middot; Beranda
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                            <div className="sm:col-span-4 flex flex-col gap-1.5">
                                <label htmlFor="section_index" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Indeks Bagian
                                </label>
                                <input
                                    id="section_index"
                                    type="text"
                                    required
                                    value={data.section_index}
                                    onChange={(e) => setData('section_index', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="sm:col-span-8 flex flex-col gap-1.5">
                                <label htmlFor="section_title" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Judul Bagian
                                </label>
                                <input
                                    id="section_title"
                                    type="text"
                                    required
                                    value={data.section_title}
                                    onChange={(e) => setData('section_title', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="vision_statement" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Pernyataan Visi Utama (H2)
                            </label>
                            <textarea
                                id="vision_statement"
                                rows={2}
                                required
                                value={data.vision_statement}
                                onChange={(e) => setData('vision_statement', e.target.value)}
                                className="px-[17px] py-3 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary leading-[22px] focus:outline-none transition-colors resize-y"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Kata yang Disorot Warna Emas (#F4991A)
                            </label>
                            <div className="flex flex-wrap items-center gap-2">
                                {data.highlighted_words.map((word, idx) => (
                                    <div
                                        key={`${word}-${idx}`}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/15 border border-accent/40"
                                    >
                                        <span className="font-bold text-accent-dark text-xs leading-4">{word}</span>
                                        <button
                                            type="button"
                                            onClick={() => removeHighlightWord(idx)}
                                            className="p-0.5 hover:opacity-70"
                                            aria-label="Hapus kata sorotan"
                                        >
                                            <img src="/images/admin/hero/close.svg" alt="" width={12} height={12} className="w-3 h-3" />
                                        </button>
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={addHighlightWord}
                                    className="px-3 py-1.5 rounded-full bg-surface-alt hover:bg-accent/30 font-semibold text-primary text-xs leading-4 transition-colors"
                                >
                                    + Pilih Kata
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="subtitle" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Sub-judul Pendukung
                            </label>
                            <input
                                id="subtitle"
                                type="text"
                                value={data.subtitle}
                                onChange={(e) => setData('subtitle', e.target.value)}
                                className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="cta_label" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Label Tombol Aksi
                                </label>
                                <input
                                    id="cta_label"
                                    type="text"
                                    value={data.cta_label}
                                    onChange={(e) => setData('cta_label', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="cta_url" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Tautan Tujuan
                                </label>
                                <input
                                    id="cta_url"
                                    type="text"
                                    value={data.cta_url}
                                    onChange={(e) => setData('cta_url', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Card 2: Pilar Pendidikan & Karakter */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pilar Pendidikan &amp; Karakter
                            </h2>
                            <span className="font-semibold text-primary-soft text-xs leading-4">
                                4 kartu tampil di sisi kanan foto Kepala Sekolah
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {data.pillars.map((pillar, index) => (
                                <div key={index} className="rounded-2xl bg-background/60 border border-surface-alt p-4 flex flex-col gap-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shrink-0">
                                            <img
                                                src={`/images/admin/pilar/${pillar.icon_name || `pilar-${index + 1}.svg`}`}
                                                alt=""
                                                width={16}
                                                height={16}
                                                className="w-4 h-4"
                                            />
                                        </div>
                                        <span className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                            Pilar 0{index + 1}
                                        </span>
                                    </div>

                                    <input
                                        type="text"
                                        required
                                        value={pillar.title}
                                        onChange={(e) => updatePillar(index, 'title', e.target.value)}
                                        className="h-[42px] px-3.5 rounded-[24px] bg-white border border-surface-alt focus:border-primary text-[13px] font-bold text-primary focus:outline-none"
                                    />

                                    <textarea
                                        rows={2}
                                        required
                                        value={pillar.description}
                                        onChange={(e) => updatePillar(index, 'description', e.target.value)}
                                        className="px-3.5 py-2.5 rounded-2xl bg-white border border-surface-alt focus:border-primary text-xs font-normal text-primary-soft leading-[18px] focus:outline-none resize-none"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Foto Kepala Sekolah & Pratinjau (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div>
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Kartu Foto Kepala Sekolah
                            </h2>
                            <p className="mt-1 font-semibold text-primary-soft text-xs leading-4">
                                Rasio potret vertikal 3:4 (JPG/WebP, maks. 3MB).
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 items-start">
                            <div className="w-28 aspect-[3/4] rounded-2xl overflow-hidden border border-surface-alt bg-surface-alt/40 shrink-0">
                                <img src={previewPhoto} alt="Foto Kepala Sekolah" className="w-full h-full object-cover" />
                            </div>

                            <div className="flex-1 w-full flex flex-col gap-3">
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="kepala_jabatan" className="font-semibold text-primary-soft text-xs leading-4">
                                        Keterangan Jabatan
                                    </label>
                                    <input
                                        id="kepala_jabatan"
                                        type="text"
                                        required
                                        value={data.kepala_jabatan}
                                        onChange={(e) => setData('kepala_jabatan', e.target.value)}
                                        className="h-10 px-3.5 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-xs font-semibold text-primary focus:outline-none"
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label htmlFor="kepala_nama" className="font-semibold text-primary-soft text-xs leading-4">
                                        Nama Lengkap &amp; Gelar
                                    </label>
                                    <input
                                        id="kepala_nama"
                                        type="text"
                                        required
                                        value={data.kepala_nama}
                                        onChange={(e) => setData('kepala_nama', e.target.value)}
                                        className="h-10 px-3.5 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-[13px] font-bold text-primary focus:outline-none"
                                    />
                                </div>

                                <div className="pt-1">
                                    <label
                                        htmlFor="kepala_photo_file"
                                        className="inline-flex items-center justify-center cursor-pointer h-9 px-4 rounded-full bg-white border border-primary/30 hover:bg-surface-alt/60 font-bold text-primary text-xs transition-colors"
                                    >
                                        Ganti Foto Potret
                                    </label>
                                    <input
                                        id="kepala_photo_file"
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={handlePhotoChange}
                                        className="hidden"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pratinjau Section {data.section_index}
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs leading-4">
                                Beranda
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background border border-surface-alt p-4 grid grid-cols-12 gap-3.5 items-stretch">
                            <div className="col-span-5 relative rounded-2xl overflow-hidden bg-primary-deep min-h-[210px]">
                                <img src={previewPhoto} alt="" className="w-full h-full object-cover" />
                                <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-primary-deep/90 via-primary-deep/50 to-transparent">
                                    <p className="font-bold text-background text-[11px] leading-tight">
                                        {data.kepala_nama}
                                    </p>
                                </div>
                            </div>

                            <div className="col-span-7 flex flex-col justify-between gap-3 py-0.5">
                                <div className="flex flex-col gap-1">
                                    <p className="text-[10px] font-bold text-accent-dark">
                                        <span>{data.section_index}</span> &mdash; <span>{data.section_title}</span>
                                    </p>
                                    <h3 className="font-extrabold text-primary text-[13px] leading-snug">
                                        {visionParts.map((part, idx) =>
                                            part.highlighted ? (
                                                <span key={idx} className="text-accent">{part.text}</span>
                                            ) : (
                                                <span key={idx}>{part.text}</span>
                                            )
                                        )}
                                    </h3>
                                    <p className="mt-0.5 text-[11px] font-medium text-primary-soft leading-[16px]">
                                        {data.subtitle}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-1.5">
                                    {data.pillars.map((pillar, index) => (
                                        <div
                                            key={index}
                                            className="rounded-xl bg-surface-alt/70 border border-primary/10 p-2 flex flex-col gap-1"
                                        >
                                            <div className="w-5 h-5 rounded-md bg-primary flex items-center justify-center">
                                                <img
                                                    src={`/images/admin/pilar/${pillar.icon_name || `pilar-${index + 1}.svg`}`}
                                                    alt=""
                                                    width={11}
                                                    height={11}
                                                    className="w-2.5 h-2.5"
                                                />
                                            </div>
                                            <span className="font-bold text-primary text-[10px] leading-tight line-clamp-1">
                                                {pillar.title}
                                            </span>
                                            <p className="text-[9px] font-normal text-primary-soft leading-[13px] line-clamp-2">
                                                {pillar.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div>
                                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary font-bold text-background text-[10px]">
                                        {data.cta_label}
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
