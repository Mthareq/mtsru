import React from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function JadwalLinimasa({
    tracks = [],
    selectedTrack = null,
    cards = [],
    schedules = [],
    highlightOngoing = true,
    showVenue = true,
}) {
    const { data, setData, put, processing, errors } = useForm({
        track_id: selectedTrack?.id ?? '',
        cards: Array.isArray(cards)
            ? cards.map((c) => ({
                label: c.label ?? '',
                value_text: c.value_text ?? '',
            }))
            : [],
        schedules: schedules.length
            ? schedules.map((s) => ({
                date_label: s.date_label ?? '',
                event_title: s.event_title ?? '',
                venue_detail: s.venue_detail ?? '',
            }))
            : [{ date_label: '', event_title: '', venue_detail: '' }],
        highlight_ongoing: Boolean(highlightOngoing),
        show_venue: Boolean(showVenue),
    });

    const querySuffix = selectedTrack?.id ? `?jalur=${selectedTrack.id}` : '';

    const tabs = [
        { label: 'Jadwal & Linimasa', href: `/admin/ppdb/jadwal${querySuffix}`, active: true },
        { label: 'Syarat & Cara Daftar', href: `/admin/ppdb/syarat${querySuffix}`, active: false },
        { label: 'Materi & Ketentuan Tes', href: `/admin/ppdb/materi${querySuffix}`, active: false },
        { label: 'Biaya & Daftar Ulang', href: `/admin/ppdb/biaya${querySuffix}`, active: false },
    ];

    const handleTrackChange = (e) => {
        router.get('/admin/ppdb/jadwal', { jalur: e.target.value });
    };

    const handleCardChange = (index, field, value) => {
        const next = [...data.cards];
        next[index] = { ...next[index], [field]: value };
        setData('cards', next);
    };

    const addCard = () => {
        setData('cards', [...data.cards, { label: '', value_text: '' }]);
    };

    const removeCard = (index) => {
        setData(
            'cards',
            data.cards.filter((_, i) => i !== index)
        );
    };

    const handleScheduleChange = (index, field, value) => {
        const next = [...data.schedules];
        next[index] = { ...next[index], [field]: value };
        setData('schedules', next);
    };

    const addSchedule = () => {
        setData('schedules', [
            ...data.schedules,
            { date_label: '', event_title: '', venue_detail: '' },
        ]);
    };

    const removeSchedule = (index) => {
        if (data.schedules.length <= 1) return;
        setData(
            'schedules',
            data.schedules.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/admin/ppdb/jadwal', {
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
                form="jadwal-linimasa-form"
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
            title="Jadwal & Linimasa PSB"
            breadcrumb="Admin Panel / Penerimaan (PSB) / Jadwal, Biaya & Syarat / Jadwal & Linimasa"
            pageTitle="Jadwal & Linimasa PSB"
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

            <form id="jadwal-linimasa-form" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
                    {/* Left Column */}
                    <div className="xl:col-span-7 space-y-6">
                        {/* Card 1: Kartu Ringkasan Jadwal */}
                        <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                                <div>
                                    <h2 className="text-base font-extrabold text-primary">
                                        Kartu Ringkasan Jadwal (Header Timeline)
                                    </h2>
                                    <p className="text-xs text-text-secondary mt-0.5">
                                        Kartu ringkasan gelap di bagian atas linimasa pendaftaran.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={addCard}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors shrink-0 cursor-pointer"
                                >
                                    <span>+ Tambah Kartu</span>
                                </button>
                            </div>

                            {data.cards.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-primary/20 bg-surface-alt/40 px-4 py-6 text-center text-xs text-text-secondary">
                                    Belum ada kartu ringkasan. Klik &ldquo;+ Tambah Kartu&rdquo; atau biarkan kosong untuk menyembunyikan grid kartu ringkasan.
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {data.cards.map((card, index) => (
                                        <div
                                            key={index}
                                            className="rounded-2xl border border-primary/10 bg-surface-alt/50 p-4 space-y-3"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-accent-dark">
                                                    Kartu #{index + 1}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeCard(index)}
                                                    title="Hapus kartu"
                                                    aria-label="Hapus kartu"
                                                    className="p-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                                                >
                                                    <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <div>
                                                <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                                    Label Kartu
                                                </label>
                                                <input
                                                    type="text"
                                                    value={card.label}
                                                    onChange={(e) =>
                                                        handleCardChange(index, 'label', e.target.value)
                                                    }
                                                    placeholder="Contoh: PENDAFTARAN ONLINE"
                                                    className="w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs font-semibold text-text-main focus:outline-none focus:border-accent"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                                    Nilai / Tanggal
                                                </label>
                                                <input
                                                    type="text"
                                                    value={card.value_text}
                                                    onChange={(e) =>
                                                        handleCardChange(index, 'value_text', e.target.value)
                                                    }
                                                    placeholder="Contoh: 18 Mei–29 Juni 2027"
                                                    className="w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs font-bold text-primary focus:outline-none focus:border-accent"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Card 2: Timeline Items */}
                        <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                                <div>
                                    <h2 className="text-base font-extrabold text-primary">
                                        Linimasa Detail & Lokasi (Timeline Items)
                                    </h2>
                                    <p className="text-xs text-text-secondary mt-0.5">
                                        Daftar tahapan kegiatan, tanggal, dan keterangan lokasi pelaksanaan.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={addSchedule}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors shrink-0 cursor-pointer"
                                >
                                    <span>+ Tambah Tahap</span>
                                </button>
                            </div>

                            <div className="space-y-3.5">
                                {data.schedules.map((item, index) => (
                                    <div
                                        key={index}
                                        className="rounded-2xl border border-primary/10 bg-surface-alt/40 p-4 space-y-3"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-primary">
                                                <span className="w-5 h-5 rounded-full bg-primary text-white inline-flex items-center justify-center text-[10px]">
                                                    {index + 1}
                                                </span>
                                                Tahap Linimasa
                                            </span>
                                            {data.schedules.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeSchedule(index)}
                                                    title="Hapus"
                                                    aria-label="Hapus tahap"
                                                    className="p-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                                                >
                                                    <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                                    Tanggal / Rentang Waktu
                                                </label>
                                                <input
                                                    type="text"
                                                    value={item.date_label}
                                                    onChange={(e) =>
                                                        handleScheduleChange(
                                                            index,
                                                            'date_label',
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Contoh: 18 Mei–29 Juni 2027"
                                                    className="w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs font-semibold text-text-main focus:outline-none focus:border-accent"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                                    Judul Tahapan
                                                </label>
                                                <input
                                                    type="text"
                                                    value={item.event_title}
                                                    onChange={(e) =>
                                                        handleScheduleChange(
                                                            index,
                                                            'event_title',
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Contoh: Pendaftaran Online"
                                                    className="w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs font-bold text-primary focus:outline-none focus:border-accent"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                                Lokasi / Keterangan Tambahan (Opsional)
                                            </label>
                                            <input
                                                type="text"
                                                value={item.venue_detail}
                                                onChange={(e) =>
                                                    handleScheduleChange(
                                                        index,
                                                        'venue_detail',
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Contoh: Kampus MTs Riyadlul Ulum"
                                                className="w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs text-text-main focus:outline-none focus:border-accent"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Preview & Options */}
                    <div className="xl:col-span-5 space-y-6 xl:sticky xl:top-24">
                        {/* Preview Card */}
                        <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm">
                            <div className="flex items-center justify-between gap-2 mb-5">
                                <div>
                                    <h3 className="text-sm font-extrabold text-primary">
                                        Pratinjau Timeline PSB
                                    </h3>
                                    <p className="text-[11px] text-text-secondary">
                                        {selectedTrack?.sub_label ?? 'Jalur Aktif'}
                                    </p>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-primary-deep text-background text-[10px] font-bold">
                                    Live Preview
                                </span>
                            </div>

                            {/* Dark Summary Cards */}
                            {data.cards.length > 0 && (
                                <div className="grid grid-cols-2 gap-2.5 mb-6">
                                    {data.cards.map((card, index) => (
                                        <div
                                            key={index}
                                            className="bg-primary-deep rounded-2xl p-3.5 text-white"
                                        >
                                            <p className="text-[9px] font-bold uppercase tracking-wider text-accent truncate">
                                                {card.label || `LABEL ${index + 1}`}
                                            </p>
                                            <p className="text-xs font-extrabold mt-1 leading-snug">
                                                {card.value_text || '-'}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Timeline List */}
                            <div className="relative pl-5 space-y-4 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-primary/15">
                                {data.schedules.map((item, index) => (
                                    <div key={index} className="relative">
                                        <span
                                            className={`absolute -left-5 top-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm ${data.highlight_ongoing && index === 0
                                                ? 'bg-accent'
                                                : 'bg-primary'
                                                }`}
                                        />
                                        <div className="rounded-2xl bg-surface-alt/60 border border-primary/10 px-4 py-3">
                                            <p className="text-[11px] font-bold text-accent-dark">
                                                {item.date_label || 'Tanggal belum diisi'}
                                            </p>
                                            <p className="text-xs font-extrabold text-primary mt-0.5">
                                                {item.event_title || 'Tahap belum diisi'}
                                            </p>
                                            {data.show_venue && item.venue_detail && (
                                                <p className="text-[11px] text-text-secondary mt-1 flex items-center gap-1">
                                                    <svg className="w-3.5 h-3.5 text-primary/70 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z" />
                                                        <circle cx="12" cy="10" r="3" />
                                                    </svg>
                                                    {item.venue_detail}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Visibility Options */}
                        <div className="bg-white rounded-[28px] border border-primary/10 p-6 shadow-sm space-y-4">
                            <h3 className="text-sm font-extrabold text-primary">
                                Opsi Visibilitas Jadwal
                            </h3>

                            <label className="flex items-center justify-between gap-3 cursor-pointer">
                                <div>
                                    <p className="text-xs font-bold text-text-main">
                                        Soroti Tahap Berlangsung
                                    </p>
                                    <p className="text-[11px] text-text-secondary">
                                        Tandai tahap pertama / aktif dengan aksen emas.
                                    </p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={data.highlight_ongoing}
                                    onChange={(e) => setData('highlight_ongoing', e.target.checked)}
                                    className="w-4 h-4 accent-primary rounded"
                                />
                            </label>

                            <label className="flex items-center justify-between gap-3 cursor-pointer pt-3 border-t border-primary/10">
                                <div>
                                    <p className="text-xs font-bold text-text-main">
                                        Tampilkan Detail Lokasi
                                    </p>
                                    <p className="text-[11px] text-text-secondary">
                                        Tampilkan informasi venue di bawah judul tahapan.
                                    </p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={data.show_venue}
                                    onChange={(e) => setData('show_venue', e.target.checked)}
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
