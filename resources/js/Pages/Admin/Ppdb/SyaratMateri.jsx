import React from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function SyaratMateri({
    activeTab = 'syarat',
    tracks = [],
    selectedTrack = null,
    syarat = [],
    alur = [],
    materi = [],
    ketentuanTes = [],
    tutorialNote = '',
    tutorialUrl = '',
    showTutorial = true,
}) {
    const { data, setData, put, processing, errors } = useForm({
        track_id: selectedTrack?.id ?? '',
        active_tab: activeTab,
        syarat: Array.isArray(syarat) ? syarat : [],
        alur: Array.isArray(alur) ? alur : [],
        materi: Array.isArray(materi)
            ? materi.map((m) => ({
                subject_name: m.subject_name ?? '',
                coverage_description: m.coverage_description ?? '',
            }))
            : [],
        ketentuan_tes: Array.isArray(ketentuanTes) ? ketentuanTes : [],
        tutorial_note: tutorialNote ?? '',
        tutorial_url: tutorialUrl ?? '',
        show_tutorial: Boolean(showTutorial),
    });

    const querySuffix = selectedTrack?.id ? `?jalur=${selectedTrack.id}` : '';

    const tabs = [
        { label: 'Jadwal & Linimasa', href: `/admin/ppdb/jadwal${querySuffix}`, active: false },
        {
            label: 'Syarat & Cara Daftar',
            href: `/admin/ppdb/syarat${querySuffix}`,
            active: activeTab === 'syarat',
        },
        {
            label: 'Materi & Ketentuan Tes',
            href: `/admin/ppdb/materi${querySuffix}`,
            active: activeTab === 'materi',
        },
        { label: 'Biaya & Daftar Ulang', href: `/admin/ppdb/biaya${querySuffix}`, active: false },
    ];

    const handleTrackChange = (e) => {
        const targetPath = activeTab === 'materi' ? '/admin/ppdb/materi' : '/admin/ppdb/syarat';
        router.get(targetPath, { jalur: e.target.value });
    };

    // Syarat handlers (allow deleting all down to 0)
    const addSyarat = () => setData('syarat', [...data.syarat, '']);
    const updateSyarat = (index, value) => {
        const next = [...data.syarat];
        next[index] = value;
        setData('syarat', next);
    };
    const removeSyarat = (index) => {
        setData(
            'syarat',
            data.syarat.filter((_, i) => i !== index)
        );
    };

    // Alur handlers (allow deleting all down to 0)
    const addAlur = () => setData('alur', [...data.alur, '']);
    const updateAlur = (index, value) => {
        const next = [...data.alur];
        next[index] = value;
        setData('alur', next);
    };
    const removeAlur = (index) => {
        setData(
            'alur',
            data.alur.filter((_, i) => i !== index)
        );
    };

    // Materi handlers (allow deleting all down to 0)
    const addMateri = () =>
        setData('materi', [...data.materi, { subject_name: '', coverage_description: '' }]);
    const updateMateri = (index, field, value) => {
        const next = [...data.materi];
        next[index] = { ...next[index], [field]: value };
        setData('materi', next);
    };
    const removeMateri = (index) => {
        setData(
            'materi',
            data.materi.filter((_, i) => i !== index)
        );
    };

    // Ketentuan Tes handlers (allow deleting all down to 0)
    const addKetentuan = () => setData('ketentuan_tes', [...data.ketentuan_tes, '']);
    const updateKetentuan = (index, value) => {
        const next = [...data.ketentuan_tes];
        next[index] = value;
        setData('ketentuan_tes', next);
    };
    const removeKetentuan = (index) => {
        setData(
            'ketentuan_tes',
            data.ketentuan_tes.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/admin/ppdb/syarat-materi', {
            preserveScroll: true,
        });
    };

    const nonEmptyKetentuan = data.ketentuan_tes.filter((item) => item && item.trim() !== '');
    const hasSyaratPreview = data.syarat.length > 0;
    const hasAlurPreview = data.alur.length > 0;
    const hasMateriPreview = data.materi.length > 0 || nonEmptyKetentuan.length > 0;
    const hasAnyPreview = hasSyaratPreview || hasAlurPreview || hasMateriPreview;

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
                form="syarat-materi-form"
                disabled={processing}
                className="inline-flex items-center gap-2 h-10 rounded-full bg-primary hover:bg-primary-hover text-background px-5 text-[13px] font-bold tracking-[1.04px] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)] cursor-pointer disabled:opacity-60"
            >
                <img src="/images/admin/hero/save.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
                <span>{processing ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
        </div>
    );

    const pageTitle =
        activeTab === 'materi' ? 'Materi & Ketentuan Tes PSB' : 'Syarat & Cara Daftar PSB';
    const pageBreadcrumb =
        activeTab === 'materi'
            ? 'Admin Panel / Penerimaan (PSB) / Jadwal, Biaya & Syarat / Materi & Ketentuan Tes'
            : 'Admin Panel / Penerimaan (PSB) / Jadwal, Biaya & Syarat / Syarat & Cara Daftar';

    return (
        <AdminLayout
            title={pageTitle}
            breadcrumb={pageBreadcrumb}
            pageTitle={pageTitle}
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

            <form id="syarat-materi-form" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
                    {/* Left Column */}
                    <div className="xl:col-span-7 space-y-6">
                        {activeTab === 'syarat' ? (
                            <>
                                {/* Card 1: Persyaratan Pendaftaran */}
                                <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm">
                                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                                        <div>
                                            <h2 className="text-base font-extrabold text-primary">
                                                Daftar Persyaratan Pendaftaran
                                            </h2>
                                            <p className="text-xs text-text-secondary mt-0.5">
                                                Kelola poin syarat pendaftaran calon santri/peserta didik. Dapat dikosongkan seluruhnya.
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={addSyarat}
                                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors shrink-0 cursor-pointer"
                                        >
                                            <span>+ Tambah Syarat</span>
                                        </button>
                                    </div>

                                    {data.syarat.length === 0 ? (
                                        <div className="rounded-2xl border border-dashed border-primary/20 bg-surface-alt/40 px-4 py-6 text-center text-xs text-text-secondary">
                                            Belum ada persyaratan. Klik &ldquo;Tambah Syarat&rdquo; atau biarkan kosong untuk menyembunyikan bagian ini.
                                        </div>
                                    ) : (
                                        <div className="space-y-2.5">
                                            {data.syarat.map((item, index) => (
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
                                                            updateSyarat(index, e.target.value)
                                                        }
                                                        placeholder="Tulis poin persyaratan..."
                                                        className="w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs text-text-main focus:outline-none focus:border-accent"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeSyarat(index)}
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

                                {/* Card 2: Alur & Cara Mendaftar */}
                                <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm">
                                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                                        <div>
                                            <h2 className="text-base font-extrabold text-primary">
                                                Alur & Cara Mendaftar
                                            </h2>
                                            <p className="text-xs text-text-secondary mt-0.5">
                                                Langkah-langkah berurutan pendaftaran dari awal hingga selesai.
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={addAlur}
                                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors shrink-0 cursor-pointer"
                                        >
                                            <span>+ Tambah Langkah</span>
                                        </button>
                                    </div>

                                    {data.alur.length === 0 ? (
                                        <div className="rounded-2xl border border-dashed border-primary/20 bg-surface-alt/40 px-4 py-6 text-center text-xs text-text-secondary">
                                            Belum ada langkah alur pendaftaran.
                                        </div>
                                    ) : (
                                        <div className="space-y-2.5">
                                            {data.alur.map((item, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-2.5 rounded-2xl border border-primary/10 bg-surface-alt/40 px-3.5 py-2.5"
                                                >
                                                    <span className="w-6 h-6 rounded-full bg-accent text-primary-deep text-[11px] font-extrabold flex items-center justify-center shrink-0">
                                                        {index + 1}
                                                    </span>
                                                    <input
                                                        type="text"
                                                        value={item}
                                                        onChange={(e) =>
                                                            updateAlur(index, e.target.value)
                                                        }
                                                        placeholder="Tulis langkah pendaftaran..."
                                                        className="w-full rounded-xl border border-primary/15 bg-white px-3.5 py-2 text-xs text-text-main focus:outline-none focus:border-accent"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeAlur(index)}
                                                        title="Hapus"
                                                        className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                                                    >
                                                        <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="mt-5 pt-5 border-t border-primary/10">
                                        <label className="block text-xs font-bold text-primary mb-1.5">
                                            Catatan Tutorial Pendaftaran
                                        </label>
                                        <input
                                            type="text"
                                            value={data.tutorial_note}
                                            onChange={(e) => setData('tutorial_note', e.target.value)}
                                            placeholder="Contoh: Video tutorial pendaftaran tersedia di kanal YouTube resmi..."
                                            className="w-full rounded-xl border border-primary/15 bg-surface-alt/40 px-4 py-2.5 text-xs text-text-main focus:outline-none focus:border-accent"
                                        />
                                    </div>
                                </div>
                            </>
                        ) : (
                            /* Tab Materi & Ketentuan Tes */
                            <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm space-y-6">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <h2 className="text-base font-extrabold text-primary">
                                            Materi & Ketentuan Tes
                                        </h2>
                                        <p className="text-xs text-text-secondary mt-0.5">
                                            Daftar bidang uji dan catatan ketentuan pelaksanaan tes. Dapat dikosongkan seluruhnya.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addMateri}
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors shrink-0 cursor-pointer"
                                    >
                                        <span>+ Tambah Materi</span>
                                    </button>
                                </div>

                                {data.materi.length === 0 ? (
                                    <div className="rounded-2xl border border-dashed border-primary/20 bg-surface-alt/40 px-4 py-6 text-center text-xs text-text-secondary">
                                        Belum ada materi uji. Klik &ldquo;Tambah Materi&rdquo; atau biarkan kosong.
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {data.materi.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5 rounded-2xl border border-primary/10 bg-surface-alt/40 p-3.5"
                                            >
                                                <input
                                                    type="text"
                                                    value={item.subject_name}
                                                    onChange={(e) =>
                                                        updateMateri(
                                                            index,
                                                            'subject_name',
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Nama Bidang Uji"
                                                    className="md:w-56 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-bold text-primary focus:outline-none focus:border-accent"
                                                />
                                                <input
                                                    type="text"
                                                    value={item.coverage_description}
                                                    onChange={(e) =>
                                                        updateMateri(
                                                            index,
                                                            'coverage_description',
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Cakupan materi ujian..."
                                                    className="flex-1 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs text-text-main focus:outline-none focus:border-accent"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeMateri(index)}
                                                    title="Hapus Materi"
                                                    className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer self-end md:self-center shrink-0"
                                                >
                                                    <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className="pt-5 border-t border-primary/10 space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="text-xs font-extrabold text-primary">
                                            Ketentuan Tambahan Tes
                                        </h3>
                                        <button
                                            type="button"
                                            onClick={addKetentuan}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/20 bg-white hover:bg-surface-alt text-primary text-[11px] font-bold transition-colors cursor-pointer"
                                        >
                                            <span>+ Tambah Ketentuan</span>
                                        </button>
                                    </div>

                                    {data.ketentuan_tes.length === 0 ? (
                                        <p className="text-xs text-text-secondary italic">
                                            Tidak ada ketentuan tambahan tes.
                                        </p>
                                    ) : (
                                        <div className="space-y-2">
                                            {data.ketentuan_tes.map((ket, index) => (
                                                <div key={index} className="flex items-center gap-2">
                                                    <input
                                                        type="text"
                                                        value={ket}
                                                        onChange={(e) =>
                                                            updateKetentuan(index, e.target.value)
                                                        }
                                                        placeholder="Tulis ketentuan tambahan tes..."
                                                        className="w-full rounded-full border border-primary/15 bg-surface-alt/40 px-4 py-2 text-xs text-text-main focus:outline-none focus:border-accent"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removeKetentuan(index)}
                                                        title="Hapus Ketentuan"
                                                        className="p-2 rounded-xl text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                                                    >
                                                        <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Preview & Tutorial Channel */}
                    <div className="xl:col-span-5 space-y-6 xl:sticky xl:top-24">
                        <div className="bg-white rounded-[28px] border border-primary/10 p-7 shadow-sm space-y-5">
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-sm font-extrabold text-primary">
                                        Pratinjau Dokumentasi PSB
                                    </h3>
                                    <p className="text-[11px] text-text-secondary">
                                        {selectedTrack?.sub_label ?? 'Jalur Aktif'}
                                    </p>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-primary-deep text-background text-[10px] font-bold">
                                    Live Preview
                                </span>
                            </div>

                            {!hasAnyPreview ? (
                                <div className="rounded-2xl border border-dashed border-primary/20 bg-surface-alt/50 p-6 text-center text-xs text-text-secondary">
                                    Semua bagian dokumentasi dikosongkan dan tidak akan ditampilkan di pratinjau.
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {hasSyaratPreview && (
                                        <div
                                            id="preview-syarat-card"
                                            className="rounded-2xl border border-primary/10 bg-surface-alt/50 p-4"
                                        >
                                            <h4 className="text-xs font-extrabold text-primary mb-2.5 flex items-center gap-1.5">
                                                <svg className="w-4 h-4 text-accent-dark shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                                </svg>
                                                Persyaratan Pendaftaran
                                            </h4>
                                            <ul className="space-y-1.5 text-xs text-text-main">
                                                {data.syarat.map((item, idx) => (
                                                    <li key={idx} className="flex items-start gap-2">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                                        <span>{item || '—'}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {hasAlurPreview && (
                                        <div
                                            id="preview-alur-card"
                                            className="rounded-2xl border border-primary/10 bg-surface-alt/50 p-4"
                                        >
                                            <h4 className="text-xs font-extrabold text-primary mb-2.5 flex items-center gap-1.5">
                                                <svg className="w-4 h-4 text-accent-dark shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <circle cx="6" cy="19" r="3" />
                                                    <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                                                    <circle cx="18" cy="5" r="3" />
                                                </svg>
                                                Alur & Cara Mendaftar
                                            </h4>
                                            <ol className="space-y-1.5 text-xs text-text-main">
                                                {data.alur.map((item, idx) => (
                                                    <li key={idx} className="flex items-start gap-2">
                                                        <span className="font-extrabold text-primary shrink-0">
                                                            {idx + 1}.
                                                        </span>
                                                        <span>{item || '—'}</span>
                                                    </li>
                                                ))}
                                            </ol>
                                            {data.show_tutorial && data.tutorial_note && (
                                                <div className="mt-3 rounded-xl bg-primary-deep text-white px-3.5 py-2.5 text-[11px]">
                                                    {data.tutorial_note}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {hasMateriPreview && (
                                        <div
                                            id="preview-materi-card"
                                            className="rounded-2xl border border-primary/10 bg-surface-alt/50 p-4 space-y-3"
                                        >
                                            <h4 className="text-xs font-extrabold text-primary flex items-center gap-1.5">
                                                <svg className="w-4 h-4 text-accent-dark shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                                                </svg>
                                                Materi & Ketentuan Tes
                                            </h4>
                                            {data.materi.length > 0 && (
                                                <div className="space-y-2">
                                                    {data.materi.map((m, idx) => (
                                                        <div
                                                            key={idx}
                                                            className="rounded-xl bg-white border border-primary/10 px-3 py-2"
                                                        >
                                                            <p className="text-xs font-bold text-primary">
                                                                {m.subject_name || 'Bidang Uji'}
                                                            </p>
                                                            <p className="text-[11px] text-text-secondary">
                                                                {m.coverage_description || '-'}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                            {nonEmptyKetentuan.length > 0 && (
                                                <div className="pt-2 border-t border-primary/10 space-y-1">
                                                    {nonEmptyKetentuan.map((ket, idx) => (
                                                        <p
                                                            key={idx}
                                                            className="text-[11px] text-text-secondary flex items-start gap-1.5"
                                                        >
                                                            <span className="text-accent-dark font-bold">
                                                                •
                                                            </span>
                                                            <span>{ket}</span>
                                                        </p>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Integrasi Kanal Tutorial PSB */}
                        <div className="bg-white rounded-[28px] border border-primary/10 p-6 shadow-sm space-y-4">
                            <h3 className="text-sm font-extrabold text-primary">
                                Integrasi Kanal Tutorial PSB
                            </h3>
                            <div>
                                <label className="block text-[11px] font-semibold text-text-secondary mb-1">
                                    URL Video / Kanal Tutorial
                                </label>
                                <input
                                    type="text"
                                    value={data.tutorial_url}
                                    onChange={(e) => setData('tutorial_url', e.target.value)}
                                    placeholder="https://youtube.com/@mtsriyadlululum"
                                    className="w-full rounded-xl border border-primary/15 bg-surface-alt/40 px-3.5 py-2 text-xs text-text-main focus:outline-none focus:border-accent"
                                />
                            </div>
                            <label className="flex items-center justify-between gap-3 cursor-pointer pt-2 border-t border-primary/10">
                                <div>
                                    <p className="text-xs font-bold text-text-main">
                                        Tampilkan Catatan Tutorial
                                    </p>
                                    <p className="text-[11px] text-text-secondary">
                                        Sertakan catatan video panduan di bagian alur pendaftaran.
                                    </p>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={data.show_tutorial}
                                    onChange={(e) => setData('show_tutorial', e.target.checked)}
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
