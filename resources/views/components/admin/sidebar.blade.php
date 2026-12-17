{{-- resources/views/components/admin/sidebar.blade.php --}}
@php
    $adminUrl = fn (string $routeName, string $fallback = '#') => \Illuminate\Support\Facades\Route::has($routeName)
        ? route($routeName)
        : $fallback;

    $menuGroups = [
        [
            'label' => 'HALAMAN BERANDA',
            'items' => [
                [
                    'label' => 'Hero & Running Text',
                    'icon' => 'images/admin/sidebar/hero.svg',
                    'route' => 'admin.beranda.hero',
                    'pattern' => 'admin/beranda/hero*',
                ],
                [
                    'label' => 'Statistik & Dalam Angka',
                    'icon' => 'images/admin/sidebar/statistik.svg',
                    'route' => 'admin.beranda.statistik',
                    'pattern' => 'admin/beranda/statistik*',
                ],
                [
                    'label' => 'Pilar & Sambutan',
                    'icon' => 'images/admin/sidebar/pilar.svg',
                    'route' => 'admin.beranda.pilar',
                    'pattern' => 'admin/beranda/pilar*',
                ],
                [
                    'label' => 'Widget Media Sosial',
                    'icon' => 'images/admin/sidebar/sosmed.svg',
                    'route' => 'admin.beranda.sosmed',
                    'pattern' => 'admin/beranda/sosmed*',
                ],
            ],
        ],
        [
            'label' => 'PROFIL & KELEMBAGAAN',
            'items' => [
                [
                    'label' => 'Visi & Misi Sekolah',
                    'icon' => 'images/admin/sidebar/visi-misi.svg',
                    'route' => 'admin.kelembagaan.visi-misi',
                    'pattern' => 'admin/kelembagaan/visi-misi*',
                ],
                [
                    'label' => 'Sejarah & Linimasa',
                    'icon' => 'images/admin/sidebar/sejarah.svg',
                    'route' => 'admin.kelembagaan.sejarah',
                    'pattern' => 'admin/kelembagaan/sejarah*',
                ],
                [
                    'label' => 'Data Sebaran Lulusan',
                    'icon' => 'images/admin/sidebar/sebaran.svg',
                    'route' => 'admin.kelembagaan.sebaran',
                    'pattern' => 'admin/kelembagaan/sebaran*',
                ],
                [
                    'label' => 'Para Guru',
                    'icon' => 'images/admin/sidebar/kepemimpinan.svg',
                    'route' => 'admin.kelembagaan.kepemimpinan',
                    'pattern' => 'admin/kelembagaan/kepemimpinan*',
                ],
            ],
        ],
        [
            'label' => 'PUBLIKASI & KESISWAAN',
            'items' => [
                [
                    'label' => 'Berita & Galeri',
                    'icon' => 'images/admin/sidebar/berita.svg',
                    'route' => 'admin.publikasi.berita.index',
                    'pattern' => 'admin/publikasi/berita*',
                ],
                [
                    'label' => 'Ekstrakurikuler',
                    'icon' => 'images/admin/sidebar/ekskul.svg',
                    'route' => 'admin.publikasi.ekstrakurikuler.index',
                    'pattern' => 'admin/publikasi/ekstrakurikuler*',
                ],
                [
                    'label' => 'Prestasi Siswa',
                    'icon' => 'images/admin/sidebar/prestasi.svg',
                    'route' => 'admin.publikasi.prestasi.index',
                    'pattern' => 'admin/publikasi/prestasi*',
                ],
            ],
        ],
        [
            'label' => 'PENERIMAAN (PSB)',
            'items' => [
                [
                    'label' => "Panduan & Jalur\nPSB",
                    'icon' => 'images/admin/sidebar/psb-panduan.svg',
                    'route' => 'admin.ppdb.panduan',
                    'pattern' => 'admin/ppdb/panduan*',
                ],
                [
                    'label' => 'Jadwal, Biaya & Syarat',
                    'icon' => 'images/admin/sidebar/psb-jadwal.svg',
                    'route' => 'admin.ppdb.jadwal',
                    'pattern' => 'admin/ppdb/jadwal*',
                ],
            ],
        ],
        [
            'label' => 'PENGATURAN',
            'items' => [
                [
                    'label' => 'Kontak, Footer & Akun',
                    'icon' => 'images/admin/sidebar/pengaturan.svg',
                    'route' => 'admin.pengaturan.identitas',
                    'pattern' => 'admin/pengaturan*',
                ],
            ],
        ],
    ];
@endphp

<aside
    id="admin-sidebar"
    aria-label="Navigasi Admin CMS"
    class="sticky top-0 h-screen w-[270px] shrink-0 bg-gradient-to-b from-[#1A290F] to-[#283D17] border-r border-[#F2EAD3]/15 flex flex-col justify-between select-none overflow-hidden"
>
    {{-- Bagian Atas: Brand + Navigasi --}}
    <div class="flex flex-col w-full flex-1 min-h-0">
        {{-- Top Brand Header --}}
        <div class="flex items-center gap-3 px-5 pt-6 pb-[25px] border-b border-[#F2EAD3]/15 shrink-0">
            <img
                src="{{ asset('images/logo-mtsru.png') }}"
                alt="Logo MTS Riyadlul Ulum"
                class="w-10 h-10 object-contain rounded-full shrink-0"
            >
            <div class="flex flex-col min-w-0">
                <span class="font-bold text-[#F9F5F0] text-[13px] tracking-[0.65px] leading-[18px] uppercase truncate">
                    MTS RIYADLUL ULUM
                </span>
                <span class="font-semibold text-[#F4991A] text-xs leading-4 mt-0.5">
                    Admin CMS Portal
                </span>
            </div>
        </div>

        {{-- Scrollable Menu Navigation --}}
        <nav class="sidebar-scroll flex-1 min-h-0 flex flex-col gap-4 px-3.5 py-5 overflow-y-auto">
            {{-- Group 1: Dashboard & Ringkasan --}}
            @php
                $isDashboardActive = request()->is('admin/dashboard*');
            @endphp
            <a
                href="{{ $adminUrl('admin.dashboard', url('/admin/dashboard')) }}"
                class="flex items-center gap-3 px-3.5 py-2.5 rounded-[24px] text-[13px] tracking-[1.04px] leading-[18px] transition-colors {{ $isDashboardActive
                    ? 'text-[#F4991A] font-bold'
                    : 'text-[#F2EAD3] font-semibold hover:bg-[#F2EAD3]/10 hover:text-[#F9F5F0]' }}"
            >
                <span
                    class="w-[18px] h-[18px] shrink-0 bg-current"
                    style="-webkit-mask: url('{{ asset('images/admin/sidebar/dashboard.svg') }}') no-repeat center / contain; mask: url('{{ asset('images/admin/sidebar/dashboard.svg') }}') no-repeat center / contain;"
                    aria-hidden="true"
                ></span>
                <span>Dashboard &amp; Ringkasan</span>
            </a>
            @foreach ($menuGroups as $group)
                <div class="flex flex-col gap-1.5 w-full">
                    <div class="px-3">
                        <span class="font-semibold text-[#F2EAD3]/60 text-xs tracking-[0.6px] leading-4 uppercase">
                            {{ $group['label'] }}
                        </span>
                    </div>

                    <div class="flex flex-col gap-0.5 w-full">
                        @foreach ($group['items'] as $item)
                            @php
                                $isActive = request()->is($item['pattern']);
                            @endphp
                            <a
                                href="{{ $adminUrl($item['route']) }}"
                                class="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl text-[13px] leading-[18px] transition-colors {{ $isActive
                                    ? 'text-[#F4991A] font-bold'
                                    : 'text-[#F2EAD3] font-normal hover:bg-[#F2EAD3]/10 hover:text-[#F9F5F0]' }}"
                            >
                                <span class="flex items-center gap-3 min-w-0">
                                    <span
                                        class="w-[17px] h-[17px] shrink-0 bg-current"
                                        style="-webkit-mask: url('{{ asset($item['icon']) }}') no-repeat center / contain; mask: url('{{ asset($item['icon']) }}') no-repeat center / contain;"
                                        aria-hidden="true"
                                    ></span>
                                    <span class="whitespace-pre-line">{{ $item['label'] }}</span>
                                </span>
                            </a>
                        @endforeach
                    </div>
                </div>
            @endforeach
        </nav>
    </div>

    {{-- Bagian Bawah: Quick Link ke Website Publik & Keluar --}}
    <div class="border-t border-[#F2EAD3]/15 px-5 pt-[17px] pb-4 flex flex-col gap-2.5">
        <a
            href="{{ url('/') }}"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-between px-3.5 py-2.5 rounded-[24px] bg-[#F2EAD3]/[0.08] hover:bg-[#F2EAD3]/15 transition-colors"
        >
            <span class="flex items-center gap-2">
                <img
                    src="{{ asset('images/admin/sidebar/external-site.svg') }}"
                    alt=""
                    width="16"
                    height="16"
                    class="w-4 h-4 shrink-0"
                >
                <span class="font-semibold text-[#F9F5F0] text-xs leading-4">
                    Lihat Website Publik
                </span>
            </span>
            <img
                src="{{ asset('images/admin/sidebar/chevron-right.svg') }}"
                alt=""
                width="16"
                height="16"
                class="w-4 h-4 shrink-0"
            >
        </a>

        <form method="POST" action="{{ route('logout') }}">
            @csrf
            <button
                type="submit"
                class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-[24px] bg-[#F2EAD3]/[0.06] hover:bg-red-500/20 border border-[#F2EAD3]/10 hover:border-red-400/30 text-[#F2EAD3] hover:text-[#F9F5F0] transition-colors"
            >
                <span class="flex items-center gap-2">
                    <svg class="w-4 h-4 shrink-0 text-[#F4991A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    <span class="font-semibold text-xs leading-4">
                        Keluar
                    </span>
                </span>
                <img
                    src="{{ asset('images/admin/sidebar/chevron-right.svg') }}"
                    alt=""
                    width="16"
                    height="16"
                    class="w-4 h-4 shrink-0 opacity-70"
                >
            </button>
        </form>
    </div>
</aside>

@once
@push('styles')
<style>
    @supports not selector(::-webkit-scrollbar) {
        .sidebar-scroll {
            scrollbar-width: thin;
            scrollbar-color: #F4991A #1A290F;
        }
    }
    .sidebar-scroll::-webkit-scrollbar {
        width: 5px;
    }
    .sidebar-scroll::-webkit-scrollbar-track {
        background: #1A290F;
    }
    .sidebar-scroll::-webkit-scrollbar-thumb {
        background-color: #F4991A;
        border-radius: 9999px;
    }
    .sidebar-scroll::-webkit-scrollbar-thumb:hover {
        background-color: #DC840C;
    }
    .sidebar-scroll::-webkit-scrollbar-button {
        display: none;
        height: 0;
    }
</style>
@endpush
@endonce
