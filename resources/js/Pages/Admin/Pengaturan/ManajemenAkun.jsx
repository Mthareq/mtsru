import { useState } from 'react';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

const ROLE_LABELS = {
    super_admin: 'Super Admin',
    editor_publikasi: 'Editor Berita & Galeri',
    operator_ppdb: 'Operator PSB',
    operator_kesiswaan: 'Operator Ekskul & Prestasi',
};

export default function ManajemenAkun({
    accounts = [],
    currentAdminId = null,
    search = '',
    totalAccounts = 0,
    superAdminCount = 0,
    operatorCount = 0,
    twoFactorPercent = 0,
    loginLogs = [],
    require2fa = true,
    restrictDomain = true,
    idleTimeout = 60,
}) {
    const { props } = usePage();
    const pageErrors = props.errors || {};
    const firstPageError = Object.values(pageErrors)[0];

    const [searchTerm, setSearchTerm] = useState(search);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showLogsModal, setShowLogsModal] = useState(false);
    const [editingAccount, setEditingAccount] = useState(null);
    const [resettingAccount, setResettingAccount] = useState(null);

    const [secRequire2fa, setSecRequire2fa] = useState(Boolean(require2fa));
    const [secRestrictDomain, setSecRestrictDomain] = useState(Boolean(restrictDomain));
    const [secIdleTimeout, setSecIdleTimeout] = useState(Number(idleTimeout) || 60);

    const addForm = useForm({
        name: '',
        email: '',
        role: 'super_admin',
        password: '',
        is_active: true,
        two_factor_enabled: true,
    });

    const editForm = useForm({
        name: '',
        email: '',
        role: 'editor_publikasi',
        password: '',
        is_active: true,
        two_factor_enabled: true,
    });

    const resetForm = useForm({
        password: '',
    });

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        router.get(
            '/admin/pengaturan/akun',
            searchTerm.trim() ? { q: searchTerm.trim() } : {},
            { preserveState: true }
        );
    };

    const handleOpenEdit = (acc) => {
        setEditingAccount(acc);
        editForm.setData({
            name: acc.name || '',
            email: acc.email || '',
            role: acc.role || 'editor_publikasi',
            password: '',
            is_active: Boolean(acc.is_active),
            two_factor_enabled: Boolean(acc.two_factor_enabled),
        });
        editForm.clearErrors();
    };

    const handleOpenReset = (acc) => {
        setResettingAccount(acc);
        resetForm.setData({ password: '' });
        resetForm.clearErrors();
    };

    const handleAddSubmit = (e) => {
        e.preventDefault();
        addForm.post('/admin/pengaturan/akun', {
            preserveScroll: true,
            onSuccess: () => {
                setShowAddModal(false);
                addForm.reset();
            },
        });
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        if (!editingAccount) return;
        editForm.put(`/admin/pengaturan/akun/${editingAccount.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setEditingAccount(null);
            },
        });
    };

    const handleResetSubmit = (e) => {
        e.preventDefault();
        if (!resettingAccount) return;
        resetForm.post(`/admin/pengaturan/akun/${resettingAccount.id}/reset-password`, {
            preserveScroll: true,
            onSuccess: () => {
                setResettingAccount(null);
                resetForm.reset();
            },
        });
    };

    const handleToggleStatus = (acc) => {
        router.post(`/admin/pengaturan/akun/${acc.id}/status`, {}, { preserveScroll: true });
    };

    const handleDeleteAccount = (acc) => {
        if (!window.confirm(`Hapus akun ${acc.name}?`)) return;
        router.delete(`/admin/pengaturan/akun/${acc.id}`, { preserveScroll: true });
    };

    const saveSecurityPolicy = (nextRequire2fa, nextRestrictDomain, nextIdleTimeout) => {
        router.put(
            '/admin/pengaturan/akun/keamanan/simpan',
            {
                require_2fa: nextRequire2fa ? 1 : 0,
                restrict_domain: nextRestrictDomain ? 1 : 0,
                idle_timeout: nextIdleTimeout,
            },
            { preserveScroll: true }
        );
    };

    const getInitials = (name) => {
        const parts = (name || '')
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w.charAt(0).toUpperCase());
        return parts.join('') || 'AD';
    };

    const topbarActions = (
        <>
            <button
                type="button"
                onClick={() => setShowLogsModal(true)}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-white border border-surface-alt hover:border-primary font-bold text-primary text-xs transition-colors cursor-pointer"
            >
                <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Log Aktivitas Login</span>
            </button>

            <button
                type="button"
                onClick={() => {
                    addForm.clearErrors();
                    setShowAddModal(true);
                }}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary hover:bg-primary-hover shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-background text-[13px] tracking-[1.04px] transition-colors cursor-pointer"
            >
                <span>+ Tambah Akun Admin</span>
            </button>
        </>
    );

    const tabs = [
        { label: 'Identitas & Kontak Sekolah', href: '/admin/pengaturan/identitas', active: false },
        { label: 'Tautan Navigasi Eksternal', href: '/admin/pengaturan/tautan', active: false },
        { label: 'Manajemen Akun Admin', href: '/admin/pengaturan/akun', active: true },
    ];

    return (
        <AdminLayout
            title="Manajemen Akun Admin & Hak Akses — MTS Riyadlul Ulum"
            breadcrumb="Admin Panel / Pengaturan / Kontak, Footer & Akun / Manajemen Akun Admin"
            pageTitle="Manajemen Akun Admin & Hak Akses"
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

            {firstPageError && (
                <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
                    {firstPageError}
                </div>
            )}

            {/* 4 Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="bg-white border border-surface-alt rounded-2xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-3">
                    <div>
                        <p className="text-[11px] font-semibold text-primary-soft">Total Akun Pengelola</p>
                        <p className="text-2xl font-bold text-primary mt-1">{totalAccounts} Akun</p>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-primary text-background flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </span>
                </div>

                <div className="bg-white border border-surface-alt rounded-2xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-3">
                    <div>
                        <p className="text-[11px] font-semibold text-primary-soft">Super Admin</p>
                        <p className="text-2xl font-bold text-accent-dark mt-1">{superAdminCount} Akun</p>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-background border border-surface-alt text-accent-dark flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </span>
                </div>

                <div className="bg-white border border-surface-alt rounded-2xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-3">
                    <div>
                        <p className="text-[11px] font-semibold text-primary-soft">Operator Modul</p>
                        <p className="text-2xl font-bold text-primary mt-1">{operatorCount} Akun</p>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-background border border-surface-alt text-primary flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </span>
                </div>

                <div className="bg-white border border-surface-alt rounded-2xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between gap-3">
                    <div>
                        <p className="text-[11px] font-semibold text-primary-soft">Proteksi 2FA Aktif</p>
                        <p className="text-2xl font-bold text-primary mt-1">{twoFactorPercent}%</p>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-background border border-surface-alt text-primary flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* KOLOM KIRI: Daftar Akun Staf & Operator CMS (8 kolom) */}
                <div className="lg:col-span-8">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <h2 className="font-bold text-primary text-lg">Daftar Akun Staf &amp; Operator CMS</h2>
                                <p className="text-xs text-primary-soft">
                                    Kelola kredensial login, peran modul, dan status aktif pengurus situs.
                                </p>
                            </div>

                            <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-56">
                                <input
                                    type="search"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Cari nama atau email..."
                                    className="w-full h-10 pl-9 pr-4 rounded-full bg-background/80 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                                <svg
                                    className="w-4 h-4 text-primary-soft absolute left-3 top-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </form>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-surface-alt text-[10px] font-bold uppercase tracking-wider text-primary-soft">
                                        <th className="py-3 pr-3">Pengguna &amp; Email</th>
                                        <th className="py-3 px-2">Peran / Hak Akses</th>
                                        <th className="py-3 px-2">Login Terakhir</th>
                                        <th className="py-3 px-2">Status</th>
                                        <th className="py-3 pl-2 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-surface-alt/70 text-xs">
                                    {accounts.length > 0 ? (
                                        accounts.map((acc) => {
                                            const isSuper = acc.role === 'super_admin';
                                            return (
                                                <tr key={acc.id}>
                                                    <td className="py-3.5 pr-3">
                                                        <div className="flex items-center gap-3">
                                                            <span
                                                                className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${
                                                                    isSuper
                                                                        ? 'bg-primary text-background'
                                                                        : 'bg-surface-alt text-primary'
                                                                }`}
                                                            >
                                                                {getInitials(acc.name)}
                                                            </span>
                                                            <div className="min-w-0">
                                                                <p className="font-bold text-primary truncate">{acc.name}</p>
                                                                <p className="text-[11px] text-primary-soft truncate">{acc.email}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-3.5 px-2">
                                                        <span
                                                            className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold ${
                                                                isSuper
                                                                    ? 'bg-accent/20 text-accent-dark'
                                                                    : 'bg-surface-alt/80 text-primary'
                                                            }`}
                                                        >
                                                            {ROLE_LABELS[acc.role] ?? acc.role}
                                                        </span>
                                                    </td>
                                                    <td className="py-3.5 px-2 text-[11px] text-primary whitespace-nowrap">
                                                        {acc.last_login_formatted ? (
                                                            <span>{acc.last_login_formatted}</span>
                                                        ) : (
                                                            <span className="text-primary-soft/70 italic">Belum pernah</span>
                                                        )}
                                                    </td>
                                                    <td className="py-3.5 px-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleToggleStatus(acc)}
                                                            title={acc.is_active ? 'Nonaktifkan akun' : 'Aktifkan akun'}
                                                            className="relative inline-flex items-center cursor-pointer"
                                                        >
                                                            <span
                                                                className={`w-9 h-5 rounded-full transition-colors ${
                                                                    acc.is_active ? 'bg-primary' : 'bg-surface-alt'
                                                                }`}
                                                            />
                                                            <span
                                                                className={`absolute top-0.5 w-4 h-4 rounded-full shadow-sm transition-all ${
                                                                    acc.is_active
                                                                        ? 'left-[18px] bg-accent'
                                                                        : 'left-0.5 bg-white'
                                                                }`}
                                                            />
                                                        </button>
                                                    </td>
                                                    <td className="py-3.5 pl-2">
                                                        <div className="flex items-center justify-end gap-1.5">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleOpenReset(acc)}
                                                                className="p-1.5 rounded-lg hover:bg-background text-primary cursor-pointer"
                                                                title="Reset Password"
                                                            >
                                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                                                                </svg>
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleOpenEdit(acc)}
                                                                className="p-1.5 rounded-lg hover:bg-background text-primary cursor-pointer"
                                                                title="Edit Akun"
                                                            >
                                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                                </svg>
                                                            </button>
                                                            {currentAdminId !== acc.id && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleDeleteAccount(acc)}
                                                                    className="p-1.5 rounded-lg hover:bg-red-50 cursor-pointer"
                                                                    title="Hapus Akun"
                                                                >
                                                                    <img src="/images/admin/hero/trash.svg" alt="" width={16} height={16} className="w-4 h-4" />
                                                                </button>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="py-8 text-center text-xs italic text-primary-soft">
                                                Tidak ada akun admin yang ditemukan.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>

                {/* KOLOM KANAN: Hak Akses & Kebijakan Keamanan (4 kolom) */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2 pb-1">
                            <h2 className="font-bold text-primary text-lg">Ringkasan Hak Akses Modul</h2>
                            <span className="px-2.5 py-0.5 rounded-full bg-surface-alt font-semibold text-primary text-[11px]">
                                4 Peran
                            </span>
                        </div>

                        <div className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex flex-col gap-1">
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-bold text-primary text-xs">Super Admin</span>
                                <span className="px-2.5 py-0.5 rounded-full bg-accent/20 text-accent-dark font-bold text-[10px]">
                                    Akses Penuh
                                </span>
                            </div>
                            <p className="text-[11px] text-primary-soft">
                                Kelola seluruh halaman, akun admin, pengaturan footer &amp; identitas sekolah.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex flex-col gap-1">
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-bold text-primary text-xs">Editor Berita &amp; Galeri</span>
                                <span className="px-2.5 py-0.5 rounded-full bg-surface-alt text-primary font-bold text-[10px]">
                                    Publikasi
                                </span>
                            </div>
                            <p className="text-[11px] text-primary-soft">
                                Tulis &amp; terbitkan artikel berita, unggah album foto, dan atur widget Instagram.
                            </p>
                        </div>

                        <div className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex flex-col gap-1">
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-bold text-primary text-xs">Operator PSB &amp; Kesiswaan</span>
                                <span className="px-2.5 py-0.5 rounded-full bg-surface-alt text-primary font-bold text-[10px]">
                                    Terbatas
                                </span>
                            </div>
                            <p className="text-[11px] text-primary-soft">
                                Pembaruan jadwal/biaya PSB, unit ekstrakurikuler, serta catatan prestasi siswa.
                            </p>
                        </div>
                    </section>

                    <section className="bg-white border border-surface-alt rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
                        <h2 className="font-bold text-primary text-lg pb-1">Kebijakan Keamanan Portal CMS</h2>

                        <div className="flex flex-col gap-3">
                            <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-3 cursor-pointer select-none">
                                <div className="flex flex-col gap-0.5">
                                    <span className="font-bold text-primary text-xs">
                                        Wajib Verifikasi 2 Langkah (2FA)
                                    </span>
                                    <span className="text-[11px] text-primary-soft">
                                        Kirim kode OTP ke email institusi saat login perangkat baru
                                    </span>
                                </div>
                                <span className="relative inline-flex items-center shrink-0">
                                    <input
                                        type="checkbox"
                                        checked={secRequire2fa}
                                        onChange={(e) => {
                                            const next = e.target.checked;
                                            setSecRequire2fa(next);
                                            saveSecurityPolicy(next, secRestrictDomain, secIdleTimeout);
                                        }}
                                        className="peer sr-only"
                                    />
                                    <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                    <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                                </span>
                            </label>

                            <label className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-3 cursor-pointer select-none">
                                <div className="flex flex-col gap-0.5">
                                    <span className="font-bold text-primary text-xs">
                                        Batasi Domain Email Institusi
                                    </span>
                                    <span className="text-[11px] text-primary-soft">
                                        Hanya izinkan email resmi @mtsriyadlululum.sch.id
                                    </span>
                                </div>
                                <span className="relative inline-flex items-center shrink-0">
                                    <input
                                        type="checkbox"
                                        checked={secRestrictDomain}
                                        onChange={(e) => {
                                            const next = e.target.checked;
                                            setSecRestrictDomain(next);
                                            saveSecurityPolicy(secRequire2fa, next, secIdleTimeout);
                                        }}
                                        className="peer sr-only"
                                    />
                                    <span className="w-10 h-[22px] rounded-full bg-surface-alt peer-checked:bg-primary transition-colors" />
                                    <span className="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-accent peer-checked:translate-x-[18px] transition-all" />
                                </span>
                            </label>

                            <div className="rounded-2xl bg-background/80 border border-surface-alt p-4 flex items-center justify-between gap-3">
                                <div className="flex flex-col gap-0.5">
                                    <span className="font-bold text-primary text-xs">Logout Otomatis Saat Diam</span>
                                    <span className="text-[11px] text-primary-soft">
                                        Kunci sesi admin setelah tidak aktif
                                    </span>
                                </div>
                                <select
                                    value={secIdleTimeout}
                                    onChange={(e) => {
                                        const next = Number(e.target.value);
                                        setSecIdleTimeout(next);
                                        saveSecurityPolicy(secRequire2fa, secRestrictDomain, next);
                                    }}
                                    className="h-9 px-3 rounded-full bg-white border border-surface-alt text-xs font-bold text-primary focus:outline-none focus:border-primary"
                                >
                                    {[15, 30, 60, 120].map((mins) => (
                                        <option key={mins} value={mins}>
                                            {mins} Menit
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Modal Tambah Akun Admin */}
            {showAddModal && (
                <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4">
                    <div className="bg-white border border-surface-alt rounded-2xl w-full max-w-md p-6 shadow-xl">
                        <div className="flex items-center justify-between pb-3 border-b border-surface-alt">
                            <h3 className="font-bold text-primary text-base">Tambah Akun Admin</h3>
                            <button
                                type="button"
                                onClick={() => setShowAddModal(false)}
                                className="text-primary-soft hover:text-primary font-bold text-lg cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>

                        <form onSubmit={handleAddSubmit} className="mt-4 flex flex-col gap-3">
                            {Object.values(addForm.errors)[0] && (
                                <p className="text-xs font-semibold text-red-600">{Object.values(addForm.errors)[0]}</p>
                            )}
                            <div className="flex flex-col gap-1">
                                <label className="font-bold text-primary text-xs">Nama Lengkap</label>
                                <input
                                    type="text"
                                    required
                                    value={addForm.data.name}
                                    onChange={(e) => addForm.setData('name', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="font-bold text-primary text-xs">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={addForm.data.email}
                                    onChange={(e) => addForm.setData('email', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="font-bold text-primary text-xs">Peran / Hak Akses</label>
                                <select
                                    value={addForm.data.role}
                                    onChange={(e) => addForm.setData('role', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                >
                                    {Object.entries(ROLE_LABELS).map(([val, label]) => (
                                        <option key={val} value={val}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="font-bold text-primary text-xs">Password (min. 8 karakter)</label>
                                <input
                                    type="password"
                                    minLength={8}
                                    required
                                    value={addForm.data.password}
                                    onChange={(e) => addForm.setData('password', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex items-center gap-4 pt-1 text-xs text-primary">
                                <label className="inline-flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={addForm.data.is_active}
                                        onChange={(e) => addForm.setData('is_active', e.target.checked)}
                                        className="accent-primary"
                                    />
                                    <span>Akun Aktif</span>
                                </label>
                                <label className="inline-flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={addForm.data.two_factor_enabled}
                                        onChange={(e) => addForm.setData('two_factor_enabled', e.target.checked)}
                                        className="accent-primary"
                                    />
                                    <span>Aktifkan 2FA</span>
                                </label>
                            </div>
                            <div className="flex justify-end gap-2 pt-3">
                                <button
                                    type="button"
                                    onClick={() => setShowAddModal(false)}
                                    className="h-9 px-4 rounded-full bg-white border border-surface-alt text-xs font-bold text-primary cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={addForm.processing}
                                    className="h-9 px-5 rounded-full bg-primary text-xs font-bold text-background cursor-pointer disabled:opacity-60"
                                >
                                    {addForm.processing ? 'Menyimpan...' : 'Simpan Akun'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Edit Akun Admin */}
            {editingAccount && (
                <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4">
                    <div className="bg-white border border-surface-alt rounded-2xl w-full max-w-md p-6 shadow-xl">
                        <div className="flex items-center justify-between pb-3 border-b border-surface-alt">
                            <h3 className="font-bold text-primary text-base">Edit Akun Admin</h3>
                            <button
                                type="button"
                                onClick={() => setEditingAccount(null)}
                                className="text-primary-soft hover:text-primary font-bold text-lg cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>

                        <form onSubmit={handleEditSubmit} className="mt-4 flex flex-col gap-3">
                            {Object.values(editForm.errors)[0] && (
                                <p className="text-xs font-semibold text-red-600">{Object.values(editForm.errors)[0]}</p>
                            )}
                            <div className="flex flex-col gap-1">
                                <label className="font-bold text-primary text-xs">Nama Lengkap</label>
                                <input
                                    type="text"
                                    required
                                    value={editForm.data.name}
                                    onChange={(e) => editForm.setData('name', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="font-bold text-primary text-xs">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={editForm.data.email}
                                    onChange={(e) => editForm.setData('email', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="font-bold text-primary text-xs">Peran / Hak Akses</label>
                                <select
                                    value={editForm.data.role}
                                    onChange={(e) => editForm.setData('role', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                >
                                    {Object.entries(ROLE_LABELS).map(([val, label]) => (
                                        <option key={val} value={val}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="font-bold text-primary text-xs">Password Baru (opsional)</label>
                                <input
                                    type="password"
                                    minLength={8}
                                    placeholder="Kosongkan jika tidak diubah"
                                    value={editForm.data.password}
                                    onChange={(e) => editForm.setData('password', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex items-center gap-4 pt-1 text-xs text-primary">
                                <label className="inline-flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={editForm.data.is_active}
                                        onChange={(e) => editForm.setData('is_active', e.target.checked)}
                                        className="accent-primary"
                                    />
                                    <span>Akun Aktif</span>
                                </label>
                                <label className="inline-flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={editForm.data.two_factor_enabled}
                                        onChange={(e) => editForm.setData('two_factor_enabled', e.target.checked)}
                                        className="accent-primary"
                                    />
                                    <span>Aktifkan 2FA</span>
                                </label>
                            </div>
                            <div className="flex justify-end gap-2 pt-3">
                                <button
                                    type="button"
                                    onClick={() => setEditingAccount(null)}
                                    className="h-9 px-4 rounded-full bg-white border border-surface-alt text-xs font-bold text-primary cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={editForm.processing}
                                    className="h-9 px-5 rounded-full bg-primary text-xs font-bold text-background cursor-pointer disabled:opacity-60"
                                >
                                    {editForm.processing ? 'Memperbarui...' : 'Perbarui Akun'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Reset Password */}
            {resettingAccount && (
                <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4">
                    <div className="bg-white border border-surface-alt rounded-2xl w-full max-w-sm p-6 shadow-xl">
                        <div className="flex items-center justify-between pb-3 border-b border-surface-alt">
                            <h3 className="font-bold text-primary text-base">Reset Password</h3>
                            <button
                                type="button"
                                onClick={() => setResettingAccount(null)}
                                className="text-primary-soft hover:text-primary font-bold text-lg cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>

                        <form onSubmit={handleResetSubmit} className="mt-4 flex flex-col gap-3">
                            {Object.values(resetForm.errors)[0] && (
                                <p className="text-xs font-semibold text-red-600">{Object.values(resetForm.errors)[0]}</p>
                            )}
                            <p className="text-xs text-primary-soft">
                                Atur ulang password untuk <strong className="text-primary">{resettingAccount.name}</strong>.
                            </p>
                            <div className="flex flex-col gap-1">
                                <label className="font-bold text-primary text-xs">Password Baru (min. 8 karakter)</label>
                                <input
                                    type="password"
                                    minLength={8}
                                    required
                                    value={resetForm.data.password}
                                    onChange={(e) => resetForm.setData('password', e.target.value)}
                                    className="h-10 px-4 rounded-full bg-background/70 border border-surface-alt text-xs text-primary focus:outline-none focus:border-primary"
                                />
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setResettingAccount(null)}
                                    className="h-9 px-4 rounded-full bg-white border border-surface-alt text-xs font-bold text-primary cursor-pointer"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={resetForm.processing}
                                    className="h-9 px-5 rounded-full bg-primary text-xs font-bold text-background cursor-pointer disabled:opacity-60"
                                >
                                    {resetForm.processing ? 'Mereset...' : 'Reset Password'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Log Aktivitas Login */}
            {showLogsModal && (
                <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4">
                    <div className="bg-white border border-surface-alt rounded-2xl w-full max-w-2xl p-6 shadow-xl max-h-[85vh] flex flex-col">
                        <div className="flex items-center justify-between pb-3 border-b border-surface-alt">
                            <h3 className="font-bold text-primary text-base">Log Aktivitas Login</h3>
                            <button
                                type="button"
                                onClick={() => setShowLogsModal(false)}
                                className="text-primary-soft hover:text-primary font-bold text-lg cursor-pointer"
                            >
                                &times;
                            </button>
                        </div>

                        <div className="mt-4 overflow-y-auto flex-1">
                            <table className="w-full text-left border-collapse text-xs">
                                <thead>
                                    <tr className="border-b border-surface-alt text-[10px] font-bold uppercase text-primary-soft">
                                        <th className="py-2 pr-2">Pengguna</th>
                                        <th className="py-2 px-2">IP &amp; Perangkat</th>
                                        <th className="py-2 px-2">Status</th>
                                        <th className="py-2 pl-2 text-right">Waktu</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-surface-alt/60">
                                    {loginLogs.length > 0 ? (
                                        loginLogs.map((log) => (
                                            <tr key={log.id}>
                                                <td className="py-2.5 pr-2 font-semibold text-primary">{log.user_name}</td>
                                                <td className="py-2.5 px-2 text-[11px] text-primary-soft">
                                                    {log.ip_address} &middot; {log.device_info}
                                                </td>
                                                <td className="py-2.5 px-2">
                                                    <span
                                                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                                            log.status === 'success'
                                                                ? 'bg-primary/10 text-primary'
                                                                : 'bg-red-50 text-red-700'
                                                        }`}
                                                    >
                                                        {String(log.status || '').toUpperCase()}
                                                    </span>
                                                </td>
                                                <td className="py-2.5 pl-2 text-right text-[11px] text-primary-soft">
                                                    {log.created_at_formatted}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="py-6 text-center italic text-primary-soft">
                                                Belum ada catatan aktivitas login.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
