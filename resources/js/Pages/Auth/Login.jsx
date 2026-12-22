import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login');
    };

    const firstError = Object.values(errors)[0];

    return (
        <>
            <Head title="Masuk ke Akun Admin" />
            <div className="min-h-screen w-full flex flex-col lg:flex-row bg-background font-sans antialiased text-text-main">
                {/* 1. LEFT BRAND & VISUAL PANEL */}
                <aside className="relative lg:w-[45%] lg:min-h-screen bg-primary-deep flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-10 lg:py-14 overflow-hidden shrink-0">
                    <div className="absolute inset-0 pointer-events-none select-none">
                        <img
                            src="/images/auth/bg-school.png"
                            alt=""
                            className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
                        />
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundImage:
                                    'linear-gradient(160deg, rgba(26, 41, 15, 0.94) 0%, rgba(52, 79, 31, 0.92) 100%)',
                            }}
                        />
                        <img
                            src="/images/auth/bg-lines.svg"
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>

                    <div className="relative z-10 flex items-center gap-3.5">
                        <img
                            src="/images/logo-mtsru.png"
                            alt="Logo MTS Riyadlul Ulum"
                            className="w-11 h-11 object-contain shrink-0"
                        />
                        <div className="flex flex-col">
                            <span className="font-bold text-background text-[15px] tracking-[0.75px] leading-5 uppercase">
                                MTS RIYADLUL ULUM
                            </span>
                            <span className="font-semibold text-surface-alt text-xs leading-4 mt-0.5">
                                Sistem Informasi &amp; Manajemen Sekolah
                            </span>
                        </div>
                    </div>

                    <div className="relative z-10 max-w-[440px] py-10 lg:py-12 flex flex-col gap-4">
                        <div className="inline-flex items-center gap-2 self-start px-[15px] py-[7px] rounded-full bg-surface-alt/10 border border-surface-alt/20 backdrop-blur-[4px]">
                            <img
                                src="/images/auth/icon-shield.svg"
                                alt=""
                                width={15}
                                height={15}
                                className="w-[15px] h-[15px] shrink-0"
                            />
                            <span className="font-semibold text-surface-alt text-xs leading-4">
                                Portal Administrator Resmi
                            </span>
                        </div>

                        <h2 className="font-extrabold text-background text-3xl sm:text-[44px] leading-tight sm:leading-[53px] tracking-[-0.8px]">
                            Kelola Konten &amp; Data Sekolah dalam{' '}
                            <span className="text-accent">Satu Pintu.</span>
                        </h2>

                        <p className="font-semibold text-surface-alt text-sm leading-[22.75px]">
                            Akses khusus staf tata usaha, operator akademik, dan tim publikasi untuk memperbarui berita, PSB, prestasi, serta data kelembagaan.
                        </p>
                    </div>

                    <div className="relative z-10 border-t border-surface-alt/15 pt-5">
                        <p className="font-semibold text-surface-alt/85 text-xs leading-4">
                            Belajar, Berkarya, Berprestasi &middot; Akreditasi A &middot; ISO 9001:2015
                        </p>
                    </div>
                </aside>

                {/* 2. RIGHT LOGIN FORM WORKSPACE */}
                <main className="relative lg:w-[55%] flex-1 flex flex-col justify-between bg-background px-6 sm:px-12 lg:px-16 py-8 lg:py-10">
                    <div className="flex items-center justify-between w-full">
                        <a href="/" className="font-medium text-sm text-primary-soft hover:text-primary transition-colors" />
                        <span className="inline-flex items-center px-3 py-1 rounded-full font-semibold text-xs text-primary">
                            Admin Panel v2.6
                        </span>
                    </div>

                    <div className="flex-1 flex items-center justify-center py-8">
                        <div className="w-full max-w-[460px] bg-white border border-surface-alt rounded-[24px] px-6 sm:px-[41px] py-9 sm:py-[45px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center">
                                    <img
                                        src="/images/auth/icon-lock-badge.svg"
                                        alt=""
                                        width={24}
                                        height={24}
                                        className="w-6 h-6"
                                    />
                                </div>

                                <h1 className="mt-2 font-extrabold text-primary text-2xl leading-[30px] tracking-[-0.6px]">
                                    Masuk ke Akun Admin
                                </h1>

                                <p className="font-normal text-primary-soft text-[13px] leading-[21.13px]">
                                    Silakan masukkan email institusi atau username dan kata sandi Anda.
                                </p>
                            </div>

                            {firstError && (
                                <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
                                    {firstError}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-1">
                                <div className="flex flex-col gap-2">
                                    <label
                                        htmlFor="email"
                                        className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]"
                                    >
                                        Email Institusi / Username
                                    </label>
                                    <div
                                        className={`flex items-center gap-3 h-12 px-[17px] rounded-[24px] bg-background/60 border ${
                                            errors.email ? 'border-red-400' : 'border-surface-alt'
                                        } focus-within:border-primary focus-within:bg-white transition-colors`}
                                    >
                                        <img
                                            src="/images/auth/icon-mail.svg"
                                            alt=""
                                            width={18}
                                            height={18}
                                            className="w-[18px] h-[18px] shrink-0"
                                        />
                                        <input
                                            id="email"
                                            type="text"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            required
                                            autoFocus
                                            autoComplete="username"
                                            placeholder="admin@mtsriyadlululum.sch.id"
                                            className="w-full bg-transparent text-sm font-semibold text-primary placeholder:text-primary-soft/60 focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center justify-between">
                                        <label
                                            htmlFor="password"
                                            className="font-bold text-primary text-[13px] tracking-[1.04px] leading-[18px]"
                                        >
                                            Kata Sandi
                                        </label>
                                        <a href="#" className="font-semibold text-xs text-accent-dark hover:underline">
                                            Lupa kata sandi?
                                        </a>
                                    </div>
                                    <div
                                        className={`flex items-center gap-3 h-12 px-[17px] rounded-[24px] bg-background/60 border ${
                                            errors.password ? 'border-red-400' : 'border-surface-alt'
                                        } focus-within:border-primary focus-within:bg-white transition-colors`}
                                    >
                                        <img
                                            src="/images/auth/icon-lock-input.svg"
                                            alt=""
                                            width={18}
                                            height={18}
                                            className="w-[18px] h-[18px] shrink-0"
                                        />
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            required
                                            autoComplete="current-password"
                                            placeholder="••••••••••••"
                                            className="w-full bg-transparent text-sm font-semibold text-primary placeholder:text-primary-soft/60 focus:outline-none"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((prev) => !prev)}
                                            aria-label="Tampilkan atau sembunyikan kata sandi"
                                            className="shrink-0 p-1 text-primary-soft hover:text-primary focus:outline-none"
                                        >
                                            <img
                                                src="/images/auth/icon-eye.svg"
                                                alt=""
                                                width={18}
                                                height={18}
                                                className="w-[18px] h-[18px]"
                                            />
                                        </button>
                                    </div>
                                </div>

                                <label htmlFor="remember" className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                                    <span className="relative inline-flex items-center justify-center w-[18px] h-[18px]">
                                        <input
                                            id="remember"
                                            type="checkbox"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                            className="peer sr-only"
                                        />
                                        <span className="w-[18px] h-[18px] rounded-[8px] border border-primary/30 bg-white peer-checked:bg-primary peer-checked:border-primary peer-checked:[&>img]:opacity-100 transition-colors flex items-center justify-center">
                                            <img
                                                src="/images/auth/icon-check.svg"
                                                alt=""
                                                width={14}
                                                height={14}
                                                className="w-3.5 h-3.5 opacity-0 transition-opacity"
                                            />
                                        </span>
                                    </span>
                                    <span className="font-normal text-[13px] text-primary-soft leading-[18px]">
                                        Ingat sesi masuk saya di perangkat ini
                                    </span>
                                </label>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full h-12 rounded-[24px] bg-primary hover:bg-primary-hover disabled:opacity-60 active:scale-[0.99] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.08)] flex items-center justify-center gap-2.5 font-bold text-[15px] text-background"
                                    >
                                        <span>{processing ? 'Memproses...' : 'Masuk ke Dashboard'}</span>
                                        <img
                                            src="/images/auth/icon-arrow-right.svg"
                                            alt=""
                                            width={18}
                                            height={18}
                                            className="w-[18px] h-[18px]"
                                        />
                                    </button>
                                </div>
                            </form>

                            <div className="rounded-[24px] bg-surface-alt/50 border border-surface-alt p-[15px] flex items-start gap-2.5">
                                <img
                                    src="/images/auth/icon-shield-info.svg"
                                    alt=""
                                    width={16}
                                    height={16}
                                    className="w-4 h-4 shrink-0 mt-0.5"
                                />
                                <p className="font-semibold text-xs text-primary-soft leading-[19.5px]">
                                    Aktivitas login dicatat untuk keamanan sistem. Hubungi Tim IT Sekolah jika mengalami kendala akses.
                                </p>
                            </div>
                        </div>
                    </div>

                    <footer className="text-center">
                        <p className="font-semibold text-xs text-primary-soft leading-4">
                            &copy; {new Date().getFullYear()} MTS Riyadlul Ulum &middot; Hak Cipta Dilindungi Undang-Undang
                        </p>
                    </footer>
                </main>
            </div>
        </>
    );
}
