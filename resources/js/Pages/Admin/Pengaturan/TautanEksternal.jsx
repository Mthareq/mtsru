import { Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function TautanEksternal({
    cta = { label: 'Info PSB 2027', url: '/ppdb', is_active: true },
    portalLinks = [],
    footerLinks = [],
    openNewTab = true,
    showExternalArrow = true,
    showPortalDropdown = true,
    schoolLogoUrl = '/images/logo-mtsru.png',
    schoolName = 'MTS Riyadlul Ulum',
}) {
    const { data, setData, put, processing, errors } = useForm({
        cta_label: cta?.label ?? 'Info PSB 2027',
        cta_url: cta?.url ?? '/ppdb',
        cta_active: Boolean(cta?.is_active ?? true),
        portal: portalLinks.map((item) => ({
            label: item.label ?? '',
            url: item.url ?? '',
        })),
        footer_links: footerLinks.map((item) => ({
            label: item.label ?? '',
            url: item.url ?? '',
            is_active: item.is_active === undefined ? true : Boolean(item.is_active),
        })),
        open_new_tab: Boolean(openNewTab),
        show_external_arrow: Boolean(showExternalArrow),
        show_portal_dropdown: Boolean(showPortalDropdown),
    });

    const addPortal = () => {
        setData('portal', [...data.portal, { label: '', url: '' }]);
    };

    const updatePortal = (index, field, value) => {
        const next = [...data.portal];
        next[index] = { ...next[index], [field]: value };
        setData('portal', next);
    };

    const removePortal = (index) => {
        setData(
            'portal',
            data.portal.filter((_, i) => i !== index)
        );
    };

    const addFooterLink = () => {
        setData('footer_links', [...data.footer_links, { label: '', url: '', is_active: true }]);
    };

    const updateFooterLink = (index, field, value) => {
        const next = [...data.footer_links];
        next[index] = { ...next[index], [field]: value };
        setData('footer_links', next);
    };

    const removeFooterLink = (index) => {
        setData(
            'footer_links',
            data.footer_links.filter((_, i) => i !== index)
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put('/admin/pengaturan/tautan', {
            preserveScroll: true,
        });
    };

    const firstError = Object.values(errors)[0];
    const activeFooterLinks = data.footer_links.filter((item) => item.is_active);
    const shortSchoolName =
        schoolName && schoolName.length > 14 ? `${schoolName.slice(0, 14)}...` : schoolName;

    const topbarActions = (
        <>
            <Link
                href="/admin/pengaturan/tautan"
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-white border border-surface-alt hover:border-primary font-bold text-primary text-xs transition-colors"
            >
                Batal / Reset
            </Link>
            <button
                type="submit"
                form="tautan-eksternal-form"
                disabled={processing}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-60 shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-background text-[13px] tracking-[1.04px] transition-colors cursor-pointer"
            >
                <img src="/images/admin/hero/save.svg" alt="" width={17} height={17} className="w-[17px] h-[17px]" />
                <span>{processing ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
        </>
    );

    const tabs = [
        { label: 'Identitas & Kontak Sekolah', href: '/admin/pengaturan/identitas', active: false },
        { label: 'Tautan Navigasi Eksternal', href: '/admin/pengaturan/tautan', active: true },
        { label: 'Manajemen Akun Admin', href: '/admin/pengaturan/akun', active: false },
    ];

    return (
        <AdminLayout
            title="Tautan Navigasi Eksternal — MTS Riyadlul Ulum"
            breadcrumb="Admin Panel / Pengaturan / Kontak, Footer & Akun / Tautan Navigasi Eksternal"
            pageTitle="Tautan Navigasi Eksternal"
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
                id="tautan-eksternal-form"
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
                {/* KOLOM KIRI (7 kolom) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    {/* Card 1: Tombol CTA Kanan & Dropdown Portal Navbar */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <h2 className="font-bold text-primary text-lg">
                                Tombol CTA Kanan &amp; Dropdown Portal Navbar
                            </h2>
                            <p className="text-xs text-primary-soft">
                                Mengatur tombol pendaftaran utama dan akses cepat sistem internal di bilah navigasi atas.
                            </p>
                            <span className="self-start px-3 py-1 rounded-full bg-surface-alt font-bold text-primary text-[11px]">
                                Navbar Publik
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex flex-col gap-3">
                            <div className="flex items-center justify-between gap-3">
                                <span className="font-bold text-primary text-xs">
                                    Tombol Utama Navbar (Solid Accent Pill)
                                </span>
                                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                                    <span className="text-[11px] font-semibold text-primary-soft">Tampilkan</span>
                                    <span className="relative inline-flex items-center shrink-0">
                                        <input
                                            type="checkbox"
                                            checked={data.cta_active}
                                            onChange={(e) => setData('cta_active', e.target.checked)}
                                            className="peer sr-only"
                                        />
                                        <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                        <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                                    </span>
                                </label>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                                <div className="sm:col-span-5 flex flex-col gap-1">
                                    <label htmlFor="cta_label" className="font-bold text-primary text-[11px]">
                                        Teks Tombol
                                    </label>
                                    <input
                                        id="cta_label"
                                        type="text"
                                        value={data.cta_label}
                                        onChange={(e) => setData('cta_label', e.target.value)}
                                        className="h-10 px-4 rounded-full bg-white border border-surface-alt text-xs font-semibold text-primary focus:outline-none focus:border-primary"
                                    />
                                </div>
                                <div className="sm:col-span-7 flex flex-col gap-1">
                                    <label htmlFor="cta_url" className="font-bold text-primary text-[11px]">
                                        URL Tujuan
                                    </label>
                                    <input
                                        id="cta_url"
                                        type="text"
                                        value={data.cta_url}
                                        onChange={(e) => setData('cta_url', e.target.value)}
                                        className="h-10 px-4 rounded-full bg-white border border-surface-alt text-xs text-primary-soft focus:outline-none focus:border-primary"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                            <span className="font-bold text-primary text-xs">Daftar Tautan Dropdown Portal</span>
                            <button
                                type="button"
                                onClick={addPortal}
                                className="px-3.5 py-1.5 rounded-full bg-surface-alt hover:bg-accent/30 font-bold text-primary text-[11px] transition-colors cursor-pointer"
                            >
                                <span>+ Tambah Portal</span>
                            </button>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            {data.portal.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-background/80 border border-surface-alt"
                                >
                                    <img
                                        src="/images/admin/hero/drag.svg"
                                        alt=""
                                        width={15}
                                        height={15}
                                        className="w-4 h-4 shrink-0 opacity-60"
                                    />
                                    <input
                                        type="text"
                                        required
                                        value={item.label}
                                        onChange={(e) => updatePortal(idx, 'label', e.target.value)}
                                        placeholder="Label Portal"
                                        className="w-full sm:w-44 h-9 px-3.5 rounded-full bg-white border border-surface-alt text-xs font-semibold text-primary focus:outline-none focus:border-primary"
                                    />
                                    <input
                                        type="text"
                                        required
                                        value={item.url}
                                        onChange={(e) => updatePortal(idx, 'url', e.target.value)}
                                        placeholder="https://..."
                                        className="flex-1 min-w-0 h-9 px-3.5 rounded-full bg-white border border-surface-alt text-xs text-primary-soft focus:outline-none focus:border-primary"
                                    />
                                    <span className="px-2.5 py-1 rounded-full bg-surface-alt text-[10px] font-bold text-primary shrink-0">
                                        Tab Baru
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => removePortal(idx)}
                                        className="p-1.5 rounded-lg hover:bg-red-50 shrink-0 cursor-pointer"
                                        aria-label="Hapus portal"
                                    >
                                        <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Card 2: Daftar Tautan Kolom Kanan Footer */}
                    <section className="bg-white border border-surface-alt rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                            <h2 className="font-bold text-primary text-lg">Daftar Tautan Kolom Kanan Footer</h2>
                            <p className="text-xs text-primary-soft">
                                Seret baris untuk mengatur urutan tautan lembaga &amp; layanan di bagian bawah situs.
                            </p>
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={addFooterLink}
                                className="px-4 py-2 rounded-full bg-accent hover:bg-accent-hover font-bold text-primary-deep text-xs transition-colors cursor-pointer"
                            >
                                <span>+ Tambah Tautan Footer</span>
                            </button>
                        </div>

                        <div className="flex flex-col gap-2.5">
                            {data.footer_links.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-background/80 border border-surface-alt"
                                >
                                    <img
                                        src="/images/admin/hero/drag.svg"
                                        alt=""
                                        width={15}
                                        height={15}
                                        className="w-4 h-4 shrink-0 opacity-60"
                                    />
                                    <input
                                        type="text"
                                        required
                                        value={item.label}
                                        onChange={(e) => updateFooterLink(idx, 'label', e.target.value)}
                                        placeholder="Nama Lembaga / Tautan"
                                        className="w-full sm:w-44 h-9 px-3.5 rounded-full bg-white border border-surface-alt text-xs font-semibold text-primary focus:outline-none focus:border-primary"
                                    />
                                    <input
                                        type="text"
                                        required
                                        value={item.url}
                                        onChange={(e) => updateFooterLink(idx, 'url', e.target.value)}
                                        placeholder="https://..."
                                        className="flex-1 min-w-0 h-9 px-3.5 rounded-full bg-white border border-surface-alt text-xs text-primary-soft focus:outline-none focus:border-primary"
                                    />
                                    <label className="relative inline-flex items-center shrink-0 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={Boolean(item.is_active)}
                                            onChange={(e) => updateFooterLink(idx, 'is_active', e.target.checked)}
                                            className="peer sr-only"
                                        />
                                        <span className="w-9 h-5 rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                        <span className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-4 transition-all" />
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => removeFooterLink(idx)}
                                        className="p-1.5 rounded-lg hover:bg-red-50 shrink-0 cursor-pointer"
                                        aria-label="Hapus tautan footer"
                                    >
                                        <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Pratinjau & Opsi (5 kolom) */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-bold text-primary text-lg">Pratinjau Navbar &amp; Footer</h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-xs">
                                Navigasi Publik
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background border border-surface-alt p-4 flex flex-col gap-3">
                            {/* Mini Navbar */}
                            <div className="rounded-xl bg-white border border-surface-alt px-3 py-2 flex items-center justify-between gap-2 text-[10px]">
                                <div className="flex items-center gap-1.5 min-w-0">
                                    <img
                                        src={schoolLogoUrl || '/images/logo-mtsru.png'}
                                        alt="Logo"
                                        className="w-5 h-5 object-contain rounded-full shrink-0"
                                    />
                                    <span className="font-bold text-primary uppercase truncate">
                                        {shortSchoolName}
                                    </span>
                                    <span className="text-primary-soft hidden sm:inline">Beranda...</span>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                    {data.show_portal_dropdown && data.portal.length > 0 && (
                                        <span className="px-2 py-0.5 rounded-full bg-background border border-surface-alt text-primary font-semibold">
                                            Portal &#9662;
                                        </span>
                                    )}
                                    {data.cta_active && (
                                        <span className="px-2.5 py-0.5 rounded-full bg-accent text-primary-deep font-bold">
                                            {data.cta_label}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Mini Dark Footer Lembaga & Portal */}
                            {activeFooterLinks.length > 0 ? (
                                <div className="rounded-xl bg-primary-deep text-background p-4 flex flex-col gap-2">
                                    <p className="font-bold text-accent text-[11px]">Lembaga &amp; Portal</p>
                                    <ul className="space-y-1 text-[11px] text-surface-alt/90">
                                        {activeFooterLinks.map((item, idx) => (
                                            <li key={idx} className="flex items-center gap-1">
                                                <span>{item.label}</span>
                                                {data.show_external_arrow && (
                                                    <span className="text-accent text-[10px]">&#8599;</span>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : (
                                <p className="text-[11px] text-center italic text-primary-soft py-2">
                                    Tidak ada tautan eksternal footer yang aktif.
                                </p>
                            )}
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
                        <h2 className="font-bold text-primary text-lg pb-1">Opsi Keamanan &amp; Tampilan Tautan</h2>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px]">
                                    Buka Tautan Eksternal di Tab Baru
                                </span>
                                <span className="text-xs text-primary-soft">
                                    Otomatis tambahkan target=&quot;_blank&quot; untuk domain luar
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.open_new_tab}
                                    onChange={(e) => setData('open_new_tab', e.target.checked)}
                                    className="peer sr-only"
                                />
                                <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                            </span>
                        </label>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px]">
                                    Tampilkan Ikon Panah Keluar (&#8599;)
                                </span>
                                <span className="text-xs text-primary-soft">
                                    Beri penanda visual pada tautan yang menuju situs eksternal
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.show_external_arrow}
                                    onChange={(e) => setData('show_external_arrow', e.target.checked)}
                                    className="peer sr-only"
                                />
                                <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                            </span>
                        </label>

                        <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-primary text-[13px]">
                                    Tampilkan Menu Dropdown Portal
                                </span>
                                <span className="text-xs text-primary-soft">
                                    Kelompokkan LMS &amp; portal internal di samping tombol PSB
                                </span>
                            </div>
                            <span className="relative inline-flex items-center shrink-0">
                                <input
                                    type="checkbox"
                                    checked={data.show_portal_dropdown}
                                    onChange={(e) => setData('show_portal_dropdown', e.target.checked)}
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
