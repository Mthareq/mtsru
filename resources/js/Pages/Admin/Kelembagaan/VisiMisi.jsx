import { useMemo, useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function VisiMisi({
    sectionIndex = '01',
    sectionTitle = 'Visi Sekolah',
    visionText = '',
    highlightedWords = [],
    heroBannerImageUrl = '/images/admin/hero/lobby-default.png',
    heroBannerFilename = 'lobby-default.png',
    heroBannerFit = 'cover',
    heroBannerPosX = 50,
    heroBannerPosY = 50,
    heroBannerScale = 100,
    bannerImageUrl = '/images/admin/hero/lobby-default.png',
    bannerFilename = 'lobby-default.png',
    bannerFit = 'cover',
    bannerPosX = 50,
    bannerPosY = 50,
    bannerScale = 100,
    missionHeading = '',
    missionSubheading = '',
    missions = [],
}) {
    const [heroBannerPreview, setHeroBannerPreview] = useState(heroBannerImageUrl);
    const [heroFileName, setHeroFileName] = useState(heroBannerFilename);
    const [bannerPreview, setBannerPreview] = useState(bannerImageUrl);
    const [fileName, setFileName] = useState(bannerFilename);
    const [pendingBanner, setPendingBanner] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'PUT',
        section_index: sectionIndex,
        section_title: sectionTitle,
        vision_text: visionText,
        highlighted_words: highlightedWords,
        mission_heading: missionHeading,
        mission_subheading: missionSubheading,
        missions,
        hero_banner_image_file: null,
        hero_banner_fit: heroBannerFit || 'cover',
        hero_banner_pos_x: Number(heroBannerPosX ?? 50),
        hero_banner_pos_y: Number(heroBannerPosY ?? 50),
        hero_banner_scale: Number(heroBannerScale ?? 100),
        banner_image_file: null,
        banner_fit: bannerFit || 'cover',
        banner_pos_x: Number(bannerPosX ?? 50),
        banner_pos_y: Number(bannerPosY ?? 50),
        banner_scale: Number(bannerScale ?? 100),
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/kelembagaan/visi-misi', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        reset();
        setHeroBannerPreview(heroBannerImageUrl);
        setHeroFileName(heroBannerFilename);
        setBannerPreview(bannerImageUrl);
        setFileName(bannerFilename);
    };

    const handleBannerChange = (target, e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const previewUrl = URL.createObjectURL(file);
        const isHero = target === 'hero';
        setPendingBanner({
            target,
            file,
            previewUrl,
            fileName: file.name,
            fit: isHero ? data.hero_banner_fit : data.banner_fit,
            posX: isHero ? data.hero_banner_pos_x : data.banner_pos_x,
            posY: isHero ? data.hero_banner_pos_y : data.banner_pos_y,
            scale: isHero ? data.hero_banner_scale : data.banner_scale,
        });
        e.target.value = '';
    };

    const openPositionModalForCurrent = (target) => {
        const isHero = target === 'hero';
        setPendingBanner({
            target,
            file: isHero ? data.hero_banner_image_file : data.banner_image_file,
            previewUrl: isHero ? heroBannerPreview : bannerPreview,
            fileName: isHero ? heroFileName : fileName,
            fit: isHero ? data.hero_banner_fit : data.banner_fit,
            posX: isHero ? data.hero_banner_pos_x : data.banner_pos_x,
            posY: isHero ? data.hero_banner_pos_y : data.banner_pos_y,
            scale: isHero ? data.hero_banner_scale : data.banner_scale,
        });
    };

    const applyPendingBanner = () => {
        if (!pendingBanner) return;
        if (pendingBanner.target === 'hero') {
            setData((prev) => ({
                ...prev,
                ...(pendingBanner.file ? { hero_banner_image_file: pendingBanner.file } : {}),
                hero_banner_fit: pendingBanner.fit,
                hero_banner_pos_x: pendingBanner.posX,
                hero_banner_pos_y: pendingBanner.posY,
                hero_banner_scale: pendingBanner.scale,
            }));
            setHeroBannerPreview(pendingBanner.previewUrl);
            setHeroFileName(pendingBanner.fileName);
        } else {
            setData((prev) => ({
                ...prev,
                ...(pendingBanner.file ? { banner_image_file: pendingBanner.file } : {}),
                banner_fit: pendingBanner.fit,
                banner_pos_x: pendingBanner.posX,
                banner_pos_y: pendingBanner.posY,
                banner_scale: pendingBanner.scale,
            }));
            setBannerPreview(pendingBanner.previewUrl);
            setFileName(pendingBanner.fileName);
        }
        setPendingBanner(null);
    };

    const addHighlightWord = () => {
        const word = window.prompt('Masukkan frasa dari kalimat visi yang ingin disorot emas:');
        if (!word || !word.trim()) return;
        setData('highlighted_words', [...data.highlighted_words, word.trim()]);
    };

    const removeHighlightWord = (idx) => {
        setData(
            'highlighted_words',
            data.highlighted_words.filter((_, i) => i !== idx)
        );
    };

    const addMission = () => {
        setData('missions', [...data.missions, '']);
    };

    const updateMission = (idx, value) => {
        setData(
            'missions',
            data.missions.map((m, i) => (i === idx ? value : m))
        );
    };

    const removeMission = (idx) => {
        if (data.missions.length <= 1) return;
        setData(
            'missions',
            data.missions.filter((_, i) => i !== idx)
        );
    };

    const visionParts = useMemo(() => {
        const words = data.highlighted_words.map((w) => w.trim()).filter(Boolean);
        if (!words.length || !data.vision_text) {
            return [{ text: data.vision_text, highlighted: false }];
        }
        const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
        return data.vision_text.split(regex).map((part) => ({
            text: part,
            highlighted: words.some((w) => w.toLowerCase() === part.toLowerCase()),
        }));
    }, [data.vision_text, data.highlighted_words]);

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
                form="visi-misi-form"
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
            title="Visi & Misi Sekolah"
            breadcrumb="Admin Panel / Profil & Kelembagaan / Visi & Misi Sekolah"
            pageTitle="Visi & Misi Sekolah"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="visi-misi-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Visi & Daftar Misi (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Teks Visi Utama &amp; Sorotan Frasa
                            </h2>
                            <span className="px-3 py-1 rounded-full bg-surface-alt/70 font-semibold text-primary text-xs leading-4 shrink-0">
                                Halaman Tentang &middot; {data.section_index}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                            <div className="sm:col-span-4 flex flex-col gap-1.5">
                                <label htmlFor="section_index" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Nomor Indeks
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
                            <label htmlFor="vision_text" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Kalimat Visi Sekolah Lengkap
                            </label>
                            <textarea
                                id="vision_text"
                                rows={3}
                                required
                                value={data.vision_text}
                                onChange={(e) => setData('vision_text', e.target.value)}
                                className="px-[17px] py-3 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary leading-[22px] focus:outline-none transition-colors resize-y"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Frasa yang Disorot Warna Emas (#F4991A)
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
                                            aria-label="Hapus sorotan"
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
                                    + Tambah Sorotan
                                </button>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                    Daftar Misi Sekolah ({data.missions.length} Poin)
                                </h2>
                                <p className="mt-1 font-normal text-primary-soft text-xs leading-4">
                                    Atur poin misi yang tampil sebagai kartu di halaman Tentang Kami.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={addMission}
                                className="inline-flex items-center px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors shrink-0"
                            >
                                + Tambah Poin Misi
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="mission_heading" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Judul Bagian Misi (H2)
                                </label>
                                <input
                                    id="mission_heading"
                                    type="text"
                                    required
                                    value={data.mission_heading}
                                    onChange={(e) => setData('mission_heading', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="mission_subheading" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Sub-judul Kanan
                                </label>
                                <input
                                    id="mission_subheading"
                                    type="text"
                                    value={data.mission_subheading}
                                    onChange={(e) => setData('mission_subheading', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            {data.missions.map((missionText, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 px-4 py-3 rounded-2xl bg-background/80 border border-surface-alt"
                                >
                                    <div className="flex items-center gap-2 pt-1 shrink-0">
                                        <img src="/images/admin/hero/drag.svg" alt="" width={16} height={16} className="w-4 h-4 opacity-60" />
                                        <span className="font-extrabold text-accent text-xs w-5">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </div>

                                    <textarea
                                        rows={2}
                                        required
                                        placeholder="Tulis poin misi madrasah..."
                                        value={missionText}
                                        onChange={(e) => updateMission(index, e.target.value)}
                                        className="flex-1 bg-transparent text-[13px] font-medium text-primary leading-[19px] focus:outline-none resize-none"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => removeMission(index)}
                                        className="p-1 rounded-lg hover:bg-red-50 transition-colors shrink-0 mt-0.5"
                                        aria-label="Hapus poin misi"
                                    >
                                        <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Foto Hero, Foto Visi & Pratinjau Halaman Tentang (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    {/* Card: Foto Banner Hero Tentang Kami */}
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
                        <div>
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Foto Banner Hero Tentang Kami
                            </h2>
                            <p className="mt-1 font-semibold text-primary-soft text-xs leading-4">
                                Foto utama di bagian atas halaman Tentang Kami.
                            </p>
                        </div>

                        <div className="relative h-[180px] rounded-2xl overflow-hidden border border-surface-alt bg-primary-deep">
                            <img
                                src={heroBannerPreview}
                                alt="Foto banner hero tentang kami"
                                className="w-full h-full transition-transform duration-150"
                                style={{
                                    objectFit: data.hero_banner_fit,
                                    objectPosition: `${data.hero_banner_pos_x}% ${data.hero_banner_pos_y}%`,
                                    transform: `scale(${data.hero_banner_scale / 100})`,
                                    transformOrigin: `${data.hero_banner_pos_x}% ${data.hero_banner_pos_y}%`,
                                }}
                            />
                            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-primary-deep/90 to-transparent flex items-end justify-between px-3.5 pb-3 gap-2">
                                <span className="font-semibold text-background text-xs leading-4 truncate">
                                    {heroFileName}
                                </span>
                                <div className="flex items-center gap-1.5 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => openPositionModalForCurrent('hero')}
                                        className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 font-semibold text-white text-xs leading-4 transition-colors cursor-pointer"
                                    >
                                        Atur Posisi
                                    </button>
                                    <label
                                        htmlFor="hero_banner_image_file"
                                        className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent hover:bg-accent-hover font-semibold text-primary-deep text-xs leading-4 transition-colors"
                                    >
                                        <span>Ganti Foto</span>
                                    </label>
                                </div>
                            </div>
                            <input
                                id="hero_banner_image_file"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => handleBannerChange('hero', e)}
                                className="hidden"
                            />
                        </div>
                    </section>

                    {/* Card: Foto Dekoratif Sisi Kanan Banner Visi */}
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
                        <div>
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Foto Dekoratif Banner Visi (01)
                            </h2>
                            <p className="mt-1 font-semibold text-primary-soft text-xs leading-4">
                                Menyatu dengan gradien hijau hutan (#1D2E11) di kartu Visi Sekolah.
                            </p>
                        </div>

                        <div className="relative h-[180px] rounded-2xl overflow-hidden border border-surface-alt bg-primary-deep">
                            <img
                                src={bannerPreview}
                                alt="Foto dekoratif banner"
                                className="w-full h-full transition-transform duration-150"
                                style={{
                                    objectFit: data.banner_fit,
                                    objectPosition: `${data.banner_pos_x}% ${data.banner_pos_y}%`,
                                    transform: `scale(${data.banner_scale / 100})`,
                                    transformOrigin: `${data.banner_pos_x}% ${data.banner_pos_y}%`,
                                }}
                            />
                            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-primary-deep/90 to-transparent flex items-end justify-between px-3.5 pb-3 gap-2">
                                <span className="font-semibold text-background text-xs leading-4 truncate">
                                    {fileName}
                                </span>
                                <div className="flex items-center gap-1.5 shrink-0">
                                    <button
                                        type="button"
                                        onClick={() => openPositionModalForCurrent('visi')}
                                        className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 font-semibold text-white text-xs leading-4 transition-colors cursor-pointer"
                                    >
                                        Atur Posisi
                                    </button>
                                    <label
                                        htmlFor="banner_image_file"
                                        className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent hover:bg-accent-hover font-semibold text-primary-deep text-xs leading-4 transition-colors"
                                    >
                                        <span>Ganti Foto</span>
                                    </label>
                                </div>
                            </div>
                            <input
                                id="banner_image_file"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => handleBannerChange('visi', e)}
                                className="hidden"
                            />
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pratinjau Halaman Tentang
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs leading-4">
                                Section 01 &amp; 02
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background border border-surface-alt p-4 flex flex-col gap-4">
                            <div className="rounded-2xl bg-primary-forest p-4 flex flex-col gap-2">
                                <p className="text-[10px] font-bold text-accent">
                                    <span>{data.section_index}</span> &nbsp;{' '}
                                    <span className="text-surface-alt/80">{data.section_title}</span>
                                </p>
                                <p className="font-bold text-background text-xs leading-[18px]">
                                    {visionParts.map((part, idx) =>
                                        part.highlighted ? (
                                            <span key={idx} className="text-accent">{part.text}</span>
                                        ) : (
                                            <span key={idx}>{part.text}</span>
                                        )
                                    )}
                                </p>
                            </div>

                            <div className="flex flex-col gap-2.5">
                                <h3 className="font-extrabold text-primary text-xs">
                                    {data.mission_heading}
                                </h3>

                                <div className="grid grid-cols-2 gap-2">
                                    {data.missions.map((item, idx) => (
                                        <div key={idx} className="rounded-xl bg-white border border-surface-alt p-2.5 flex items-start gap-2">
                                            <span className="font-extrabold text-accent text-[10px] shrink-0">
                                                {String(idx + 1).padStart(2, '0')}
                                            </span>
                                            <p className="font-medium text-primary text-[10px] leading-tight line-clamp-3">
                                                {item}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </form>

            {/* Modal Penyesuaian Posisi & Ukuran Foto */}
            {pendingBanner && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4">
                    <div className="bg-white border border-surface-alt rounded-2xl w-full max-w-2xl p-6 shadow-xl flex flex-col gap-5">
                        <div className="flex items-center justify-between border-b border-surface-alt pb-3">
                            <div>
                                <h3 className="font-bold text-primary text-base">
                                    Sesuaikan Posisi &amp; Ukuran Foto Banner
                                </h3>
                                <p className="text-xs text-primary-soft truncate max-w-md">
                                    {pendingBanner.fileName}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setPendingBanner(null)}
                                className="text-primary-soft hover:text-primary font-bold text-xl leading-none cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>

                        {/* Live Banner Preview */}
                        <div className="relative h-60 rounded-2xl overflow-hidden bg-primary-deep border border-surface-alt">
                            <img
                                src={pendingBanner.previewUrl}
                                alt="Pratinjau posisi banner"
                                className="w-full h-full transition-transform duration-100"
                                style={{
                                    objectFit: pendingBanner.fit,
                                    objectPosition: `${pendingBanner.posX}% ${pendingBanner.posY}%`,
                                    transform: `scale(${pendingBanner.scale / 100})`,
                                    transformOrigin: `${pendingBanner.posX}% ${pendingBanner.posY}%`,
                                }}
                            />
                            <div
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                    background:
                                        'linear-gradient(90deg, rgba(29, 46, 17, 0.96) 0%, rgba(29, 46, 17, 0.85) 38%, rgba(44, 68, 25, 0.35) 70%, rgba(44, 68, 25, 0.08) 100%)',
                                }}
                            />
                            <div className="absolute inset-y-0 left-0 p-6 flex flex-col justify-center max-w-xs pointer-events-none">
                                <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
                                    Pratinjau Area Teks
                                </span>
                                <p className="mt-1 font-extrabold text-white text-base leading-snug">
                                    Area kiri tertutup gradasi hijau hutan, foto utama tampil di kanan.
                                </p>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex flex-col gap-3.5">
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setPendingBanner((prev) => ({ ...prev, fit: 'cover' }))
                                        }
                                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                                            pendingBanner.fit === 'cover'
                                                ? 'bg-primary text-background'
                                                : 'bg-white border border-surface-alt text-primary'
                                        }`}
                                    >
                                        Penuh (Cover)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setPendingBanner((prev) => ({ ...prev, fit: 'contain' }))
                                        }
                                        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                                            pendingBanner.fit === 'contain'
                                                ? 'bg-primary text-background'
                                                : 'bg-white border border-surface-alt text-primary'
                                        }`}
                                    >
                                        Utuh (Contain)
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setPendingBanner((prev) => ({
                                            ...prev,
                                            fit: 'cover',
                                            posX: 50,
                                            posY: 50,
                                            scale: 100,
                                        }))
                                    }
                                    className="text-xs font-bold text-accent-dark hover:underline cursor-pointer"
                                >
                                    Reset Posisi
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <label className="flex flex-col gap-1">
                                    <span className="flex justify-between text-xs font-semibold text-primary-soft">
                                        <span>Geser Kiri-Kanan</span>
                                        <span className="text-primary font-bold">{pendingBanner.posX}%</span>
                                    </span>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={pendingBanner.posX}
                                        onChange={(e) =>
                                            setPendingBanner((prev) => ({
                                                ...prev,
                                                posX: Number(e.target.value),
                                            }))
                                        }
                                        className="w-full accent-primary cursor-pointer"
                                    />
                                </label>

                                <label className="flex flex-col gap-1">
                                    <span className="flex justify-between text-xs font-semibold text-primary-soft">
                                        <span>Geser Atas-Bawah</span>
                                        <span className="text-primary font-bold">{pendingBanner.posY}%</span>
                                    </span>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={pendingBanner.posY}
                                        onChange={(e) =>
                                            setPendingBanner((prev) => ({
                                                ...prev,
                                                posY: Number(e.target.value),
                                            }))
                                        }
                                        className="w-full accent-primary cursor-pointer"
                                    />
                                </label>

                                <label className="flex flex-col gap-1">
                                    <span className="flex justify-between text-xs font-semibold text-primary-soft">
                                        <span>Zoom / Skala</span>
                                        <span className="text-primary font-bold">{pendingBanner.scale}%</span>
                                    </span>
                                    <input
                                        type="range"
                                        min="100"
                                        max="160"
                                        value={pendingBanner.scale}
                                        onChange={(e) =>
                                            setPendingBanner((prev) => ({
                                                ...prev,
                                                scale: Number(e.target.value),
                                            }))
                                        }
                                        className="w-full accent-primary cursor-pointer"
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-2.5 pt-1">
                            <button
                                type="button"
                                onClick={() => setPendingBanner(null)}
                                className="h-10 px-5 rounded-full bg-white border border-surface-alt hover:border-primary text-xs font-bold text-primary cursor-pointer"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={applyPendingBanner}
                                className="h-10 px-6 rounded-full bg-primary hover:bg-primary-hover text-background text-xs font-bold cursor-pointer"
                            >
                                Terapkan Posisi Foto
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
