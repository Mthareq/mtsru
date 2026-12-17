{{-- resources/views/components/publik/navbar.blade.php --}}
@php
    $navUrl = fn (string $routeName, string $fallback) => \Illuminate\Support\Facades\Route::has($routeName)
        ? route($routeName)
        : url($fallback);
@endphp

<header
    id="site-header"
    class="sticky top-0 z-50 w-full bg-[#F9F5F0]/90 backdrop-blur-md border-b border-[#344F1F]/15 transition-shadow duration-200"
>
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        {{-- Kiri: Logo Sekolah + Nama Sekolah --}}
        <a href="{{ $navUrl('publik.beranda', '/') }}" class="flex items-center gap-3 shrink-0 group">
            <img
                src="{{ asset('images/logo-mtsru.png') }}"
                alt="Logo MTS Riyadlul Ulum"
                class="w-10 h-10 object-contain rounded-full shrink-0"
            >
            <div class="flex flex-col leading-tight">
                <span class="text-[#344F1F] font-extrabold text-[15px] sm:text-base tracking-wide uppercase group-hover:text-[#253915] transition-colors">
                    MTS Riyadlul Ulum
                </span>
                <span class="text-[#4F5D45] font-semibold text-[11px] sm:text-xs tracking-wider uppercase">
                    Bendungan
                </span>
            </div>
        </a>

        {{-- Tengah: Menu Navigasi Desktop --}}
        <nav aria-label="Navigasi Utama" class="hidden lg:flex items-center gap-1">
            <a
                href="{{ $navUrl('publik.beranda', '/') }}"
                class="px-3.5 py-2 rounded-lg text-[15px] font-bold transition-colors {{ request()->is('/') ? 'text-[#344F1F] bg-[#F2EAD3]/70' : 'text-[#1E2916] hover:text-[#344F1F] hover:bg-[#F2EAD3]/50' }}"
            >
                Beranda
            </a>

            <a
                href="{{ $navUrl('publik.ppdb.index', '/ppdb') }}"
                class="px-3.5 py-2 rounded-lg text-[15px] font-bold transition-colors {{ request()->is('ppdb*') ? 'text-[#344F1F] bg-[#F2EAD3]/70' : 'text-[#1E2916] hover:text-[#344F1F] hover:bg-[#F2EAD3]/50' }}"
            >
                PSB
            </a>

            {{-- Dropdown: Tentang --}}
            <div class="relative" data-dropdown>
                <button
                    type="button"
                    data-dropdown-toggle
                    aria-expanded="false"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[15px] font-bold transition-colors {{ request()->is('tentang-kami*') ? 'text-[#344F1F] bg-[#F2EAD3]/70' : 'text-[#1E2916] hover:text-[#344F1F] hover:bg-[#F2EAD3]/50' }}"
                >
                    <span>Tentang</span>
                    <svg class="w-4 h-4 text-[#4F5D45] transition-transform duration-200" data-dropdown-chevron viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
                    </svg>
                </button>
                <div
                    data-dropdown-menu
                    class="hidden absolute left-0 mt-2 w-56 rounded-2xl bg-white border border-[#344F1F]/15 shadow-[0_6px_24px_rgba(52,79,31,0.08)] p-2 z-50"
                >
                    <a href="{{ $navUrl('publik.tentang', '/tentang-kami') }}" class="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3]/70 hover:text-[#344F1F] transition-colors">
                        Profil &amp; Visi Misi
                    </a>
                    <a href="{{ $navUrl('publik.tentang', '/tentang-kami') }}#sejarah" class="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3]/70 hover:text-[#344F1F] transition-colors">
                        Sejarah &amp; Linimasa
                    </a>
                    <a href="{{ $navUrl('publik.tentang', '/tentang-kami') }}#kepemimpinan" class="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3]/70 hover:text-[#344F1F] transition-colors">
                        Tim Kepemimpinan
                    </a>
                    <a href="{{ $navUrl('publik.tentang', '/tentang-kami') }}#sebaran-lulusan" class="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3]/70 hover:text-[#344F1F] transition-colors">
                        Sebaran Lulusan
                    </a>
                </div>
            </div>

            <a
                href="{{ $navUrl('publik.berita.index', '/berita') }}"
                class="px-3.5 py-2 rounded-lg text-[15px] font-bold transition-colors {{ request()->is('berita*') ? 'text-[#344F1F] bg-[#F2EAD3]/70' : 'text-[#1E2916] hover:text-[#344F1F] hover:bg-[#F2EAD3]/50' }}"
            >
                Berita
            </a>

            {{-- Dropdown: Aktivitas & Prestasi --}}
            <div class="relative" data-dropdown>
                <button
                    type="button"
                    data-dropdown-toggle
                    aria-expanded="false"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[15px] font-bold transition-colors {{ request()->is('ekstrakurikuler*', 'prestasi*', 'aktivitas-prestasi*') ? 'text-[#344F1F] bg-[#F2EAD3]/70' : 'text-[#1E2916] hover:text-[#344F1F] hover:bg-[#F2EAD3]/50' }}"
                >
                    <span>Aktivitas &amp; Prestasi</span>
                    <svg class="w-4 h-4 text-[#4F5D45] transition-transform duration-200" data-dropdown-chevron viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />
                    </svg>
                </button>
                <div
                    data-dropdown-menu
                    class="hidden absolute left-0 mt-2 w-56 rounded-2xl bg-white border border-[#344F1F]/15 shadow-[0_6px_24px_rgba(52,79,31,0.08)] p-2 z-50"
                >
                    <a href="{{ $navUrl('publik.aktivitas.index', '/aktivitas-prestasi') }}" class="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3]/70 hover:text-[#344F1F] transition-colors">
                        Ekstrakurikuler
                    </a>
                    <a href="{{ $navUrl('publik.aktivitas.prestasi', '/prestasi') }}" class="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3]/70 hover:text-[#344F1F] transition-colors">
                        Prestasi Sekolah
                    </a>
                </div>
            </div>
        </nav>

        {{-- Kanan: Tombol Aksi Desktop --}}
        <div class="hidden lg:flex items-center gap-3 shrink-0">
            <a
                href="{{ $navUrl('login', '/login') }}"
                class="px-4 py-2 rounded-lg border-[1.5px] border-[#344F1F] text-[#344F1F] text-sm font-bold hover:bg-[#F2EAD3] transition-colors"
            >
                Portal Siswa / SPP
            </a>
            <a
                href="{{ $navUrl('publik.ppdb.index', '/ppdb') }}"
                class="px-5 py-2.5 rounded-lg bg-[#F4991A] text-[#1E2916] text-sm font-bold hover:bg-[#DC840C] hover:-translate-y-px transition-all shadow-sm"
            >
                PSB / Daftar
            </a>
        </div>

        {{-- Tombol Hamburger Mobile --}}
        <button
            type="button"
            id="mobile-menu-toggle"
            aria-label="Buka menu navigasi"
            aria-expanded="false"
            class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#344F1F]/20 text-[#344F1F] hover:bg-[#F2EAD3] transition-colors"
        >
            <svg id="mobile-icon-open" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg id="mobile-icon-close" class="w-5 h-5 hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
    </div>

    {{-- Panel Menu Mobile --}}
    <div id="mobile-menu-panel" class="hidden lg:hidden border-t border-[#344F1F]/15 bg-[#F9F5F0]">
        <div class="max-w-[1200px] mx-auto px-4 py-4 space-y-1">
            <a href="{{ $navUrl('publik.beranda', '/') }}" class="block px-3.5 py-2.5 rounded-lg text-[15px] font-bold text-[#1E2916] hover:bg-[#F2EAD3] hover:text-[#344F1F]">
                Beranda
            </a>
            <a href="{{ $navUrl('publik.ppdb.index', '/ppdb') }}" class="block px-3.5 py-2.5 rounded-lg text-[15px] font-bold text-[#1E2916] hover:bg-[#F2EAD3] hover:text-[#344F1F]">
                PSB
            </a>

            <div class="pt-1">
                <p class="px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#4F5D45]">Tentang</p>
                <a href="{{ $navUrl('publik.tentang', '/tentang-kami') }}" class="block pl-6 pr-3.5 py-2 rounded-lg text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3] hover:text-[#344F1F]">
                    Profil &amp; Visi Misi
                </a>
                <a href="{{ $navUrl('publik.tentang', '/tentang-kami') }}#sejarah" class="block pl-6 pr-3.5 py-2 rounded-lg text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3] hover:text-[#344F1F]">
                    Sejarah &amp; Linimasa
                </a>
                <a href="{{ $navUrl('publik.tentang', '/tentang-kami') }}#kepemimpinan" class="block pl-6 pr-3.5 py-2 rounded-lg text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3] hover:text-[#344F1F]">
                    Tim Kepemimpinan
                </a>
            </div>

            <a href="{{ $navUrl('publik.berita.index', '/berita') }}" class="block px-3.5 py-2.5 rounded-lg text-[15px] font-bold text-[#1E2916] hover:bg-[#F2EAD3] hover:text-[#344F1F]">
                Berita
            </a>

            <div class="pt-1">
                <p class="px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#4F5D45]">Aktivitas &amp; Prestasi</p>
                <a href="{{ $navUrl('publik.aktivitas.index', '/aktivitas-prestasi') }}" class="block pl-6 pr-3.5 py-2 rounded-lg text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3] hover:text-[#344F1F]">
                    Ekstrakurikuler
                </a>
                <a href="{{ $navUrl('publik.aktivitas.prestasi', '/prestasi') }}" class="block pl-6 pr-3.5 py-2 rounded-lg text-sm font-semibold text-[#1E2916] hover:bg-[#F2EAD3] hover:text-[#344F1F]">
                    Prestasi Sekolah
                </a>
            </div>

            <div class="pt-3 mt-3 border-t border-[#344F1F]/15 flex flex-col sm:flex-row gap-2.5">
                <a href="{{ $navUrl('login', '/login') }}" class="w-full text-center px-4 py-2.5 rounded-lg border-[1.5px] border-[#344F1F] text-[#344F1F] text-sm font-bold hover:bg-[#F2EAD3] transition-colors">
                    Portal Siswa / SPP
                </a>
                <a href="{{ $navUrl('publik.ppdb.index', '/ppdb') }}" class="w-full text-center px-5 py-2.5 rounded-lg bg-[#F4991A] text-[#1E2916] text-sm font-bold hover:bg-[#DC840C] transition-colors">
                    PSB / Daftar
                </a>
            </div>
        </div>
    </div>
</header>

@once
<script>
    document.addEventListener('DOMContentLoaded', () => {
        const dropdowns = document.querySelectorAll('[data-dropdown]');

        const closeAllDropdowns = (except = null) => {
            dropdowns.forEach((dd) => {
                if (dd === except) return;
                dd.querySelector('[data-dropdown-menu]')?.classList.add('hidden');
                dd.querySelector('[data-dropdown-toggle]')?.setAttribute('aria-expanded', 'false');
                dd.querySelector('[data-dropdown-chevron]')?.classList.remove('rotate-180');
            });
        };

        dropdowns.forEach((dd) => {
            const toggle = dd.querySelector('[data-dropdown-toggle]');
            const menu = dd.querySelector('[data-dropdown-menu]');
            const chevron = dd.querySelector('[data-dropdown-chevron]');

            toggle?.addEventListener('click', (e) => {
                e.stopPropagation();
                const isHidden = menu?.classList.contains('hidden');
                closeAllDropdowns(dd);
                if (isHidden) {
                    menu?.classList.remove('hidden');
                    toggle.setAttribute('aria-expanded', 'true');
                    chevron?.classList.add('rotate-180');
                } else {
                    menu?.classList.add('hidden');
                    toggle.setAttribute('aria-expanded', 'false');
                    chevron?.classList.remove('rotate-180');
                }
            });
        });

        document.addEventListener('click', () => closeAllDropdowns());

        const mobileToggle = document.getElementById('mobile-menu-toggle');
        const mobilePanel = document.getElementById('mobile-menu-panel');
        const iconOpen = document.getElementById('mobile-icon-open');
        const iconClose = document.getElementById('mobile-icon-close');

        mobileToggle?.addEventListener('click', () => {
            const isHidden = mobilePanel?.classList.contains('hidden');
            mobilePanel?.classList.toggle('hidden', !isHidden);
            iconOpen?.classList.toggle('hidden', isHidden);
            iconClose?.classList.toggle('hidden', !isHidden);
            mobileToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
        });
    });
</script>
@endonce
