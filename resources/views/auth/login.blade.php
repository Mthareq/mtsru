{{-- resources/views/auth/login.blade.php --}}
@extends('layouts.auth')

@section('title', 'Masuk ke Akun Admin — MTS Riyadlul Ulum')

@section('content')
<div class="min-h-screen w-full flex flex-col lg:flex-row bg-[#F9F5F0]">
    {{-- 1. LEFT BRAND & VISUAL PANEL (45% width on desktop) --}}
    <aside class="relative lg:w-[45%] lg:min-h-screen bg-[#1F3112] flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-10 lg:py-14 overflow-hidden shrink-0">
        {{-- Background Texture, Gradient Overlay & Decorative SVG Lines --}}
        <div class="absolute inset-0 pointer-events-none select-none">
            <img
                src="{{ asset('images/auth/bg-school.png') }}"
                alt=""
                class="w-full h-full object-cover opacity-20 mix-blend-luminosity"
            >
            <div
                class="absolute inset-0"
                style="background-image: linear-gradient(160deg, rgba(26, 41, 15, 0.94) 0%, rgba(52, 79, 31, 0.92) 100%);"
            ></div>
            <img
                src="{{ asset('images/auth/bg-lines.svg') }}"
                alt=""
                class="absolute inset-0 w-full h-full object-cover"
            >
        </div>

        {{-- Top Brand Header --}}
        <div class="relative z-10 flex items-center gap-3.5">
            <img
                src="{{ asset('images/logo-mtsru.png') }}"
                alt="Logo MTS Riyadlul Ulum"
                class="w-11 h-11 object-contain shrink-0"
            >
            <div class="flex flex-col">
                <span class="font-bold text-[#F9F5F0] text-[15px] tracking-[0.75px] leading-5 uppercase">
                    MTS RIYADLUL ULUM
                </span>
                <span class="font-semibold text-[#F2EAD3] text-xs leading-4 mt-0.5">
                    Sistem Informasi &amp; Manajemen Sekolah
                </span>
            </div>
        </div>

        {{-- Middle Welcome Copy --}}
        <div class="relative z-10 max-w-[440px] py-10 lg:py-12 flex flex-col gap-4">
            <div class="inline-flex items-center gap-2 self-start px-[15px] py-[7px] rounded-full bg-[#F2EAD3]/10 border border-[#F2EAD3]/20 backdrop-blur-[4px]">
                <img
                    src="{{ asset('images/auth/icon-shield.svg') }}"
                    alt=""
                    width="15"
                    height="15"
                    class="w-[15px] h-[15px] shrink-0"
                >
                <span class="font-semibold text-[#F2EAD3] text-xs leading-4">
                    Portal Administrator Resmi
                </span>
            </div>

            <h2 class="font-extrabold text-[#F9F5F0] text-3xl sm:text-[44px] leading-tight sm:leading-[53px] tracking-[-0.8px]">
                Kelola Konten &amp; Data Sekolah dalam
                <span class="text-[#F4991A]">Satu Pintu.</span>
            </h2>

            <p class="font-semibold text-[#F2EAD3] text-sm leading-[22.75px]">
                Akses khusus staf tata usaha, operator akademik, dan tim publikasi untuk memperbarui berita, PSB, prestasi, serta data kelembagaan.
            </p>
        </div>

        {{-- Bottom Institutional Footer --}}
        <div class="relative z-10 border-t border-[#F2EAD3]/15 pt-5">
            <p class="font-semibold text-[#F2EAD3]/85 text-xs leading-4">
                Belajar, Berkarya, Berprestasi &middot; Akreditasi A &middot; ISO 9001:2015
            </p>
        </div>
    </aside>

    {{-- 2. RIGHT LOGIN FORM WORKSPACE (55% width on desktop) --}}
    <main class="relative lg:w-[55%] flex-1 flex flex-col justify-between bg-[#F9F5F0] px-6 sm:px-12 lg:px-16 py-8 lg:py-10">
        {{-- Top Utility Bar --}}
        <div class="flex items-center justify-between w-full">
            <a
                href="{{ url('/') }}"
                class="font-medium text-sm text-[#4A6633] hover:text-[#344F1F] transition-colors"
            >
                
            </a>

            <span class="inline-flex items-center px-3 py-1 rounded-full font-semibold text-xs text-[#344F1F]">
                Admin Panel v2.6
            </span>
        </div>

        {{-- Center Login Card Container --}}
        <div class="flex-1 flex items-center justify-center py-8">
            <div class="w-full max-w-[460px] bg-white border border-[#F2EAD3] rounded-[24px] px-6 sm:px-[41px] py-9 sm:py-[45px] shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-6">
                {{-- Card Header --}}
                <div class="flex flex-col gap-2">
                    <div class="w-12 h-12 rounded-2xl bg-[#344F1F] flex items-center justify-center">
                        <img
                            src="{{ asset('images/auth/icon-lock-badge.svg') }}"
                            alt=""
                            width="24"
                            height="24"
                            class="w-6 h-6"
                        >
                    </div>

                    <h1 class="mt-2 font-extrabold text-[#344F1F] text-2xl leading-[30px] tracking-[-0.6px]">
                        Masuk ke Akun Admin
                    </h1>

                    <p class="font-normal text-[#4A6633] text-[13px] leading-[21.13px]">
                        Silakan masukkan email institusi atau username dan kata sandi Anda.
                    </p>
                </div>

                {{-- Error Alert --}}
                @if ($errors->any())
                    <div class="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-red-700">
                        {{ $errors->first() }}
                    </div>
                @endif

                {{-- Login Form --}}
                <form method="POST" action="{{ route('login.attempt') }}" class="flex flex-col gap-5 pt-1">
                    @csrf

                    {{-- Field 1: Email / Username --}}
                    <div class="flex flex-col gap-2">
                        <label for="email" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                            Email Institusi / Username
                        </label>
                        <div class="flex items-center gap-3 h-12 px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border {{ $errors->has('email') ? 'border-red-400' : 'border-[#F2EAD3]' }} focus-within:border-[#344F1F] focus-within:bg-white transition-colors">
                            <img
                                src="{{ asset('images/auth/icon-mail.svg') }}"
                                alt=""
                                width="18"
                                height="18"
                                class="w-[18px] h-[18px] shrink-0"
                            >
                            <input
                                id="email"
                                name="email"
                                type="text"
                                value="{{ old('email') }}"
                                required
                                autofocus
                                autocomplete="username"
                                placeholder="admin@mtsriyadlululum.sch.id"
                                class="w-full bg-transparent text-sm font-semibold text-[#344F1F] placeholder:text-[#4A6633]/60 focus:outline-none"
                            >
                        </div>
                    </div>

                    {{-- Field 2: Password --}}
                    <div class="flex flex-col gap-2">
                        <div class="flex items-center justify-between">
                            <label for="password" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                                Kata Sandi
                            </label>
                            <a href="#" class="font-semibold text-xs text-[#995A00] hover:underline">
                                Lupa kata sandi?
                            </a>
                        </div>
                        <div class="flex items-center gap-3 h-12 px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border {{ $errors->has('password') ? 'border-red-400' : 'border-[#F2EAD3]' }} focus-within:border-[#344F1F] focus-within:bg-white transition-colors">
                            <img
                                src="{{ asset('images/auth/icon-lock-input.svg') }}"
                                alt=""
                                width="18"
                                height="18"
                                class="w-[18px] h-[18px] shrink-0"
                            >
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                autocomplete="current-password"
                                placeholder="••••••••••••"
                                class="w-full bg-transparent text-sm font-semibold text-[#344F1F] placeholder:text-[#4A6633]/60 focus:outline-none"
                            >
                            <button
                                type="button"
                                id="toggle-password"
                                aria-label="Tampilkan atau sembunyikan kata sandi"
                                class="shrink-0 p-1 text-[#4A6633] hover:text-[#344F1F] focus:outline-none"
                            >
                                <img
                                    src="{{ asset('images/auth/icon-eye.svg') }}"
                                    alt=""
                                    width="18"
                                    height="18"
                                    class="w-[18px] h-[18px]"
                                >
                            </button>
                        </div>
                    </div>

                    {{-- Remember Session Row --}}
                    <label for="remember" class="inline-flex items-center gap-2.5 cursor-pointer select-none">
                        <span class="relative inline-flex items-center justify-center w-[18px] h-[18px]">
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                value="1"
                                {{ old('remember') ? 'checked' : '' }}
                                class="peer sr-only"
                            >
                            <span class="w-[18px] h-[18px] rounded-[8px] border border-[#344F1F]/30 bg-white peer-checked:bg-[#344F1F] peer-checked:border-[#344F1F] peer-checked:[&>img]:opacity-100 transition-colors flex items-center justify-center">
                                <img
                                    src="{{ asset('images/auth/icon-check.svg') }}"
                                    alt=""
                                    width="14"
                                    height="14"
                                    class="w-3.5 h-3.5 opacity-0 transition-opacity"
                                >
                            </span>
                        </span>
                        <span class="font-normal text-[13px] text-[#4A6633] leading-[18px]">
                            Ingat sesi masuk saya di perangkat ini
                        </span>
                    </label>

                    {{-- Primary Submit Button --}}
                    <div class="pt-2">
                        <button
                            type="submit"
                            class="w-full h-12 rounded-[24px] bg-[#344F1F] hover:bg-[#263B16] active:scale-[0.99] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.08)] flex items-center justify-center gap-2.5 font-bold text-[15px] text-[#F9F5F0]"
                        >
                            <span>Masuk ke Dashboard</span>
                            <img
                                src="{{ asset('images/auth/icon-arrow-right.svg') }}"
                                alt=""
                                width="18"
                                height="18"
                                class="w-[18px] h-[18px]"
                            >
                        </button>
                    </div>
                </form>

                {{-- Security Notice Box --}}
                <div class="rounded-[24px] bg-[#F2EAD3]/50 border border-[#F2EAD3] p-[15px] flex items-start gap-2.5">
                    <img
                        src="{{ asset('images/auth/icon-shield-info.svg') }}"
                        alt=""
                        width="16"
                        height="16"
                        class="w-4 h-4 shrink-0 mt-0.5"
                    >
                    <p class="font-semibold text-xs text-[#4A6633] leading-[19.5px]">
                        Aktivitas login dicatat untuk keamanan sistem. Hubungi Tim IT Sekolah jika mengalami kendala akses.
                    </p>
                </div>
            </div>
        </div>

        {{-- Footer Bottom Copyright Line --}}
        <footer class="text-center">
            <p class="font-semibold text-xs text-[#4A6633] leading-4">
                &copy; {{ date('Y') }} MTS Riyadlul Ulum &middot; Hak Cipta Dilindungi Undang-Undang
            </p>
        </footer>
    </main>
</div>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', () => {
        const toggleBtn = document.getElementById('toggle-password');
        const passwordInput = document.getElementById('password');

        toggleBtn?.addEventListener('click', () => {
            if (!passwordInput) return;
            passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
        });
    });
</script>
@endpush
