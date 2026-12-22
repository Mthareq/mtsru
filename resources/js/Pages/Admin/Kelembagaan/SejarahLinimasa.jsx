import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function SejarahLinimasa({
    sectionIndex = '03',
    sectionTitle = 'Sejarah',
    headingTitle = '',
    subtitle = '',
    bannerImageUrl = '/images/admin/hero/lobby-default.png',
    bannerFilename = 'lobby-default.png',
    milestones = [],
}) {
    const [bannerPreview, setBannerPreview] = useState(bannerImageUrl);
    const [fileName, setFileName] = useState(bannerFilename);

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'PUT',
        section_index: sectionIndex,
        section_title: sectionTitle,
        heading_title: headingTitle,
        subtitle,
        milestones,
        banner_image_file: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/kelembagaan/sejarah', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        reset();
        setBannerPreview(bannerImageUrl);
        setFileName(bannerFilename);
    };

    const handleBannerChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setData('banner_image_file', file);
        setBannerPreview(URL.createObjectURL(file));
        setFileName(file.name);
    };

    const addMilestone = () => {
        setData('milestones', [...data.milestones, { year: '', phase_title: '', description: '' }]);
    };

    const updateMilestone = (idx, field, value) => {
        setData(
            'milestones',
            data.milestones.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
        );
    };

    const removeMilestone = (idx) => {
        if (data.milestones.length <= 1) return;
        setData(
            'milestones',
            data.milestones.filter((_, i) => i !== idx)
        );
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
                form="sejarah-linimasa-form"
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
            title="Sejarah & Linimasa Sekolah"
            breadcrumb="Admin Panel / Profil & Kelembagaan / Sejarah & Linimasa"
            pageTitle="Sejarah & Linimasa Sekolah"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="sejarah-linimasa-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Pengantar & Titik Tahun (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Judul Utama &amp; Pengantar Sejarah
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
                                    Label Bagian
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
                            <label htmlFor="heading_title" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Judul Utama Bagian (H2)
                            </label>
                            <input
                                id="heading_title"
                                type="text"
                                required
                                value={data.heading_title}
                                onChange={(e) => setData('heading_title', e.target.value)}
                                className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-bold text-primary focus:outline-none transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="subtitle" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Sub-judul Pengantar
                            </label>
                            <textarea
                                id="subtitle"
                                rows={2}
                                value={data.subtitle}
                                onChange={(e) => setData('subtitle', e.target.value)}
                                className="px-[17px] py-3 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary leading-[22px] focus:outline-none transition-colors resize-y"
                            />
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Titik Tahun &amp; Fase Perkembangan
                            </h2>
                            <p className="font-normal text-primary-soft text-xs leading-4">
                                Urutkan tonggak sejarah secara kronologis dari tahun paling awal.
                            </p>
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={addMilestone}
                                className="inline-flex items-center px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors"
                            >
                                + Tambah Tahun Sejarah
                            </button>
                        </div>

                        <div className="flex flex-col gap-4 pt-1">
                            {data.milestones.map((item, index) => (
                                <div key={index} className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex flex-col gap-3">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-2.5 flex-1 min-w-0">
                                            <img src="/images/admin/hero/drag.svg" alt="" width={16} height={16} className="w-4 h-4 shrink-0 opacity-60" />
                                            <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                                            <input
                                                type="text"
                                                required
                                                value={item.year}
                                                placeholder="Tahun"
                                                onChange={(e) => updateMilestone(index, 'year', e.target.value)}
                                                className="w-20 h-9 px-3 rounded-full bg-white border border-surface-alt focus:border-primary font-extrabold text-[13px] text-primary text-center focus:outline-none shrink-0"
                                            />
                                            <input
                                                type="text"
                                                required
                                                value={item.phase_title}
                                                placeholder="Judul fase perkembangan"
                                                onChange={(e) => updateMilestone(index, 'phase_title', e.target.value)}
                                                className="flex-1 min-w-0 h-9 px-3.5 rounded-full bg-white border border-surface-alt focus:border-primary font-bold text-[13px] text-accent-dark focus:outline-none"
                                            />
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => removeMilestone(index)}
                                            className="p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0"
                                            aria-label="Hapus tahun sejarah"
                                        >
                                            <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <textarea
                                        rows={2}
                                        required
                                        value={item.description}
                                        placeholder="Ceritakan tonggak sejarah pada tahun ini..."
                                        onChange={(e) => updateMilestone(index, 'description', e.target.value)}
                                        className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-surface-alt focus:border-primary text-xs font-normal text-primary-soft leading-[18px] focus:outline-none resize-y"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Foto Utama & Pratinjau Section 03 (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
                        <div>
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Foto Utama Kolom Kiri Sejarah
                            </h2>
                            <p className="mt-1 font-semibold text-primary-soft text-xs leading-4">
                                Rasio lanskap 16:11 (JPG/WebP, maks. 3MB).
                            </p>
                        </div>

                        <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-surface-alt bg-primary-deep">
                            <img src={bannerPreview} alt="Foto utama sejarah" className="w-full h-full object-cover" />
                            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-primary-deep/90 to-transparent flex items-end justify-between px-3.5 pb-3">
                                <span className="font-semibold text-background text-xs leading-4 truncate pr-2">
                                    {fileName}
                                </span>
                                <label
                                    htmlFor="banner_image_file"
                                    className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent hover:bg-accent-hover font-semibold text-primary-deep text-xs leading-4 shrink-0 transition-colors"
                                >
                                    <span>Ganti Foto</span>
                                </label>
                            </div>
                            <input
                                id="banner_image_file"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleBannerChange}
                                className="hidden"
                            />
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pratinjau Section {data.section_index}
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs leading-4">
                                Halaman Tentang
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background border border-surface-alt p-4 grid grid-cols-12 gap-4 items-start">
                            <div className="col-span-5 flex flex-col gap-2">
                                <p className="text-[10px] font-bold text-accent-dark">
                                    <span>{data.section_index}</span> &mdash; <span>{data.section_title}</span>
                                </p>
                                <h3 className="font-extrabold text-primary text-xs leading-snug">
                                    {data.heading_title}
                                </h3>
                                <p className="text-[10px] font-normal text-primary-soft leading-[15px]">
                                    {data.subtitle}
                                </p>
                                <div className="mt-1 aspect-[16/11] rounded-xl overflow-hidden border border-surface-alt bg-primary-deep">
                                    <img src={bannerPreview} alt="" className="w-full h-full object-cover" />
                                </div>
                            </div>

                            <div className="col-span-7 flex flex-col gap-2.5 border-l border-primary/15 pl-3">
                                {data.milestones.map((item, idx) => (
                                    <div key={idx} className="relative flex flex-col gap-0.5">
                                        <span className="absolute -left-[16px] top-1 w-2 h-2 rounded-full bg-primary" />
                                        <p className="text-[10px] leading-tight">
                                            <strong className="font-extrabold text-primary">{item.year}</strong>
                                            <span className="font-bold text-accent-dark ml-1">{item.phase_title}</span>
                                        </p>
                                        <p className="text-[9px] font-normal text-primary-soft leading-[13px] line-clamp-2">
                                            {item.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>
            </form>
        </AdminLayout>
    );
}
