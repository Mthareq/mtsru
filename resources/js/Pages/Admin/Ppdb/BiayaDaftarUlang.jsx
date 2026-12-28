import React from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function BiayaDaftarUlang({
    tracks = [],
    selectedTrack = null,
    fees = [],
    daftarUlang = [],
    waNumber = '',
    email = '',
    website = '',
    contactNote = '',
    disclaimer = '',
    syncFee = true,
    waDirect = true,
}) {
    const { data, setData, put, processing, errors } = useForm({
        track_id: selectedTrack?.id ?? '',
        fees: Array.isArray(fees)
            ? fees.map((f) => ({
                fee_component: f.fee_component ?? '',
                amount_text: f.amount_text ?? '',
            }))
            : [],
        daftar_ulang: Array.isArray(daftarUlang) ? daftarUlang : [],
        wa_number: waNumber ?? '',
        email: email ?? '',
        website: website ?? '',
        contact_note: contactNote ?? '',
        disclaimer: disclaimer ?? '',
        sync_fee: Boolean(syncFee),
        wa_direct: Boolean(waDirect),
    });

    const querySuffix = selectedTrack?.id ? `?jalur=${selectedTrack.id}` : '';

    const formatWaLink = (number) => {
        const digits = String(number || '').replace(/\D/g, '');
        if (!digits) return '';
        const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
        return `https://wa.me/${normalized}`;
    };
    const waLink = formatWaLink(data.wa_number);

    const tabs = [
        { label: 'Jadwal & Linimasa', href: `/admin/ppdb/jadwal${querySuffix}`, active: false },
        { label: 'Syarat & Cara Daftar', href: `/admin/ppdb/syarat${querySuffix}`, active: false },
        { label: 'Materi & Ketentuan Tes', href: `/admin/ppdb/materi${querySuffix}`, active: false },
        { label: 'Biaya & Daftar Ulang', href: `/admin/ppdb/biaya${querySuffix}`, active: true },
    ];

    const handleTrackChange = (e) => {
        router.get('/admin/ppdb/biaya', { jalur: e.target.value });
    };

    // Fees handlers (allow deleting all down to 0)
    const addFee = () =>
        setData('fees', [...data.fees, { fee_component: '', amount_text: '' }]);
    const updateFee = (index, field, value) => {
        const next = [...data.fees];
        next[index] = { ...next[index], [field]: value };
        setData('fees', next);
    };
    const removeFee = (index) => {
        setData(
            'fees',
            data.fees.filter((_, i) => i !== index)
        );
    };

    // Daftar ulang handlers (allow deleting all down to 0)
    const addDaftarUlang = () => setData('daftar_ulang', [...data.daftar_ulang, '']);
    const updateDaftarUlang = (index, value) => {
        const next = [...data.daftar_ulang];
        next[index] = value;
        setData('daftar_ulang', next);
    };
    const removeDaftarUlang = (index) => {
        setData(
            'daftar_ulang',
            data.daftar_ulang.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/admin/ppdb/biaya', {
            preserveScroll: true,
        });
    };

    const topbarActions = (
        <div className="flex flex-wrap items-center gap-3">
            {tracks.length > 0 && (
                <select
                    value={selectedTrack?.id ?? ''}
                    onChange={handleTrackChange}
                    className="h-10 rounded-full border border-primary/15 bg-white px-4 text-xs font-semibold text-primary focus:outline-none focus:border-accent"
                >
                    {tracks.map((track) => (
                        <option key={track.id} value={track.id}>
                            {track.sub_label}
                        </option>
                    ))}
                </select>
            )}
            <button
                type="submit"
                form="biaya-daftar-ulang-form"
                disabled={processing}
                className="inline-flex items-center gap-2 h-10 rounded-full bg-primary hover:bg-primary-hover text-background px-5 text-[13px] font-bold tracking-[1.04px] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)] cursor-pointer disabled:opacity-60"
            >
                <img src="/images/admin/hero/save.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
                <span>{processing ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
        </div>
    );

    return (
        <AdminLayout
            title="Biaya & Daftar Ulang PSB"
            breadcrumb="Admin Panel / Penerimaan (PSB) / Jadwal, Biaya & Syarat / Biaya & Daftar Ulang"
            pageTitle="Biaya & Daftar Ulang PSB"
            topbarActions={topbarActions}
        >

            {/* Sub-Tab Navigation */}
            <div className="flex flex-wrap items-center gap-2.5 mb-7">
                {tabs.map((tab) => (
                    <Link
                        key={tab.label}
                        href={tab.href}
                        className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all border ${tab.active
                                ? 'bg-primary text-white border-primary shadow-sm'
                                : 'bg-white text-text-main border-primary/15 hover:border-primary/40 hover:text-primary'
                            }`}
                    >
                        {tab.label}
                    </Link>
                ))}
            </div>

            {Object.keys(errors).length > 0 && (
                <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-xs text-red-700">
                    <p className="font-bold mb-1">Terdapat kesalahan input:</p>
                    <ul className="list-disc pl-4 space-y-0.5">
                        {Object.values(errors).map((err, idx) => (
                            <li key={idx}>{err}</li>
                        ))}
                    </ul>
                </div>
            )}

            <form id="biaya-daftar-ulang-form" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
                    {/* Left Column */}
                    <div className="xl:col-span-7 space-y-6">
                        {/* Card 1: Rincian Biaya */}
                        <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                                <div>
                                    <h2 className="text-base font-extrabold text-primary">
                                        Rincian Komponen Biaya PSB
                                    </h2>
                                    <p className="text-xs text-text-secondary mt-0.5">
                                        Komponen biaya pendaftaran dan daftar ulang. Dapat dikosongkan seluruhnya.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={addFee}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors shrink-0 cursor-pointer"
                                >
                                    <span>+ Tambah Komponen</span>
                                </button>
                            </div>

                            {data.fees.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-primary/20 bg-surface-alt/40 px-4 py-6 text-center text-xs text-text-secondary">
                                    Belum ada komponen biaya. Klik &ldquo;Tambah Komponen&rdquo; atau biarkan kosong untuk menyembunyikan tabel biaya.
                                </div>
                            ) : (
                                <div className="space-y-2.5">
                                    {data.fees.map((fee, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 rounded-2xl border border-primary/10 bg-surface-alt/40 p-3"
                                        >
                                            <input
                                                type="text"
                                                value={fee.fee_component}
                                                onChange={(e) =>
                                                    updateFee(index, 'fee_component', e.target.value)
                                                }
                                                placeholder="Nama Komponen Biaya"
                                                className="flex-1 rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs font-semibold text-text-main focus:outline-none focus:border-accent"
                                            />
                                            <input
                                                type="text"
                                                value={fee.amount_text}
                                                onChange={(e) =>
                                                    updateFee(index, 'amount_text', e.target.value)
                                                }
                                                placeholder="Nominal / Keterangan"
                                                className="sm:w-44 rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs font-bold text-primary focus:outline-none focus:border-accent"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeFee(index)}
                                                title="Hapus Komponen"
                                                className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer self-end sm:self-center shrink-0"
                                            >
                                                <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Card 2: Ketentuan Daftar Ulang */}
                        <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                                <div>
                                    <h2 className="text-base font-extrabold text-primary">
                                        Ketentuan Daftar Ulang
                                    </h2>
                                    <p className="text-xs text-text-secondary mt-0.5">
                                        Aturan dan syarat daftar ulang bagi peserta yang dinyatakan lulus.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={addDaftarUlang}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors shrink-0 cursor-pointer"
                                >
                                    <span>+ Tambah Ketentuan</span>
                                </button>
                            </div>

                            {data.daftar_ulang.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-primary/20 bg-surface-alt/40 px-4 py-6 text-center text-xs text-text-secondary">
                                    Belum ada ketentuan daftar ulang.
                                </div>
                            ) : (
                                <div className="space-y-2.5">
                                    {data.daftar_ulang.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-2.5 rounded-2xl border border-primary/10 bg-surface-alt/40 px-3.5 py-2.5"
                                        >
                                            <span className="w-6 h-6 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                                                {index + 1}
                                            </span>
                                            <input
                                                type="text"
                                                value={item}
                                                onChange={(e) =>
                                                    updateDaftarUlang(index, e.target.value)
                                                }
                                                placeholder="Tulis ketentuan daftar ulang..."
                                                className="w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs text-text-main focus:outline-none focus:border-accent"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeDaftarUlang(index)}
                                                title="Hapus"
                                                className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                                            >
                                                <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Card 3: Kontak Panitia & Disclaimer */}
                        <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm space-y-4">
                            <div>
                                <h2 className="text-base font-extrabold text-primary">
                                    Kontak Panitia & Disclaimer
                                </h2>
                                <p className="text-xs text-text-secondary mt-0.5">
                                    Informasi layanan panitia PSB dan catatan kaki resmi.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                                <div>
                                    <label htmlFor="wa_number" className="block text-[11px] font-semibold text-text-secondary mb-1">
                                        Nomor WhatsApp Panitia PSB
                                    </label>
                                    <input
                                        id="wa_number"
                                        type="text"
                                        value={data.wa_number}
                                        onChange={(e) => setData('wa_number', e.target.value)}
                                        placeholder="Contoh: 0813 9968 9600"
                                        className="w-full rounded-xl border border-primary/15 bg-surface-alt/40 px-3.5 py-2 text-xs font-semibold text-text-main focus:outline-none focus:border-accent"
                                    />
                                    <p className="mt-1 text-[10px] text-text-secondary leading-relaxed">
                                        Nomor ini otomatis jadi tautan klik langsung:{' '}
                                        {waLink ? (
                                            <a
                                                href={waLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-semibold text-primary underline break-all"
                                            >
                                                {waLink}
                                            </a>
                                        ) : (
                                            <span className="italic">isi nomor terlebih dahulu</span>
                                        )}
                                    </p>
                                </div>
                                <div>
                                    <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                        Email Panitia
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="w-full rounded-xl border border-primary/15 bg-surface-alt/40 px-3.5 py-2 text-xs font-semibold text-text-main focus:outline-none focus:border-accent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                        Website PSB
                                    </label>
                                    <input
                                        type="text"
                                        value={data.website}
                                        onChange={(e) => setData('website', e.target.value)}
                                        className="w-full rounded-xl border border-primary/15 bg-surface-alt/40 px-3.5 py-2 text-xs font-semibold text-text-main focus:outline-none focus:border-accent"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                    Catatan Jam Layanan Kontak
                                </label>
                                <input
                                    type="text"
                                    value={data.contact_note}
                                    onChange={(e) => setData('contact_note', e.target.value)}
                                    className="w-full rounded-xl border border-primary/15 bg-surface-alt/40 px-3.5 py-2 text-xs text-text-main focus:outline-none focus:border-accent"
                                />
                            </div>

                            <div>
                                <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                    Teks Disclaimer Resmi
                                </label>
                                <textarea
                                    rows={3}
                                    value={data.disclaimer}
                                    onChange={(e) => setData('disclaimer', e.target.value)}
                                    className="w-full rounded-2xl border border-primary/15 bg-surface-alt/40 px-3.5 py-2.5 text-xs text-text-main focus:outline-none focus:border-accent"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Preview & Automation */}
                    <div className="xl:col-span-5 space-y-6 xl:sticky xl:top-24">
                        <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm space-y-4">
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-sm font-extrabold text-primary">
                                        Pratinjau Bagian Bawah PSB
                                    </h3>
                                    <p className="text-[11px] text-text-secondary">
                                        {selectedTrack?.sub_label ?? 'Jalur Aktif'}
                                    </p>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-primary-deep text-background text-[10px] font-bold">
                                    Live Preview
                                </span>
                            </div>

                            {data.fees.length > 0 && (
                                <div
                                    id="preview-fees-card"
                                    className="rounded-2xl border border-primary/10 bg-surface-alt/50 p-4"
                                >
                                    <h4 className="text-xs font-extrabold text-primary mb-2.5">
                                        Rincian Biaya PSB
                                    </h4>
                                    <div className="divide-y divide-primary/10">
                                        {data.fees.map((fee, idx) => (
                                            <div
                                                key={idx}
                                                className="py-2 flex items-center justify-between gap-3 text-xs"
                                            >
                                                <span className="text-text-main">
                                                    {fee.fee_component || 'Komponen'}
                                                </span>
                                                <span className="font-extrabold text-primary shrink-0">
                                                    {fee.amount_text || '-'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {data.daftar_ulang.length > 0 && (
                                <div
                                    id="preview-du-card"
                                    className="rounded-2xl border border-primary/10 bg-surface-alt/50 p-4"
                                >
                                    <h4 className="text-xs font-extrabold text-primary mb-2.5">
                                        Ketentuan Daftar Ulang
                                    </h4>
                                    <ul className="space-y-1.5 text-xs text-text-main">
                                        {data.daftar_ulang.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                                <span>{item || '—'}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {data.fees.length === 0 && data.daftar_ulang.length === 0 && (
                                <div className="rounded-2xl border border-dashed border-primary/20 bg-surface-alt/50 p-4 text-center text-xs text-text-secondary">
                                    Tabel biaya & daftar ulang dikosongkan sehingga tidak ditampilkan di pratinjau.
                                </div>
                            )}

                            {/* Contact Preview */}
                            <div className="rounded-2xl bg-primary-deep text-white p-4 space-y-1.5">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-accent">
                                    Kontak Panitia PSB
                                </p>
                                <p className="text-xs font-bold">
                                    WhatsApp:{' '}
                                    {data.wa_direct && waLink ? (
                                        <a
                                            href={waLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline hover:text-accent"
                                        >
                                            {data.wa_number}
                                        </a>
                                    ) : (
                                        data.wa_number || '-'
                                    )}
                                    {data.wa_direct && (
                                        <span className="ml-2 inline-block rounded-full bg-accent/20 text-accent px-2 py-0.5 text-[10px]">
                                            Direct WA
                                        </span>
                                    )}
                                </p>
                                <p className="text-[11px] text-white/80">
                                    Email: {data.email || '-'} · Web: {data.website || '-'}
                                </p>
                                {data.contact_note && (
                                    <p className="text-[11px] text-white/70 pt-1">
                                        {data.contact_note}
                                    </p>
                                )}
                            </div>

                            {data.disclaimer && (
                                <div className="rounded-2xl border border-primary/10 bg-surface-alt/40 px-4 py-3 text-[11px] text-text-secondary italic">
                                    {data.disclaimer}
                                </div>
                            )}
                        </div>

                        {/* Otomatisasi Tampilan Biaya */}
                        <div className="bg-white rounded-[28px] border border-primary/10 p-6 shadow-sm space-y-4">
                            <h3 className="text-sm font-extrabold text-primary">
                                Otomatisasi Tampilan Biaya
                            </h3>

                            <label className="flex items-center justify-between gap-3 cursor-pointer">
                                <div>
                                    <p className="text-xs font-bold text-text-main">
                                        Sinkronkan Ringkasan Biaya
                                    </p>
                                    <p className="text-[11px] text-text-secondary">
                                        Selaraskan tampilan biaya pada kartu ringkasan jalur.
                                    </p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={data.sync_fee}
                                    onChange={(e) => setData('sync_fee', e.target.checked)}
                                    className="w-4 h-4 accent-primary rounded"
                                />
                            </label>

                            <label className="flex items-center justify-between gap-3 cursor-pointer pt-3 border-t border-primary/10">
                                <div>
                                    <p className="text-xs font-bold text-text-main">
                                        Tautan Langsung WhatsApp
                                    </p>
                                    <p className="text-[11px] text-text-secondary">
                                        Aktifkan tombol klik langsung ke WhatsApp panitia PSB.
                                    </p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={data.wa_direct}
                                    onChange={(e) => setData('wa_direct', e.target.checked)}
                                    className="w-4 h-4 accent-primary rounded"
                                />
                            </label>
                        </div>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}
