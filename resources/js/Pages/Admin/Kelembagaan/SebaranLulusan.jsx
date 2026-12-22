import { useMemo } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

const CATEGORIES = ['Negeri', 'Swasta', 'Luar Negeri', 'Lainnya'];

function formatPct(val, total) {
    const pct = total > 0 ? (val / total) * 100 : 0;
    return pct.toFixed(1).replace('.', ',');
}

export default function SebaranLulusan({
    academicYear = '2024–2025',
    headingTitle = 'Ke mana lulusan kami melanjutkan.',
    totalGraduates = 221,
    negeriCount = 17,
    swastaCount = 161,
    abroadCount = 2,
    otherCount = 41,
    schools = [],
    highlightTop = true,
    autoPercent = true,
}) {
    const { data, setData, put, processing, errors, reset } = useForm({
        academic_year: academicYear,
        heading_title: headingTitle,
        total_graduates: totalGraduates,
        negeri_count: negeriCount,
        swasta_count: swastaCount,
        abroad_count: abroadCount,
        other_count: otherCount,
        schools,
        highlight_top: highlightTop,
        auto_percent: autoPercent,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/admin/kelembagaan/sebaran', {
            preserveScroll: true,
        });
    };

    const addSchool = () => {
        setData('schools', [
            ...data.schools,
            { school_name: '', category: 'Negeri', student_count: 0 },
        ]);
    };

    const updateSchool = (idx, field, value) => {
        setData(
            'schools',
            data.schools.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
        );
    };

    const removeSchool = (idx) => {
        if (data.schools.length <= 1) return;
        setData(
            'schools',
            data.schools.filter((_, i) => i !== idx)
        );
    };

    const totalVal = Math.max(1, parseInt(data.total_graduates || 1, 10) || 1);
    const negeriVal = Math.max(0, parseInt(data.negeri_count || 0, 10) || 0);
    const swastaVal = Math.max(0, parseInt(data.swasta_count || 0, 10) || 0);
    const abroadVal = Math.max(0, parseInt(data.abroad_count || 0, 10) || 0);
    const otherVal = Math.max(0, parseInt(data.other_count || 0, 10) || 0);

    const donutGradient = useMemo(() => {
        const sumCat = Math.max(1, negeriVal + swastaVal + abroadVal + otherVal);
        const p1 = (swastaVal / sumCat) * 100;
        const p2 = p1 + (negeriVal / sumCat) * 100;
        const p3 = p2 + (otherVal / sumCat) * 100;
        return `conic-gradient(#F4991A 0% ${p1.toFixed(1)}%, #6B8E4E ${p1.toFixed(1)}% ${p2.toFixed(1)}%, #F2EAD3 ${p2.toFixed(1)}% ${p3.toFixed(1)}%, #344F1F ${p3.toFixed(1)}% 100%)`;
    }, [negeriVal, swastaVal, abroadVal, otherVal]);

    const topSchool = useMemo(() => {
        let best = { name: '-', count: 0 };
        data.schools.forEach((s) => {
            const c = Math.max(0, parseInt(s.student_count || 0, 10) || 0);
            if (c >= best.count) {
                best = { name: (s.school_name || '').trim() || '-', count: c };
            }
        });
        return best;
    }, [data.schools]);

    const topPct = formatPct(topSchool.count, totalVal);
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
                form="sebaran-lulusan-form"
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
            title="Data Sebaran Lulusan"
            breadcrumb="Admin Panel / Profil & Kelembagaan / Data Sebaran Lulusan"
            pageTitle="Data Sebaran Lulusan"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="sebaran-lulusan-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Ringkasan Kategori & Tabel Sekolah Tujuan (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Ringkasan Kategori Tujuan Lulusan
                            </h2>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-alt/70 font-semibold text-primary text-xs">
                                <span>Tahun Ajaran</span>
                                <input
                                    type="text"
                                    required
                                    value={data.academic_year}
                                    onChange={(e) => setData('academic_year', e.target.value)}
                                    className="w-20 bg-transparent font-bold text-primary focus:outline-none text-center"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                            <div className="sm:col-span-8 flex flex-col gap-1.5">
                                <label htmlFor="heading_title" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Judul Bagian (H2)
                                </label>
                                <input
                                    id="heading_title"
                                    type="text"
                                    required
                                    value={data.heading_title}
                                    onChange={(e) => setData('heading_title', e.target.value)}
                                    className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                                />
                            </div>

                            <div className="sm:col-span-4 flex flex-col gap-1.5">
                                <label htmlFor="total_graduates" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Total Lulusan Angkatan
                                </label>
                                <div className="flex items-center h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus-within:border-primary focus-within:bg-white transition-colors">
                                    <input
                                        id="total_graduates"
                                        type="number"
                                        min={1}
                                        required
                                        value={data.total_graduates}
                                        onChange={(e) => setData('total_graduates', e.target.value)}
                                        className="w-full bg-transparent text-sm font-bold text-primary focus:outline-none"
                                    />
                                    <span className="text-xs font-semibold text-primary-soft ml-1 shrink-0">Siswa</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="rounded-2xl bg-background/70 border border-surface-alt p-3.5 flex flex-col gap-2">
                                <label htmlFor="negeri_count" className="font-semibold text-primary-soft text-xs leading-4">
                                    SMA / MA Negeri
                                </label>
                                <input
                                    id="negeri_count"
                                    type="number"
                                    min={0}
                                    required
                                    value={data.negeri_count}
                                    onChange={(e) => setData('negeri_count', e.target.value)}
                                    className="h-10 px-3.5 rounded-[20px] bg-white border border-surface-alt focus:border-primary font-extrabold text-base text-primary focus:outline-none"
                                />
                                <span className="font-semibold text-primary-soft text-[11px]">
                                    {formatPct(negeriVal, totalVal)}% dari total
                                </span>
                            </div>

                            <div className="rounded-2xl bg-background/70 border border-surface-alt p-3.5 flex flex-col gap-2">
                                <label htmlFor="swasta_count" className="font-semibold text-primary-soft text-xs leading-4">
                                    SMA / MA Swasta
                                </label>
                                <input
                                    id="swasta_count"
                                    type="number"
                                    min={0}
                                    required
                                    value={data.swasta_count}
                                    onChange={(e) => setData('swasta_count', e.target.value)}
                                    className="h-10 px-3.5 rounded-[20px] bg-white border border-surface-alt focus:border-primary font-extrabold text-base text-primary focus:outline-none"
                                />
                                <span className="font-semibold text-primary-soft text-[11px]">
                                    {formatPct(swastaVal, totalVal)}% dari total
                                </span>
                            </div>

                            <div className="rounded-2xl bg-background/70 border border-surface-alt p-3.5 flex flex-col gap-2">
                                <label htmlFor="abroad_count" className="font-semibold text-primary-soft text-xs leading-4">
                                    Luar Negeri
                                </label>
                                <input
                                    id="abroad_count"
                                    type="number"
                                    min={0}
                                    required
                                    value={data.abroad_count}
                                    onChange={(e) => setData('abroad_count', e.target.value)}
                                    className="h-10 px-3.5 rounded-[20px] bg-white border border-surface-alt focus:border-primary font-extrabold text-base text-primary focus:outline-none"
                                />
                                <span className="font-semibold text-primary-soft text-[11px]">
                                    {formatPct(abroadVal, totalVal)}% dari total
                                </span>
                            </div>

                            <div className="rounded-2xl bg-background/70 border border-surface-alt p-3.5 flex flex-col gap-2">
                                <label htmlFor="other_count" className="font-semibold text-primary-soft text-xs leading-4">
                                    Sekolah Lainnya
                                </label>
                                <input
                                    id="other_count"
                                    type="number"
                                    min={0}
                                    required
                                    value={data.other_count}
                                    onChange={(e) => setData('other_count', e.target.value)}
                                    className="h-10 px-3.5 rounded-[20px] bg-white border border-surface-alt focus:border-primary font-extrabold text-base text-primary focus:outline-none"
                                />
                                <span className="font-semibold text-primary-soft text-[11px]">
                                    {formatPct(otherVal, totalVal)}% dari total
                                </span>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Rincian Sekolah Tujuan Lulusan
                            </h2>
                            <p className="font-normal text-primary-soft text-xs leading-4">
                                Persentase dihitung otomatis dari total <span>{totalVal}</span> lulusan dan disinkronkan ke grafik donat.
                            </p>
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={addSchool}
                                className="inline-flex items-center px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors"
                            >
                                + Tambah Sekolah
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-surface-alt">
                                        <th className="py-3 pr-2 font-semibold text-primary-soft text-[11px] tracking-[0.6px] uppercase">RANK</th>
                                        <th className="py-3 px-2 font-semibold text-primary-soft text-[11px] tracking-[0.6px] uppercase">NAMA SEKOLAH TUJUAN</th>
                                        <th className="py-3 px-2 font-semibold text-primary-soft text-[11px] tracking-[0.6px] uppercase">KATEGORI</th>
                                        <th className="py-3 px-2 font-semibold text-primary-soft text-[11px] tracking-[0.6px] uppercase">JUMLAH</th>
                                        <th className="py-3 px-2 font-semibold text-primary-soft text-[11px] tracking-[0.6px] uppercase">PERSEN</th>
                                        <th className="py-3 pl-2 font-semibold text-primary-soft text-[11px] tracking-[0.6px] uppercase text-right">AKSI</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-surface-alt">
                                    {data.schools.map((school, index) => {
                                        const count = Math.max(0, parseInt(school.student_count || 0, 10) || 0);
                                        const rankBadgeClass =
                                            index === 0
                                                ? 'bg-primary text-background'
                                                : index === 1
                                                ? 'bg-accent text-primary-deep'
                                                : 'bg-surface-alt text-primary';

                                        return (
                                            <tr key={index}>
                                                <td className="py-3 pr-2">
                                                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full font-bold text-xs ${rankBadgeClass}`}>
                                                        {index + 1}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-2">
                                                    <input
                                                        type="text"
                                                        required
                                                        value={school.school_name}
                                                        placeholder="Nama sekolah tujuan"
                                                        onChange={(e) => updateSchool(index, 'school_name', e.target.value)}
                                                        className="w-full min-w-[150px] bg-transparent font-bold text-primary text-[13px] focus:outline-none focus:bg-background px-2 py-1 rounded-lg"
                                                    />
                                                </td>
                                                <td className="py-3 px-2">
                                                    <select
                                                        value={school.category}
                                                        onChange={(e) => updateSchool(index, 'category', e.target.value)}
                                                        className="h-8 px-2.5 rounded-full bg-surface-alt/70 font-semibold text-primary text-xs focus:outline-none"
                                                    >
                                                        {CATEGORIES.map((cat) => (
                                                            <option key={cat} value={cat}>{cat}</option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td className="py-3 px-2">
                                                    <input
                                                        type="number"
                                                        min={0}
                                                        required
                                                        value={school.student_count}
                                                        onChange={(e) => updateSchool(index, 'student_count', e.target.value)}
                                                        className="w-16 h-8 px-2.5 rounded-full bg-background border border-surface-alt focus:border-primary font-bold text-xs text-primary text-center focus:outline-none"
                                                    />
                                                </td>
                                                <td className="py-3 px-2 font-bold text-primary text-xs whitespace-nowrap">
                                                    <span>{formatPct(count, totalVal)}%</span>
                                                </td>
                                                <td className="py-3 pl-2 text-right whitespace-nowrap">
                                                    <button
                                                        type="button"
                                                        onClick={() => removeSchool(index)}
                                                        className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                                                        aria-label="Hapus sekolah"
                                                    >
                                                        <img src="/images/admin/hero/trash.svg" alt="" width={15} height={15} className="w-[15px] h-[15px]" />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Pratinjau Section 04 & Opsi Grafik (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pratinjau Section 04
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs leading-4">
                                Halaman Tentang
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background border border-surface-alt p-4 flex flex-col gap-3">
                            {data.highlight_top && (
                                <div className="rounded-2xl bg-primary p-4 flex items-center justify-between gap-3">
                                    <div className="flex flex-col gap-0.5 min-w-0">
                                        <span className="text-[10px] font-semibold text-surface-alt/80">
                                            Tujuan terbanyak
                                        </span>
                                        <p className="font-bold text-background text-xs leading-snug truncate">
                                            {topSchool.name} &middot; {topSchool.count} dari {totalVal} lulusan
                                        </p>
                                    </div>
                                    <span className="font-extrabold text-accent text-xl shrink-0">
                                        {topPct}%
                                    </span>
                                </div>
                            )}

                            <div className="rounded-2xl bg-primary-deep p-5 flex flex-col items-center gap-4">
                                <span className="px-3 py-1 rounded-full bg-primary/80 font-semibold text-surface-alt text-[10px]">
                                    Tahun Ajaran {data.academic_year}
                                </span>

                                <div className="relative w-28 h-28 flex items-center justify-center">
                                    <div className="w-28 h-28 rounded-full" style={{ background: donutGradient }} />
                                    <div className="absolute w-[74px] h-[74px] rounded-full bg-primary-deep flex flex-col items-center justify-center text-center">
                                        <span className="font-extrabold text-background text-sm leading-tight">
                                            {topPct}%
                                        </span>
                                        <span className="text-[9px] font-semibold text-surface-alt/80">
                                            Teratas
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2 w-full">
                                    <div className="rounded-xl bg-primary/50 border border-surface-alt/10 px-3 py-2">
                                        <p className="font-extrabold text-accent text-xs">{negeriVal}</p>
                                        <p className="text-[10px] font-semibold text-surface-alt/85">SMA / MA Negeri</p>
                                    </div>
                                    <div className="rounded-xl bg-primary/50 border border-surface-alt/10 px-3 py-2">
                                        <p className="font-extrabold text-accent text-xs">{swastaVal}</p>
                                        <p className="text-[10px] font-semibold text-surface-alt/85">SMA / MA Swasta</p>
                                    </div>
                                    <div className="rounded-xl bg-primary/50 border border-surface-alt/10 px-3 py-2">
                                        <p className="font-extrabold text-accent text-xs">{abroadVal}</p>
                                        <p className="text-[10px] font-semibold text-surface-alt/85">Luar Negeri</p>
                                    </div>
                                    <div className="rounded-xl bg-primary/50 border border-surface-alt/10 px-3 py-2">
                                        <p className="font-extrabold text-accent text-xs">{otherVal}</p>
                                        <p className="text-[10px] font-semibold text-surface-alt/85">Lainnya</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
                        <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px] pb-1">
                            Opsi Grafik &amp; Otomatisasi
                        </h2>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px] leading-[18px]">
                                    Sorot Otomatis Tujuan Terbanyak
                                </span>
                                <span className="font-normal text-primary-soft text-xs leading-4">
                                    Tampilkan peringkat #1 pada banner sorotan hijau atas
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.highlight_top}
                                    onChange={(e) => setData('highlight_top', e.target.checked)}
                                    className="peer sr-only"
                                />
                                <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                            </span>
                        </label>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px] leading-[18px]">
                                    Hitung Persentase Otomatis
                                </span>
                                <span className="font-normal text-primary-soft text-xs leading-4">
                                    Bagi jumlah siswa sekolah dengan total lulusan angkatan
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.auto_percent}
                                    onChange={(e) => setData('auto_percent', e.target.checked)}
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
