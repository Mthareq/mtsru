import { useState } from 'react';
import { useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

const DEFAULT_PHOTO = '/images/admin/pilar/kepala-default.png';

export default function ParaGuru({
    sectionIndex = '05',
    eyebrow = 'Pendidik & Pimpinan',
    headingTitle = 'Para Guru',
    subtitle = '',
    members = [],
    showEmail = true,
    syncPrincipal = true,
    gridFourCols = true,
}) {
    const [photoPreviews, setPhotoPreviews] = useState(() =>
        members.map((m) => m.photo_preview || DEFAULT_PHOTO)
    );

    const { data, setData, post, processing, errors, reset } = useForm({
        _method: 'PUT',
        section_index: sectionIndex,
        eyebrow,
        heading_title: headingTitle,
        subtitle,
        members: members.map((m) => ({
            role_title: m.role_title || '',
            full_name: m.full_name || '',
            bio: m.bio || '',
            email: m.email || '',
            existing_photo: m.existing_photo || 'images/admin/pilar/kepala-default.png',
        })),
        member_photos: members.map(() => null),
        show_email: showEmail,
        sync_principal: syncPrincipal,
        grid_four_cols: gridFourCols,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/kelembagaan/kepemimpinan', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const handleReset = () => {
        reset();
        setPhotoPreviews(members.map((m) => m.photo_preview || DEFAULT_PHOTO));
    };

    const addMember = () => {
        setData((prev) => ({
            ...prev,
            members: [
                ...prev.members,
                {
                    role_title: '',
                    full_name: '',
                    bio: '',
                    email: '',
                    existing_photo: 'images/admin/pilar/kepala-default.png',
                },
            ],
            member_photos: [...prev.member_photos, null],
        }));
        setPhotoPreviews((prev) => [...prev, DEFAULT_PHOTO]);
    };

    const removeMember = (idx) => {
        if (data.members.length <= 1) return;
        setData((prev) => ({
            ...prev,
            members: prev.members.filter((_, i) => i !== idx),
            member_photos: prev.member_photos.filter((_, i) => i !== idx),
        }));
        setPhotoPreviews((prev) => prev.filter((_, i) => i !== idx));
    };

    const updateMember = (idx, field, value) => {
        setData(
            'members',
            data.members.map((m, i) => (i === idx ? { ...m, [field]: value } : m))
        );
    };

    const handlePhotoChange = (idx, e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setData(
            'member_photos',
            data.member_photos.map((f, i) => (i === idx ? file : f))
        );
        const url = URL.createObjectURL(file);
        setPhotoPreviews((prev) => prev.map((src, i) => (i === idx ? url : src)));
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
                form="para-guru-form"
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
            title="Para Guru"
            breadcrumb="Admin Panel / Profil & Kelembagaan / Para Guru"
            pageTitle="Para Guru"
            topbarActions={topbarActions}
        >
            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="para-guru-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI: Pengantar & Daftar Profil Para Guru (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Judul &amp; Pengantar Bagian Para Guru
                            </h2>
                            <span className="px-3 py-1 rounded-full bg-surface-alt/70 font-semibold text-primary text-xs leading-4 shrink-0">
                                Halaman Tentang &middot; {data.section_index}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                            <div className="sm:col-span-3 flex flex-col gap-1.5">
                                <label htmlFor="section_index" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Indeks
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

                            <div className="sm:col-span-4 flex flex-col gap-1.5">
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

                            <div className="sm:col-span-5 flex flex-col gap-1.5">
                                <label htmlFor="heading_title" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                    Judul Utama (H2)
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
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="subtitle" className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]">
                                Sub-judul Kanan
                            </label>
                            <input
                                id="subtitle"
                                type="text"
                                value={data.subtitle}
                                onChange={(e) => setData('subtitle', e.target.value)}
                                className="h-[46px] px-[17px] rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary focus:bg-white text-sm font-normal text-primary focus:outline-none transition-colors"
                            />
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                    Profil Kepala Sekolah &amp; Para Guru
                                </h2>
                                <p className="mt-1 font-normal text-primary-soft text-xs leading-4">
                                    Atur urutan tampil dari kiri ke kanan. Rasio foto potret 3:4.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={addMember}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors shrink-0"
                            >
                                <span>+ Tambah Guru</span>
                            </button>
                        </div>

                        <div className="flex flex-col gap-4">
                            {data.members.map((member, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex flex-col sm:flex-row gap-4 items-start"
                                >
                                    <div className="flex items-center gap-3 shrink-0">
                                        <img src="/images/admin/hero/drag.svg" alt="" width={16} height={16} className="w-4 h-4 opacity-60" />
                                        <div className="relative w-24 aspect-[3/4] rounded-2xl overflow-hidden border border-surface-alt bg-primary-deep">
                                            <img
                                                src={photoPreviews[index] || DEFAULT_PHOTO}
                                                alt=""
                                                className="w-full h-full object-cover"
                                            />
                                            <label
                                                htmlFor={`member_photo_${index}`}
                                                className="cursor-pointer absolute inset-x-0 bottom-0 py-1.5 bg-primary-deep/85 hover:bg-primary text-center font-semibold text-accent text-[11px] transition-colors"
                                            >
                                                Ganti Foto
                                            </label>
                                            <input
                                                id={`member_photo_${index}`}
                                                type="file"
                                                accept="image/jpeg,image/png,image/webp"
                                                onChange={(e) => handlePhotoChange(index, e)}
                                                className="hidden"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex-1 w-full flex flex-col gap-3">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                                                <div className="flex flex-col gap-1">
                                                    <label className="font-semibold text-primary-soft text-xs">Jabatan</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="Guru Mata Pelajaran"
                                                        value={member.role_title}
                                                        onChange={(e) => updateMember(index, 'role_title', e.target.value)}
                                                        className="h-10 px-3.5 rounded-[20px] bg-white border border-surface-alt focus:border-primary font-semibold text-xs text-accent-dark focus:outline-none"
                                                    />
                                                </div>
                                                <div className="flex flex-col gap-1">
                                                    <label className="font-semibold text-primary-soft text-xs">Nama Lengkap &amp; Gelar</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="Nama Lengkap"
                                                        value={member.full_name}
                                                        onChange={(e) => updateMember(index, 'full_name', e.target.value)}
                                                        className="h-10 px-3.5 rounded-[20px] bg-white border border-surface-alt focus:border-primary font-bold text-xs text-primary focus:outline-none"
                                                    />
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => removeMember(index)}
                                                className="p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0 mt-5"
                                                aria-label="Hapus guru"
                                            >
                                                <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            <label className="font-semibold text-primary-soft text-xs">Deskripsi Singkat</label>
                                            <textarea
                                                rows={2}
                                                required
                                                placeholder="Deskripsi singkat pengalaman mengajar..."
                                                value={member.bio}
                                                onChange={(e) => updateMember(index, 'bio', e.target.value)}
                                                className="px-3.5 py-2 rounded-2xl bg-white border border-surface-alt focus:border-primary text-xs font-normal text-primary-soft leading-[18px] focus:outline-none resize-none"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            <label className="font-semibold text-primary-soft text-xs">Email Resmi Institusi</label>
                                            <div className="flex items-center gap-2 h-10 px-3.5 rounded-[20px] bg-white border border-surface-alt focus-within:border-primary">
                                                <img src="/images/auth/icon-mail.svg" alt="" width={14} height={14} className="w-3.5 h-3.5 shrink-0 opacity-75" />
                                                <input
                                                    type="email"
                                                    value={member.email}
                                                    onChange={(e) => updateMember(index, 'email', e.target.value)}
                                                    placeholder="nama@mtsriyadlululum.sch.id"
                                                    className="w-full bg-transparent text-xs font-normal text-primary-soft focus:outline-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Pratinjau Section 05 & Opsi Kartu (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px]">
                                Pratinjau Section {data.section_index}
                            </h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs leading-4">
                                Halaman Tentang
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background border border-surface-alt p-4 flex flex-col gap-3">
                            <div>
                                <p className="text-[10px] font-bold text-accent-dark">
                                    <span>{data.section_index}</span> &nbsp;{' '}
                                    <span className="text-primary-soft">{data.eyebrow}</span>
                                </p>
                                <h3 className="font-extrabold text-primary text-xs leading-snug mt-0.5">
                                    {data.heading_title}
                                </h3>
                            </div>

                            <div className={`grid gap-2.5 ${data.grid_four_cols ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2'}`}>
                                {data.members.map((member, idx) => (
                                    <div key={idx} className="flex flex-col gap-1">
                                        <div className="aspect-[3/4] rounded-xl overflow-hidden bg-primary-deep border border-surface-alt">
                                            <img
                                                src={photoPreviews[idx] || DEFAULT_PHOTO}
                                                alt=""
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <p className="text-[9px] font-bold text-accent-dark leading-tight truncate">
                                            {member.role_title}
                                        </p>
                                        <p className="text-[10px] font-bold text-primary leading-tight truncate">
                                            {member.full_name}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
                        <h2 className="font-bold text-primary text-lg leading-6 tracking-[-0.2px] pb-1">
                            Opsi Kartu &amp; Kontak Pimpinan
                        </h2>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px] leading-[18px]">
                                    Tampilkan Alamat Email
                                </span>
                                <span className="font-normal text-primary-soft text-xs leading-4">
                                    Perlihatkan kontak email resmi di bawah bio guru/pimpinan
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.show_email}
                                    onChange={(e) => setData('show_email', e.target.checked)}
                                    className="peer sr-only"
                                />
                                <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                            </span>
                        </label>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px] leading-[18px]">
                                    Sinkronkan Kepala Sekolah ke Beranda
                                </span>
                                <span className="font-normal text-primary-soft text-xs leading-4">
                                    Otomatis perbarui foto &amp; nama di Section 01 Beranda
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.sync_principal}
                                    onChange={(e) => setData('sync_principal', e.target.checked)}
                                    className="peer sr-only"
                                />
                                <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                            </span>
                        </label>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px] leading-[18px]">
                                    Tata Letak Grid 4 Kolom
                                </span>
                                <span className="font-normal text-primary-soft text-xs leading-4">
                                    Tampilkan sejajar 4 kartu per baris pada layar desktop
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.grid_four_cols}
                                    onChange={(e) => setData('grid_four_cols', e.target.checked)}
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
