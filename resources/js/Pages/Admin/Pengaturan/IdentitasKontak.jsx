import { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function IdentitasKontak({
    schoolName = 'MTS Riyadlul Ulum',
    schoolNpsn = '',
    schoolFoundation = '',
    schoolAccreditation = '',
    footerDescription = '',
    schoolAddress = '',
    schoolPhone = '',
    schoolWhatsapp = '',
    schoolEmail = '',
    serviceHours = '',
    googleMapsUrl = '',
    socialInstagram = '',
    socialYoutube = '',
    socialTiktok = '',
    socialFacebook = '',
    schoolLogoUrl = '/images/logo-mtsru.png',
    schoolLogoFilename = 'logo-mtsru.png',
    footerCopyright = '',
}) {
    const [logoPreview, setLogoPreview] = useState(schoolLogoUrl || '/images/logo-mtsru.png');
    const [logoName, setLogoName] = useState(schoolLogoFilename || 'logo-mtsru.png');

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        school_name: schoolName ?? '',
        school_npsn: schoolNpsn ?? '',
        school_foundation: schoolFoundation ?? '',
        school_accreditation: schoolAccreditation ?? '',
        footer_description: footerDescription ?? '',
        school_address: schoolAddress ?? '',
        school_phone: schoolPhone ?? '',
        school_whatsapp: schoolWhatsapp ?? '',
        school_email: schoolEmail ?? '',
        service_hours: serviceHours ?? '',
        google_maps_url: googleMapsUrl ?? '',
        social_instagram: socialInstagram ?? '',
        social_youtube: socialYoutube ?? '',
        social_tiktok: socialTiktok ?? '',
        social_facebook: socialFacebook ?? '',
        footer_copyright: footerCopyright ?? '',
        school_logo_file: null,
    });

    const handleLogoChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setData('school_logo_file', file);
        setLogoName(file.name);
        setLogoPreview(URL.createObjectURL(file));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/pengaturan/identitas', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const firstError = Object.values(errors)[0];

    const topbarActions = (
        <>
            <Link
                href="/admin/pengaturan/identitas"
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-white border border-surface-alt hover:border-primary font-bold text-primary text-xs transition-colors"
            >
                Batal / Reset
            </Link>
            <button
                type="submit"
                form="identitas-kontak-form"
                disabled={processing}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-background text-[13px] tracking-[1.04px] transition-colors cursor-pointer"
            >
                <img src="/images/admin/hero/save.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
                <span>{processing ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
        </>
    );

    const tabs = [
        { label: 'Identitas & Kontak Sekolah', href: '/admin/pengaturan/identitas', active: true },
        { label: 'Tautan Navigasi Eksternal', href: '/admin/pengaturan/tautan', active: false },
        { label: 'Manajemen Akun Admin', href: '/admin/pengaturan/akun', active: false },
    ];

    return (
        <AdminLayout
            title="Identitas & Kontak Sekolah — MTS Riyadlul Ulum"
            breadcrumb="Admin Panel / Pengaturan / Kontak, Footer & Akun / Identitas & Kontak Sekolah"
            pageTitle="Identitas & Kontak Sekolah"
            topbarActions={topbarActions}
        >
            {/* Sub-tab Navigasi */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
                {tabs.map((tab) => (
                    <Link
                        key={tab.label}
                        href={tab.href}
                        className={`px-5 py-2.5 rounded-full text-xs transition-colors ${
                            tab.active
                                ? 'bg-primary font-bold text-background'
                                : 'bg-white border border-surface-alt hover:border-primary font-semibold text-primary'
                        }`}
                    >
                        {tab.label}
                    </Link>
                ))}
            </div>

            {firstError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstError}
                </div>
            )}

            <form
                id="identitas-kontak-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Card 1: Profil Dasar & Data Akreditasi */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <h2 className="font-bold text-primary text-lg">Profil Dasar &amp; Data Akreditasi</h2>
                            <span className="self-start px-3 py-1 rounded-full bg-surface-alt font-bold text-primary text-[11px]">
                                Footer &amp; Metadata Situs
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                            <div className="sm:col-span-8 flex flex-col gap-1.5">
                                <label htmlFor="school_name" className="font-bold text-primary text-xs">
                                    Nama Resmi Sekolah
                                </label>
                                <input
                                    id="school_name"
                                    type="text"
                                    required
                                    value={data.school_name}
                                    onChange={(e) => setData('school_name', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="sm:col-span-4 flex flex-col gap-1.5">
                                <label htmlFor="school_npsn" className="font-bold text-primary text-xs">
                                    NPSN
                                </label>
                                <input
                                    id="school_npsn"
                                    type="text"
                                    value={data.school_npsn}
                                    onChange={(e) => setData('school_npsn', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="school_foundation" className="font-bold text-primary text-xs">
                                    Naungan / Yayasan
                                </label>
                                <input
                                    id="school_foundation"
                                    type="text"
                                    value={data.school_foundation}
                                    onChange={(e) => setData('school_foundation', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="school_accreditation" className="font-bold text-primary text-xs">
                                    Status Akreditasi &amp; Sertifikasi
                                </label>
                                <input
                                    id="school_accreditation"
                                    type="text"
                                    value={data.school_accreditation}
                                    onChange={(e) => setData('school_accreditation', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="footer_description" className="font-bold text-primary text-xs">
                                Deskripsi Singkat Sekolah di Footer
                            </label>
                            <textarea
                                id="footer_description"
                                rows={2}
                                value={data.footer_description}
                                onChange={(e) => setData('footer_description', e.target.value)}
                                className="px-4 py-3 rounded-2xl bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary resize-y"
                            />
                        </div>
                    </section>

                    {/* Card 2: Lokasi Sekolah & Saluran Komunikasi */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <h2 className="font-bold text-primary text-lg">Lokasi Sekolah &amp; Saluran Komunikasi</h2>
                            <span className="self-start px-3 py-1 rounded-full bg-surface-alt font-bold text-primary text-[11px]">
                                Tampil di Kolom Kontak Footer
                            </span>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="school_address" className="font-bold text-primary text-xs">
                                Alamat Lengkap Sekolah
                            </label>
                            <textarea
                                id="school_address"
                                rows={2}
                                value={data.school_address}
                                onChange={(e) => setData('school_address', e.target.value)}
                                className="px-4 py-3 rounded-2xl bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary resize-y"
                            />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="school_phone" className="font-bold text-primary text-xs">
                                    Telepon Tata Usaha
                                </label>
                                <input
                                    id="school_phone"
                                    type="text"
                                    value={data.school_phone}
                                    onChange={(e) => setData('school_phone', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="school_whatsapp" className="font-bold text-primary text-xs">
                                    WhatsApp Layanan Informasi
                                </label>
                                <input
                                    id="school_whatsapp"
                                    type="text"
                                    value={data.school_whatsapp}
                                    onChange={(e) => setData('school_whatsapp', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="school_email" className="font-bold text-primary text-xs">
                                    Email Resmi Sekolah
                                </label>
                                <input
                                    id="school_email"
                                    type="email"
                                    value={data.school_email}
                                    onChange={(e) => setData('school_email', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="service_hours" className="font-bold text-primary text-xs">
                                    Jam Operasional Pelayanan
                                </label>
                                <input
                                    id="service_hours"
                                    type="text"
                                    value={data.service_hours}
                                    onChange={(e) => setData('service_hours', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="google_maps_url" className="font-bold text-primary text-xs">
                                Tautan Google Maps Lokasi Sekolah
                            </label>
                            <input
                                id="google_maps_url"
                                type="url"
                                value={data.google_maps_url}
                                onChange={(e) => setData('google_maps_url', e.target.value)}
                                className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                            />
                        </div>
                    </section>

                    {/* Card 3: Akun Media Sosial & Kanal Publikasi */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <h2 className="font-bold text-primary text-lg">Akun Media Sosial &amp; Kanal Publikasi</h2>
                            <p className="text-xs text-primary-soft">Ikon muncul otomatis di footer jika tautan terisi</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="social_instagram" className="font-bold text-primary text-xs">
                                    Instagram Resmi
                                </label>
                                <input
                                    id="social_instagram"
                                    type="url"
                                    value={data.social_instagram}
                                    onChange={(e) => setData('social_instagram', e.target.value)}
                                    placeholder="https://instagram.com/..."
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="social_youtube" className="font-bold text-primary text-xs">
                                    YouTube Kanal Sekolah
                                </label>
                                <input
                                    id="social_youtube"
                                    type="url"
                                    value={data.social_youtube}
                                    onChange={(e) => setData('social_youtube', e.target.value)}
                                    placeholder="https://youtube.com/..."
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="social_tiktok" className="font-bold text-primary text-xs">
                                    TikTok Resmi
                                </label>
                                <input
                                    id="social_tiktok"
                                    type="url"
                                    value={data.social_tiktok}
                                    onChange={(e) => setData('social_tiktok', e.target.value)}
                                    placeholder="https://tiktok.com/..."
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="social_facebook" className="font-bold text-primary text-xs">
                                    Facebook / X Resmi
                                </label>
                                <input
                                    id="social_facebook"
                                    type="url"
                                    value={data.social_facebook}
                                    onChange={(e) => setData('social_facebook', e.target.value)}
                                    placeholder="https://facebook.com/..."
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    {/* Card 1: Identitas Visual Navbar & Footer */}
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <h2 className="font-bold text-primary text-lg">Identitas Visual Navbar &amp; Footer</h2>

                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-primary-deep border border-surface-alt flex items-center justify-center p-2 shrink-0 overflow-hidden">
                                <img src={logoPreview} alt="Logo MTS Riyadlul Ulum" className="w-full h-full object-contain" />
                            </div>
                            <div className="flex flex-col gap-1.5 min-w-0">
                                <p className="font-bold text-primary text-xs truncate">{logoName}</p>
                                <p className="text-[11px] text-primary-soft">Format SVG/PNG transparan (512&times;512px)</p>
                                <label className="self-start cursor-pointer px-4 py-1.5 rounded-full bg-background border border-primary hover:bg-surface-alt font-bold text-primary text-[11px] transition-colors">
                                    Ganti Logo Sekolah
                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                                        onChange={handleLogoChange}
                                        className="sr-only"
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5 pt-1">
                            <label htmlFor="footer_copyright" className="font-bold text-primary text-xs">
                                Teks Hak Cipta (Bottom Copyright Bar)
                            </label>
                            <input
                                id="footer_copyright"
                                type="text"
                                value={data.footer_copyright}
                                onChange={(e) => setData('footer_copyright', e.target.value)}
                                className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                            />
                        </div>
                    </section>

                    {/* Card 2: Pratinjau Footer Publik */}
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg">Pratinjau Footer Publik</h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs">
                                Semua Halaman
                            </span>
                        </div>

                        <div className="rounded-2xl bg-primary-deep text-background p-5 flex flex-col gap-4">
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 text-[11px]">
                                {/* Kolom Brand */}
                                <div className="sm:col-span-5 flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <img
                                            src={logoPreview}
                                            alt="Logo"
                                            className="w-7 h-7 object-contain rounded-full shrink-0"
                                        />
                                        <span className="font-bold text-[11px] uppercase leading-tight tracking-wide">
                                            {data.school_name}
                                        </span>
                                    </div>
                                    <p className="text-[10px] text-surface-alt/80 leading-relaxed">
                                        {data.footer_description}
                                    </p>
                                    <div className="flex items-center gap-1.5 pt-1">
                                        {data.social_instagram.trim() !== '' && (
                                            <span className="w-6 h-6 rounded-full border border-accent/50 text-accent text-[10px] font-bold flex items-center justify-center">
                                                IG
                                            </span>
                                        )}
                                        {data.social_youtube.trim() !== '' && (
                                            <span className="w-6 h-6 rounded-full border border-accent/50 text-accent text-[10px] font-bold flex items-center justify-center">
                                                YT
                                            </span>
                                        )}
                                        {data.social_tiktok.trim() !== '' && (
                                            <span className="w-6 h-6 rounded-full border border-accent/50 text-accent text-[10px] font-bold flex items-center justify-center">
                                                TT
                                            </span>
                                        )}
                                        {data.social_facebook.trim() !== '' && (
                                            <span className="w-6 h-6 rounded-full border border-accent/50 text-accent text-[10px] font-bold flex items-center justify-center">
                                                FB
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Kolom Tautan Cepat */}
                                <div className="sm:col-span-3 flex flex-col gap-1.5">
                                    <p className="font-bold text-accent text-[10px]">Tautan Cepat</p>
                                    <ul className="space-y-1 text-[10px] text-surface-alt/85">
                                        <li>Beranda</li>
                                        <li>Tentang Kami</li>
                                        <li>Berita</li>
                                        <li>Panduan PSB</li>
                                    </ul>
                                </div>

                                {/* Kolom Kontak Kami */}
                                <div className="sm:col-span-4 flex flex-col gap-1.5">
                                    <p className="font-bold text-accent text-[10px]">Kontak Kami</p>
                                    <div className="space-y-1 text-[10px] text-surface-alt/85">
                                        <p className="leading-snug">{data.school_address}</p>
                                        <p>{data.school_phone}</p>
                                        <p className="truncate">{data.school_email}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-surface-alt/15 pt-3 flex flex-col gap-0.5 text-[10px] text-surface-alt/75">
                                <p>{data.footer_copyright}</p>
                                <p>
                                    NPSN: {data.school_npsn} &middot; {data.school_accreditation}
                                </p>
                            </div>
                        </div>
                    </section>
                </div>
            </form>
        </AdminLayout>
    );
}
