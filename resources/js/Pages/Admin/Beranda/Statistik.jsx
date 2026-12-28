import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Statistik({
    sectionIndex = '02',
    eyebrow = 'Dalam Angka',
    title = 'Prestasi &',
    highlightedWord = 'Pencapaian',
    subtitle = '',
    sectionCards = [],
    heroQuickStats = [],
    autoSyncPrestasi = false,
    scrollAnimation = true,
    prestasiCount = 0,
}) {
    const { data, setData, put, processing, errors, reset } = useForm({
        section_index: sectionIndex,
        eyebrow,
        title,
        highlighted_word: highlightedWord,
        subtitle,
        section_cards: sectionCards,
        hero_quick: heroQuickStats,
        auto_sync_prestasi: autoSyncPrestasi,
        scroll_animation: scrollAnimation,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/admin/beranda/statistik', {
            preserveScroll: true,
        });
    };

    const updateSectionCard = (idx, field, value) => {
        const next = data.section_cards.map((card, i) =>
            i === idx ? { ...card, [field]: value } : card
        );
        setData('section_cards', next);
    };

    const updateHeroQuick = (idx, field, value) => {
        const next = data.hero_quick.map((quick, i) =>
            i === idx ? { ...quick, [field]: value } : quick
        );
        setData('hero_quick', next);
    };

    const firstError = Object.values(errors)[0];

    const topbarActions = (
        <>
            <button
                type="button"
                onClick={() => reset()}
                className="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-surface-alt hover:bg-surface-alt/50 font-bold text-primary-soft text-[13px] tracking-[1.04px] transition-colors"
            >
                Batal / Reset
            </button>
            <button
                type="submit"
                form="statistik-form"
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
            title="Statistik Sekolah (Dalam Angka)"
            breadcrumb="Admin Panel / Halaman Beranda / Statistik & Dalam Angka"
            pageTitle="Statistik Sekolah (Dalam Angka)"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="statistik-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Form Pengaturan (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Card 1: Judul & Sub-judul Bagian Dalam Angka */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Judul &amp; Sub-judul Bagian Dalam Angka
                            </h2>
                            <span className="px-3 py-1 rounded-full bg-surface-alt/70 font-semibold text-primary text-xs leading-4 shrink-0">
                                Section {data.section_index} &middot; Beranda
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
                                <label htmlFor="eyebrow" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Label Eyebrow
                                </label>
                                <input
                                    id="eyebrow"
                                    type="text"
                                    required
                                    value={data.eyebrow}
                                    onChange={(e) => setData('eyebrow', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="title" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Judul Utama
                                </label>
                                <input
                                    id="title"
                                    type="text"
                                    required
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="highlighted_word" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Kata Sorotan (Aksen #F4991A)
                                </label>
                                <input
                                    id="highlighted_word"
                                    type="text"
                                    value={data.highlighted_word}
                                    onChange={(e) => setData('highlighted_word', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="subtitle" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Deskripsi Samping Kanan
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

                    {/* Card 2: Data 4 Kartu Statistik Utama */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Data 4 Kartu Statistik Utama
                            </h2>
                            <span className="font-semibold text-primary-soft text-xs leading-4">
                                Tanda &lsquo;+&rsquo; otomatis berwarna emas (#F4991A)
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {data.section_cards.map((card, index) => (
                                <div key={index} className="rounded-2xl bg-background/60 border border-surface-alt p-4 flex flex-col gap-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shrink-0">
                                            <img
                                                src={`/images/admin/statistik/${card.icon_name || `card-${index + 1}.svg`}`}
                                                alt=""
                                                width={16}
                                                height={16}
                                                className="w-4 h-4"
                                            />
                                        </div>
                                        <span className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                            Kartu 0{index + 1}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-12 gap-2.5">
                                        <div className="col-span-8 flex flex-col gap-1">
                                            <label className="font-semibold text-primary-soft text-xs leading-4">Angka</label>
                                            <input
                                                type="number"
                                                min={0}
                                                required
                                                value={card.numeric_value}
                                                onChange={(e) => updateSectionCard(index, 'numeric_value', e.target.value)}
                                                className="h-[42px] px-3.5 rounded-[24px] bg-white border border-surface-alt focus:border-primary text-sm font-bold text-primary focus:outline-none"
                                            />
                                        </div>
                                        <div className="col-span-4 flex flex-col gap-1">
                                            <label className="font-semibold text-primary-soft text-xs leading-4">Simbol</label>
                                            <input
                                                type="text"
                                                maxLength={10}
                                                value={card.suffix}
                                                onChange={(e) => updateSectionCard(index, 'suffix', e.target.value)}
                                                className="h-[42px] px-3 rounded-[24px] bg-white border border-surface-alt focus:border-primary text-sm font-bold text-accent-dark text-center focus:outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="font-semibold text-primary-soft text-xs leading-4">Label Metrik</label>
                                        <input
                                            type="text"
                                            required
                                            value={card.label}
                                            onChange={(e) => updateSectionCard(index, 'label', e.target.value)}
                                            className="h-[42px] px-3.5 rounded-[24px] bg-white border border-surface-alt focus:border-primary text-[13px] font-semibold text-primary focus:outline-none"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Card 3: Angka Cepat di Hero Beranda */}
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
                                            onChange={(e) => updateHeroQuick(index, 'numeric_value', e.target.value)}
                                            className="col-span-8 h-[42px] px-3 rounded-[24px] bg-white border border-surface-alt focus:border-primary font-extrabold text-sm text-primary focus:outline-none"
                                        />
                                        <input
                                            type="text"
                                            maxLength={10}
                                            value={quick.suffix}
                                            onChange={(e) => updateHeroQuick(index, 'suffix', e.target.value)}
                                            className="col-span-4 h-[42px] px-2 rounded-[24px] bg-white border border-surface-alt focus:border-primary font-extrabold text-sm text-accent-dark text-center focus:outline-none"
                                        />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        value={quick.label}
                                        onChange={(e) => updateHeroQuick(index, 'label', e.target.value)}
                                        className="h-[38px] px-3.5 rounded-[24px] bg-white border border-surface-alt focus:border-primary text-xs font-semibold text-primary-soft focus:outline-none"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Pratinjau & Otomatisasi (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pratinjau Tampilan Gelap
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs leading-4">
                                Section {data.section_index}
                            </span>
                        </div>

                        <div className="rounded-2xl bg-primary-deep p-5 flex flex-col gap-4 border border-primary/30">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2 text-[11px] font-semibold text-accent">
                                    <span>{data.section_index}</span>
                                    <span className="text-surface-alt/40">&mdash;</span>
                                    <span className="text-surface-alt/80">{data.eyebrow}</span>
                                </div>
                                <h3 className="text-lg font-extrabold text-background leading-snug">
                                    <span>{data.title}</span>{' '}
                                    <span className="text-accent">{data.highlighted_word}</span>
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                {data.section_cards.map((card, index) => (
                                    <div key={index} className="rounded-2xl bg-primary/60 border border-surface-alt/10 p-3 text-center flex flex-col gap-0.5">
                                        <p className="text-base font-extrabold text-background leading-tight">
                                            <span>{card.numeric_value || '0'}</span>
                                            <span className="text-accent">{card.suffix}</span>
                                        </p>
                                        <p className="text-[10px] font-semibold text-surface-alt/85 leading-tight">
                                            {card.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div>
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Sumber Data &amp; Otomatisasi
                            </h2>
                            <p className="mt-1 font-semibold text-primary-soft text-xs leading-[18px]">
                                Hubungkan angka statistik dengan database modul kesiswaan atau isi manual.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">
                            <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                                <div className="flex flex-col gap-0.5">
                                    <span className="font-bold text-primary text-[13px] tracking-[0.5px] leading-[18px]">
                                        Hitung Otomatis Prestasi Siswa
                                    </span>
                                    <span className="font-normal text-primary-soft text-xs leading-4">
                                        Ambil total dari modul Prestasi Siswa (saat ini: {prestasiCount})
                                    </span>
                                </div>
                                <span className="relative inline-flex items-center shrink-0">
                                    <input
                                        type="checkbox"
                                        checked={data.auto_sync_prestasi}
                                        onChange={(e) => setData('auto_sync_prestasi', e.target.checked)}
                                        className="peer sr-only"
                                    />
                                    <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                    <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                                </span>
                            </label>

                            <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                                <div className="flex flex-col gap-0.5">
                                    <span className="font-bold text-primary text-[13px] tracking-[0.5px] leading-[18px]">
                                        Animasi Counter Saat Scroll
                                    </span>
                                    <span className="font-normal text-primary-soft text-xs leading-4">
                                        Angka menghitung naik saat pengunjung melihat bagian ini
                                    </span>
                                </div>
                                <span className="relative inline-flex items-center shrink-0">
                                    <input
                                        type="checkbox"
                                        checked={data.scroll_animation}
                                        onChange={(e) => setData('scroll_animation', e.target.checked)}
                                        className="peer sr-only"
                                    />
                                    <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                    <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                                </span>
                            </label>
                        </div>
                    </section>
                </div>
            </form>
        </AdminLayout>
    );
}
