import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function HeroRunningText({
    eyebrow = '',
    title = '',
    titleHighlight = '',
    slogan = '',
    subtitle = '',
    ctaLabel = '',
    ctaUrl = '',
    secondaryCtaLabel = '',
    secondaryCtaUrl = '',
    isHeroVisible = true,
    bannerImageUrl = '/images/admin/hero/lobby-default.png',
    bannerFilename = 'lobby-default.png',
    bannerImages = [],
    bannerInterval = 3,
    badges = [],
    marqueeSpeed = 'normal',
    runningTexts = [],
    heroQuickStats = [],
}) {
    const initialBannerImages =
        Array.isArray(bannerImages) && bannerImages.length > 0
            ? bannerImages
            : [{ path: '', url: bannerImageUrl, filename: bannerFilename }];

    const [previewBg, setPreviewBg] = useState(initialBannerImages[0]?.url || bannerImageUrl);
    const [fileName, setFileName] = useState(initialBannerImages[0]?.filename || bannerFilename);
    const [newBannerPreviews, setNewBannerPreviews] = useState([]);

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'PUT',
        eyebrow,
        title,
        title_highlight: titleHighlight,
        slogan,
        subtitle,
        cta_label: ctaLabel,
        cta_url: ctaUrl,
        secondary_cta_label: secondaryCtaLabel,
        secondary_cta_url: secondaryCtaUrl,
        is_hero_visible: isHeroVisible,
        marquee_speed: marqueeSpeed,
        badges: badges,
        running_texts: runningTexts,
        hero_quick: heroQuickStats,
        banner_image_file: null,
        banner_image_files: [],
        existing_banner_images: initialBannerImages.map((img) => img.path).filter(Boolean),
        banner_interval: bannerInterval,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/beranda/hero', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setNewBannerPreviews([]);
                setData('banner_image_files', []);
                setData('banner_image_file', null);
            },
        });
    };

    const handleReset = () => {
        reset();
        setPreviewBg(initialBannerImages[0]?.url || bannerImageUrl);
        setFileName(initialBannerImages[0]?.filename || bannerFilename);
        setNewBannerPreviews([]);
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;
        const nextFiles = [...(data.banner_image_files || []), ...files];
        const nextPreviews = [
            ...newBannerPreviews,
            ...files.map((f) => ({ url: URL.createObjectURL(f), filename: f.name })),
        ];
        setData('banner_image_files', nextFiles);
        setNewBannerPreviews(nextPreviews);
        setPreviewBg(nextPreviews[nextPreviews.length - 1].url);
        setFileName(nextPreviews[nextPreviews.length - 1].filename);
        e.target.value = '';
    };

    const removeExistingBanner = (path) => {
        const nextPaths = (data.existing_banner_images || []).filter((p) => p !== path);
        setData('existing_banner_images', nextPaths);
    };

    const removeNewBanner = (idx) => {
        const nextFiles = (data.banner_image_files || []).filter((_, i) => i !== idx);
        const nextPreviews = newBannerPreviews.filter((_, i) => i !== idx);
        setData('banner_image_files', nextFiles);
        setNewBannerPreviews(nextPreviews);
    };

    const addBadge = () => {
        const label = window.prompt('Masukkan teks badge akreditasi:');
        if (!label || !label.trim()) return;
        setData('badges', [...data.badges, label.trim()]);
    };

    const removeBadge = (idx) => {
        setData(
            'badges',
            data.badges.filter((_, i) => i !== idx)
        );
    };

    const updateQuickStat = (idx, field, value) => {
        const next = data.hero_quick.map((item, i) =>
            i === idx ? { ...item, [field]: value } : item
        );
        setData('hero_quick', next);
    };

    const updateRunningText = (idx, value) => {
        const next = data.running_texts.map((item, i) => (i === idx ? value : item));
        setData('running_texts', next);
    };

    const removeRunningText = (idx) => {
        setData(
            'running_texts',
            data.running_texts.filter((_, i) => i !== idx)
        );
    };

    const addRunningText = () => {
        setData('running_texts', [...data.running_texts, '']);
    };

    const firstError = Object.values(errors)[0];
    const cleanMarquee = data.running_texts.map((t) => t.trim()).filter(Boolean);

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
                form="hero-running-text-form"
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
            title="Pengaturan Hero & Running Text"
            breadcrumb="Admin Panel / Halaman Beranda / Hero & Running Text"
            pageTitle="Pengaturan Hero & Running Text"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="hero-running-text-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Form Editor (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Card 1: Teks Utama & Sub-judul Hero */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Teks Utama &amp; Sub-judul Hero
                            </h2>

                            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                                <span className="font-semibold text-primary-soft text-xs leading-4">
                                    Tampilkan Hero
                                </span>
                                <span className="relative inline-flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={data.is_hero_visible}
                                        onChange={(e) => setData('is_hero_visible', e.target.checked)}
                                        className="peer sr-only"
                                    />
                                    <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                    <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                                </span>
                            </label>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="eyebrow" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Teks Lokasi / Eyebrow
                            </label>
                            <input
                                id="eyebrow"
                                type="text"
                                value={data.eyebrow}
                                onChange={(e) => setData('eyebrow', e.target.value)}
                                className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="title" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Judul Utama (H1)
                            </label>
                            <input
                                id="title"
                                type="text"
                                required
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-bold text-primary focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="title_highlight" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Baris Kedua Judul (Warna Aksen)
                            </label>
                            <input
                                id="title_highlight"
                                type="text"
                                value={data.title_highlight}
                                onChange={(e) => setData('title_highlight', e.target.value)}
                                placeholder="Contoh: Bendungan / Jakarta"
                                className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-bold text-accent-dark focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="slogan" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Sub-judul / Slogan
                            </label>
                            <input
                                id="slogan"
                                type="text"
                                value={data.slogan}
                                onChange={(e) => setData('slogan', e.target.value)}
                                className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="subtitle" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Deskripsi Singkat
                            </label>
                            <textarea
                                id="subtitle"
                                rows={3}
                                value={data.subtitle}
                                onChange={(e) => setData('subtitle', e.target.value)}
                                className="px-[17px] py-3 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary leading-[22px] focus:outline-none transition-colors resize-y"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="rounded-2xl bg-background/60 border border-surface-alt p-4 flex flex-col gap-2.5">
                                <span className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Tombol Utama (Primary CTA)
                                </span>
                                <input
                                    type="text"
                                    value={data.cta_label}
                                    onChange={(e) => setData('cta_label', e.target.value)}
                                    placeholder="Label tombol"
                                    className="h-[42px] px-[15px] rounded-[24px] bg-white border border-surface-alt focus:border-primary text-[13px] font-semibold text-primary focus:outline-none"
                                />
                                <input
                                    type="text"
                                    value={data.cta_url}
                                    onChange={(e) => setData('cta_url', e.target.value)}
                                    placeholder="/tentang-kami"
                                    className="h-[38px] px-[15px] rounded-[24px] bg-white border border-surface-alt focus:border-primary text-xs font-normal text-primary-soft focus:outline-none"
                                />
                            </div>

                            <div className="rounded-2xl bg-background/60 border border-surface-alt p-4 flex flex-col gap-2.5">
                                <span className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Tombol Sekunder (Ghost CTA)
                                </span>
                                <input
                                    type="text"
                                    value={data.secondary_cta_label}
                                    onChange={(e) => setData('secondary_cta_label', e.target.value)}
                                    placeholder="Label tombol"
                                    className="h-[42px] px-[15px] rounded-[24px] bg-white border border-surface-alt focus:border-primary text-[13px] font-semibold text-primary focus:outline-none"
                                />
                                <input
                                    type="text"
                                    value={data.secondary_cta_url}
                                    onChange={(e) => setData('secondary_cta_url', e.target.value)}
                                    placeholder="/ppdb"
                                    className="h-[38px] px-[15px] rounded-[24px] bg-white border border-surface-alt focus:border-primary text-xs font-normal text-primary-soft focus:outline-none"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Card 2: Badge Akreditasi Bawah Hero */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Badge Akreditasi Bawah Hero
                            </h2>
                            <button
                                type="button"
                                onClick={addBadge}
                                className="px-3.5 py-1.5 rounded-full bg-surface-alt hover:bg-accent/30 font-semibold text-primary text-xs leading-4 transition-colors"
                            >
                                + Tambah Badge
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                            {data.badges.map((badge, idx) => (
                                <div
                                    key={`${badge}-${idx}`}
                                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-background border border-surface-alt"
                                >
                                    <span className="font-semibold text-primary text-xs leading-4">{badge}</span>
                                    <button
                                        type="button"
                                        onClick={() => removeBadge(idx)}
                                        className="p-0.5 hover:opacity-70"
                                        aria-label="Hapus badge"
                                    >
                                        <img src="/images/admin/hero/close.svg" alt="" width={13} height={13} className="w-[13px] h-[13px]" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Card 2.5: Angka Cepat di Hero Beranda */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Angka Cepat di Hero Beranda
                            </h2>
                            <span className="font-semibold text-primary-soft text-xs leading-4">
                                Tampil di bawah tombol CTA Hero
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {data.hero_quick.map((quick, index) => (
                                <div key={index} className="rounded-2xl bg-background/60 border border-surface-alt p-3.5 flex flex-col gap-2.5">
                                    <div className="grid grid-cols-12 gap-2">
                                        <input
                                            type="number"
                                            min={0}
                                            required
                                            value={quick.numeric_value}
                                            onChange={(e) => updateQuickStat(index, 'numeric_value', e.target.value)}
                                            className="col-span-8 h-[42px] px-3 rounded-[24px] bg-white border border-surface-alt focus:border-primary font-extrabold text-sm text-primary focus:outline-none"
                                        />
                                        <input
                                            type="text"
                                            maxLength={10}
                                            value={quick.suffix}
                                            onChange={(e) => updateQuickStat(index, 'suffix', e.target.value)}
                                            className="col-span-4 h-[42px] px-2 rounded-[24px] bg-white border border-surface-alt focus:border-primary font-extrabold text-sm text-accent-dark text-center focus:outline-none"
                                        />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        value={quick.label}
                                        onChange={(e) => updateQuickStat(index, 'label', e.target.value)}
                                        className="h-[38px] px-3.5 rounded-[24px] bg-white border border-surface-alt focus:border-primary text-xs font-semibold text-primary-soft focus:outline-none"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Card 3: Teks Berjalan (Marquee Bar) */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Teks Berjalan (Marquee Bar)
                            </h2>
                            <select
                                value={data.marquee_speed}
                                onChange={(e) => setData('marquee_speed', e.target.value)}
                                className="h-8 px-3 rounded-full bg-background border border-surface-alt font-semibold text-primary text-xs focus:outline-none focus:border-primary"
                            >
                                <option value="slow">Kecepatan: Lambat</option>
                                <option value="normal">Kecepatan: Normal</option>
                                <option value="fast">Kecepatan: Cepat</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            {data.running_texts.map((textItem, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center gap-3 px-[15px] py-2.5 rounded-2xl bg-background/80 border border-surface-alt"
                                >
                                    <img src="/images/admin/hero/drag.svg" alt="" width={16} height={16} className="w-4 h-4 shrink-0 opacity-70" />
                                    <input
                                        type="text"
                                        value={textItem}
                                        placeholder="Tulis poin running text..."
                                        onChange={(e) => updateRunningText(idx, e.target.value)}
                                        className="w-full bg-transparent font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px] focus:outline-none"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeRunningText(idx)}
                                        className="p-1 rounded-lg hover:bg-red-50 transition-colors shrink-0"
                                        aria-label="Hapus poin"
                                    >
                                        <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={addRunningText}
                            className="w-full py-2.5 rounded-[24px] border border-dashed border-primary-soft/40 hover:border-primary hover:bg-background/60 font-bold text-primary text-[13px] tracking-[1.04px] transition-colors"
                        >
                            + Tambah Poin Running Text
                        </button>
                    </section>
                </div>

                {/* KOLOM KANAN: Media & Pratinjau (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
                        <div>
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Foto Latar Lobi Sekolah
                            </h2>
                            <p className="mt-1 font-semibold text-primary-soft text-xs leading-4">
                                Rekomendasi resolusi 1920&times;1080px (JPG/WebP, maks. 3MB).
                            </p>
                        </div>

                        <div className="relative h-[180px] rounded-2xl overflow-hidden border border-surface-alt bg-primary-deep">
                            <img src={previewBg} alt="Foto latar lobi sekolah" className="w-full h-full object-cover" />
                            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-primary-deep/90 to-transparent flex items-end justify-between px-3.5 pb-3">
                                <span className="font-semibold text-background text-xs leading-4 truncate pr-2">
                                    {fileName}
                                </span>
                                <label
                                    htmlFor="banner_image_file"
                                    className="cursor-pointer px-3 py-1 rounded-full bg-accent hover:bg-accent-hover font-semibold text-primary-deep text-xs leading-4 shrink-0 transition-colors"
                                >
                                    + Tambah Foto
                                </label>
                            </div>
                            <input
                                id="banner_image_file"
                                type="file"
                                multiple
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                            {initialBannerImages
                                .filter((img) => data.existing_banner_images.includes(img.path))
                                .map((img, idx) => (
                                    <div
                                        key={img.path || idx}
                                        className="relative h-16 rounded-xl overflow-hidden border border-surface-alt group cursor-pointer"
                                        onClick={() => {
                                            setPreviewBg(img.url);
                                            setFileName(img.filename);
                                        }}
                                    >
                                        <img src={img.url} alt="" className="w-full h-full object-cover" />
                                        {data.existing_banner_images.length + newBannerPreviews.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={(ev) => {
                                                    ev.stopPropagation();
                                                    removeExistingBanner(img.path);
                                                }}
                                                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center opacity-90 hover:opacity-100 cursor-pointer"
                                                title="Hapus foto"
                                            >
                                                &times;
                                            </button>
                                        )}
                                    </div>
                                ))}

                            {newBannerPreviews.map((img, idx) => (
                                <div
                                    key={`new-${idx}`}
                                    className="relative h-16 rounded-xl overflow-hidden border-2 border-accent group cursor-pointer"
                                    onClick={() => {
                                        setPreviewBg(img.url);
                                        setFileName(img.filename);
                                    }}
                                >
                                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-accent text-primary-deep text-[9px] font-bold">
                                        Baru
                                    </span>
                                    <button
                                        type="button"
                                        onClick={(ev) => {
                                            ev.stopPropagation();
                                            removeNewBanner(idx);
                                        }}
                                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center opacity-90 hover:opacity-100 cursor-pointer"
                                        title="Hapus foto baru"
                                    >
                                        &times;
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center justify-between gap-3 pt-1">
                            <label
                                htmlFor="banner_interval"
                                className="text-[11px] font-semibold text-text-secondary"
                            >
                                Durasi ganti slide (detik)
                            </label>
                            <div className="flex items-center gap-1.5">
                                <input
                                    id="banner_interval"
                                    type="number"
                                    min="1"
                                    max="60"
                                    value={data.banner_interval}
                                    onChange={(e) => setData('banner_interval', e.target.value)}
                                    className="w-16 h-8 px-2 rounded-lg border border-surface-alt bg-background text-xs font-bold text-primary text-center focus:outline-none focus:border-primary"
                                />
                                <span className="text-[11px] text-text-secondary">detik</span>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pratinjau Tampilan Publik
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs leading-4">
                                Desktop 1440px
                            </span>
                        </div>

                        <div className="rounded-2xl overflow-hidden bg-primary-deep border border-primary/20">
                            <div className="relative p-5 min-h-[210px] flex flex-col justify-between">
                                <img src={previewBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(90deg, rgba(31, 49, 18, 0.96) 0%, rgba(52, 79, 31, 0.72) 100%)',
                                    }}
                                />

                                <div className="relative z-10 flex flex-col gap-1.5">
                                    <span className="text-[11px] font-semibold text-surface-alt/80">{data.eyebrow}</span>
                                    <h3 className="text-lg font-extrabold text-background leading-snug">
                                        {data.title}
                                        {data.title_highlight && (
                                            <span className="block text-accent">{data.title_highlight}</span>
                                        )}
                                    </h3>
                                    <p className="text-xs font-semibold text-accent">{data.slogan}</p>

                                    <div className="flex flex-wrap gap-2 pt-2">
                                        <span className="px-3 py-1 rounded-full bg-accent text-primary-deep text-[11px] font-bold">
                                            {data.cta_label}
                                        </span>
                                        <span className="px-3 py-1 rounded-full border border-background/40 text-background text-[11px] font-semibold">
                                            {data.secondary_cta_label}
                                        </span>
                                    </div>
                                </div>

                                <div className="relative z-10 flex items-center gap-6 pt-5 mt-4 border-t border-surface-alt/15">
                                    {data.hero_quick.map((stat, index) => (
                                        <div key={index}>
                                            <p className="text-sm font-extrabold text-background">
                                                <span>{stat.numeric_value || '0'}</span>
                                                <span>{stat.suffix}</span>
                                            </p>
                                            <p className="text-[10px] text-surface-alt/80">{stat.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-primary-sidebar border-t border-surface-alt/15 px-4 py-2 overflow-hidden">
                                <p className="text-[10px] font-bold tracking-wider text-surface-alt uppercase truncate">
                                    &bull; {cleanMarquee.length > 0 ? cleanMarquee.join('   •   ') : 'Belum ada teks berjalan'}
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </form>
        </AdminLayout>
    );
}
