import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function WidgetSosmed({
    igLogoUrl = '/images/logo-mtsru.png',
    igUsername = 'mtsriyadlululum',
    igDisplayName = 'MTS Riyadlul Ulum',
    igPostsCount = '1.168',
    igFollowersCount = '8.813',
    igFollowingCount = '71',
    igBio1 = '',
    igBio2 = '',
    igBioLink = '',
    igCtaLabel = '',
    igCtaUrl = '',
    showWidget = true,
    showStats = true,
    openNewTab = true,
    posts = [],
}) {
    const [logoPreview, setLogoPreview] = useState(igLogoUrl);
    const [posterPreviews, setPosterPreviews] = useState(() =>
        posts.map((p) => p.thumbnail_preview || '')
    );

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'PUT',
        ig_username: igUsername,
        ig_display_name: igDisplayName,
        ig_posts_count: igPostsCount,
        ig_followers_count: igFollowersCount,
        ig_following_count: igFollowingCount,
        ig_bio_1: igBio1,
        ig_bio_2: igBio2,
        ig_bio_link: igBioLink,
        ig_cta_label: igCtaLabel,
        ig_cta_url: igCtaUrl,
        ig_show_widget: showWidget,
        ig_show_stats: showStats,
        ig_open_new_tab: openNewTab,
        ig_logo_file: null,
        posts: posts.map((p) => ({
            caption: p.caption || '',
            post_url: p.post_url || '',
            existing_thumbnail: p.existing_thumbnail || '',
            remove_thumbnail: false,
        })),
        post_files: [null, null, null, null, null, null],
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/beranda/sosmed', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        reset();
        setLogoPreview(igLogoUrl);
        setPosterPreviews(posts.map((p) => p.thumbnail_preview || ''));
    };

    const handleLogoChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setData('ig_logo_file', file);
        setLogoPreview(URL.createObjectURL(file));
    };

    const updatePostField = (index, field, value) => {
        const next = data.posts.map((p, i) => (i === index ? { ...p, [field]: value } : p));
        setData('posts', next);
    };

    const handlePosterFileChange = (index, e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const nextFiles = data.post_files.map((f, i) => (i === index ? file : f));
        const nextPosts = data.posts.map((p, i) =>
            i === index ? { ...p, remove_thumbnail: false } : p
        );
        setData((prev) => ({
            ...prev,
            post_files: nextFiles,
            posts: nextPosts,
        }));

        const url = URL.createObjectURL(file);
        setPosterPreviews((prev) => prev.map((src, i) => (i === index ? url : src)));
    };

    const handleRemovePoster = (index) => {
        const nextFiles = data.post_files.map((f, i) => (i === index ? null : f));
        const nextPosts = data.posts.map((p, i) =>
            i === index ? { ...p, remove_thumbnail: true } : p
        );
        setData((prev) => ({
            ...prev,
            post_files: nextFiles,
            posts: nextPosts,
        }));
        setPosterPreviews((prev) => prev.map((src, i) => (i === index ? '' : src)));
    };

    const handleUploadNextPoster = () => {
        const emptyIndex = posterPreviews.findIndex((src) => !src);
        const targetIndex = emptyIndex !== -1 ? emptyIndex : 0;
        document.getElementById(`post_file_${targetIndex}`)?.click();
    };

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
                form="widget-sosmed-form"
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
            title="Pengaturan Widget Media Sosial"
            breadcrumb="Admin Panel / Halaman Beranda / Widget Media Sosial"
            pageTitle="Pengaturan Widget Media Sosial"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="widget-sosmed-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Informasi Akun & 6 Poster (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Card 1: Informasi Akun Resmi Sekolah */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Informasi Akun Resmi Sekolah
                            </h2>
                            <span className="px-3 py-1 rounded-full bg-surface-alt/70 font-semibold text-primary text-xs leading-4 shrink-0">
                                Instagram Feed
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-accent to-primary shrink-0">
                                    <div className="w-full h-full rounded-full bg-primary-deep p-1 overflow-hidden flex items-center justify-center">
                                        <img src={logoPreview} alt="Logo Profil Instagram" className="w-full h-full object-contain rounded-full" />
                                    </div>
                                </div>
                                <div className="flex flex-col gap-0.5">
                                    <span className="font-bold text-primary text-[13px] leading-[18px]">
                                        Logo Profil Instagram
                                    </span>
                                    <span className="font-normal text-primary-soft text-xs leading-4 max-w-[260px]">
                                        Rasio 1:1 (min. 320&times;320 px). Dibingkai cincin aksen emas pada widget beranda.
                                    </span>
                                </div>
                            </div>

                            <label
                                htmlFor="ig_logo_file"
                                className="inline-flex items-center gap-2 cursor-pointer h-9 px-4 rounded-full bg-white border border-surface-alt hover:bg-surface-alt/60 font-bold text-primary text-xs transition-colors"
                            >
                                <img src="/images/admin/sosmed/camera.svg" alt="" width={15} height={15} className="w-[15px] h-[15px]" />
                                <span>Ganti Logo Profil</span>
                            </label>
                            <input id="ig_logo_file" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleLogoChange} className="hidden" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ig_username" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Username / Handle Instagram
                                </label>
                                <div className="flex items-center h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus-within:border-primary focus-within:bg-white transition-colors">
                                    <span className="text-sm font-bold text-primary-soft mr-1">@</span>
                                    <input
                                        id="ig_username"
                                        type="text"
                                        required
                                        value={data.ig_username}
                                        onChange={(e) => setData('ig_username', e.target.value)}
                                        className="w-full bg-transparent text-sm font-normal text-primary focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ig_display_name" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Nama Tampilan Profil
                                </label>
                                <input
                                    id="ig_display_name"
                                    type="text"
                                    required
                                    value={data.ig_display_name}
                                    onChange={(e) => setData('ig_display_name', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ig_posts_count" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Jumlah Posts
                                </label>
                                <input
                                    id="ig_posts_count"
                                    type="text"
                                    value={data.ig_posts_count}
                                    onChange={(e) => setData('ig_posts_count', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ig_followers_count" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Jumlah Followers
                                </label>
                                <input
                                    id="ig_followers_count"
                                    type="text"
                                    value={data.ig_followers_count}
                                    onChange={(e) => setData('ig_followers_count', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ig_following_count" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Jumlah Following
                                </label>
                                <input
                                    id="ig_following_count"
                                    type="text"
                                    value={data.ig_following_count}
                                    onChange={(e) => setData('ig_following_count', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ig_bio_1" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Bio Baris 1
                                </label>
                                <input
                                    id="ig_bio_1"
                                    type="text"
                                    value={data.ig_bio_1}
                                    onChange={(e) => setData('ig_bio_1', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ig_bio_2" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Bio Baris 2
                                </label>
                                <input
                                    id="ig_bio_2"
                                    type="text"
                                    value={data.ig_bio_2}
                                    onChange={(e) => setData('ig_bio_2', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ig_bio_link" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Teks Tautan Bio
                                </label>
                                <input
                                    id="ig_bio_link"
                                    type="text"
                                    value={data.ig_bio_link}
                                    onChange={(e) => setData('ig_bio_link', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-semibold text-accent-dark focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ig_cta_label" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Tombol CTA Bawah Kartu
                                </label>
                                <input
                                    id="ig_cta_label"
                                    type="text"
                                    value={data.ig_cta_label}
                                    onChange={(e) => setData('ig_cta_label', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="ig_cta_url" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Tautan Tombol CTA (Link Instagram)
                            </label>
                            <div className="flex items-center gap-2.5 h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus-within:border-primary focus-within:bg-white transition-colors">
                                <img src="/images/admin/sosmed/link.svg" alt="" width={15} height={15} className="w-[15px] h-[15px] shrink-0 opacity-75" />
                                <input
                                    id="ig_cta_url"
                                    type="url"
                                    value={data.ig_cta_url}
                                    onChange={(e) => setData('ig_cta_url', e.target.value)}
                                    placeholder="https://instagram.com/mtsriyadlululum"
                                    className="w-full bg-transparent text-sm font-normal text-primary focus:outline-none"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Card 2: Daftar 6 Poster / Postingan Pilihan */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Daftar 6 Poster / Postingan Pilihan
                            </h2>
                            <p className="font-normal text-primary-soft text-xs leading-4">
                                Urutan #1&ndash;#6 tampil berjajar pada galeri Instagram di beranda sekolah.
                            </p>
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={handleUploadNextPoster}
                                className="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors"
                            >
                                <img src="/images/admin/sosmed/upload.svg" alt="" width={15} height={15} className="w-[15px] h-[15px]" />
                                <span>Unggah Poster Baru</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                            {data.posts.map((postItem, index) => {
                                const thumbSrc = posterPreviews[index];
                                return (
                                    <div key={index} className="rounded-2xl bg-background/70 border border-surface-alt p-2.5 flex flex-col gap-2.5">
                                        <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-alt/70">
                                            {thumbSrc && (
                                                <img src={thumbSrc} alt="" className="w-full h-full object-cover" />
                                            )}

                                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-primary-deep/80 font-bold text-background text-[10px]">
                                                #{index + 1}
                                            </span>

                                            <div className="absolute top-2 right-2 flex items-center gap-1">
                                                <label
                                                    htmlFor={`post_file_${index}`}
                                                    title="Ganti poster"
                                                    className="cursor-pointer w-6 h-6 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm"
                                                >
                                                    <img src="/images/admin/sosmed/swap.svg" alt="Ganti" width={12} height={12} className="w-3 h-3" />
                                                </label>
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemovePoster(index)}
                                                    title="Hapus poster"
                                                    className="w-6 h-6 rounded-full bg-white/90 hover:bg-red-50 flex items-center justify-center shadow-sm"
                                                >
                                                    <img src="/images/admin/sosmed/trash.svg" alt="Hapus" width={12} height={12} className="w-3 h-3" />
                                                </button>
                                            </div>

                                            <input
                                                id={`post_file_${index}`}
                                                type="file"
                                                accept="image/jpeg,image/png,image/webp"
                                                onChange={(e) => handlePosterFileChange(index, e)}
                                                className="hidden"
                                            />
                                        </div>

                                        <input
                                            type="text"
                                            value={postItem.caption}
                                            onChange={(e) => updatePostField(index, 'caption', e.target.value)}
                                            placeholder="Judul / caption singkat"
                                            className="h-8 px-3 rounded-xl bg-white border border-surface-alt focus:border-primary text-[11px] font-semibold text-primary focus:outline-none"
                                        />

                                        <div className="flex items-center gap-1.5 h-8 px-2.5 rounded-xl bg-white border border-surface-alt focus-within:border-primary">
                                            <img src="/images/admin/sosmed/link.svg" alt="" width={12} height={12} className="w-3 h-3 shrink-0 opacity-70" />
                                            <input
                                                type="text"
                                                value={postItem.post_url}
                                                onChange={(e) => updatePostField(index, 'post_url', e.target.value)}
                                                placeholder="https://instagram.com/p/..."
                                                className="w-full bg-transparent text-[11px] font-normal text-primary-soft focus:outline-none"
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Pratinjau & Opsi Visibilitas (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pratinjau Kartu Instagram
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs leading-4">
                                Beranda
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background border border-surface-alt p-5 flex flex-col gap-4">
                            <div className="rounded-2xl bg-white border border-surface-alt p-4 flex flex-col gap-3">
                                <div className="flex items-start gap-3">
                                    <div className="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-accent to-primary shrink-0">
                                        <div className="w-full h-full rounded-full bg-primary-deep p-0.5 overflow-hidden flex items-center justify-center">
                                            <img src={logoPreview} alt="" className="w-full h-full object-contain rounded-full" />
                                        </div>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="font-bold text-text-main text-xs truncate">{data.ig_username}</span>
                                            <span className="px-2.5 py-0.5 rounded-full bg-primary font-semibold text-background text-[10px] shrink-0">
                                                Ikuti
                                            </span>
                                        </div>

                                        {data.ig_show_stats && (
                                            <p className="mt-1 text-[10px] text-primary-soft">
                                                <strong className="text-text-main">{data.ig_posts_count}</strong> posts &middot;{' '}
                                                <strong className="text-text-main">{data.ig_followers_count}</strong> followers &middot;{' '}
                                                <strong className="text-text-main">{data.ig_following_count}</strong> following
                                            </p>
                                        )}

                                        <div className="mt-1.5 flex flex-col gap-0.5 text-[10px] leading-tight">
                                            <span className="font-bold text-text-main">{data.ig_display_name}</span>
                                            <span className="text-primary-soft">{data.ig_bio_1}</span>
                                            <span className="text-primary-soft">{data.ig_bio_2}</span>
                                            <span className="font-semibold text-accent-dark">{data.ig_bio_link}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-surface-alt pt-2.5 flex items-center justify-center gap-6 text-[10px] font-bold tracking-wider">
                                    <span className="inline-flex items-center gap-1 text-primary">
                                        <img src="/images/admin/sosmed/tab-posts.svg" alt="" width={11} height={11} className="w-2.5 h-2.5" />
                                        <span>POSTS</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-primary-soft/60">
                                        <img src="/images/admin/sosmed/tab-reels.svg" alt="" width={11} height={11} className="w-2.5 h-2.5" />
                                        <span>REELS</span>
                                    </span>
                                </div>

                                <div className="grid grid-cols-6 gap-1.5">
                                    {posterPreviews.map((src, index) => (
                                        <div key={index} className="aspect-square rounded-lg bg-background border border-surface-alt overflow-hidden">
                                            {src && <img src={src} alt="" className="w-full h-full object-cover" />}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="text-center">
                                <a
                                    href={data.ig_cta_url || '#'}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary hover:bg-primary-hover transition-colors font-bold text-background text-xs"
                                >
                                    <span>{data.ig_cta_label}</span>
                                    <img src="/images/admin/sosmed/external.svg" alt="" width={13} height={13} className="w-3 h-3" />
                                </a>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
                        <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px] pb-1">
                            Opsi Visibilitas &amp; Tautan
                        </h2>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px] leading-[18px]">
                                    Tampilkan Widget di Beranda
                                </span>
                                <span className="font-normal text-primary-soft text-xs leading-4">
                                    Munculkan kartu Instagram sebelum Footer
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.ig_show_widget}
                                    onChange={(e) => setData('ig_show_widget', e.target.checked)}
                                    className="peer sr-only"
                                />
                                <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                            </span>
                        </label>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px] leading-[18px]">
                                    Tampilkan Angka Statistik
                                </span>
                                <span className="font-normal text-primary-soft text-xs leading-4">
                                    Perlihatkan jumlah posts, followers &amp; following
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.ig_show_stats}
                                    onChange={(e) => setData('ig_show_stats', e.target.checked)}
                                    className="peer sr-only"
                                />
                                <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                            </span>
                        </label>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px] leading-[18px]">
                                    Buka Postingan di Tab Baru
                                </span>
                                <span className="font-normal text-primary-soft text-xs leading-4">
                                    Arahkan klik gambar langsung ke aplikasi Instagram
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.ig_open_new_tab}
                                    onChange={(e) => setData('ig_open_new_tab', e.target.checked)}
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
