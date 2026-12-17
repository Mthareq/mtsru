{{-- resources/views/components/admin/topbar.blade.php --}}
@php
    $adminUser = auth('admin')->user();
    $userName = $adminUser->name ?? 'Admin Utama';
    $initials = collect(explode(' ', trim($userName)))
        ->filter()
        ->take(2)
        ->map(fn (string $part) => strtoupper(substr($part, 0, 1)))
        ->implode('');
    $initials = $initials !== '' ? $initials : 'AD';

    $roleLabels = [
        'super_admin' => 'Tata Usaha',
        'editor_publikasi' => 'Tim Publikasi',
        'operator_ppdb' => 'Operator PSB',
        'operator_kesiswaan' => 'Kesiswaan',
    ];
    $roleLabel = $roleLabels[$adminUser->role ?? ''] ?? 'Administrator';

    $buatBeritaUrl = \Illuminate\Support\Facades\Route::has('admin.publikasi.berita.create')
        ? route('admin.publikasi.berita.create')
        : '#';
@endphp

<header class="h-20 bg-[#F9F5F0] border-b border-[#F2EAD3] px-6 lg:px-9 flex items-center justify-between gap-4 shrink-0">
    {{-- Left Page Title & Breadcrumb --}}
    <div class="flex flex-col min-w-0">
        <span class="font-semibold text-[#4A6633] text-xs leading-4 truncate">
            @yield('breadcrumb', 'Admin Panel / Dashboard')
        </span>
        <h1 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.45px] truncate">
            @yield('page-title', 'Ringkasan Sistem')
        </h1>
    </div>

    {{-- Right Action Bar --}}
    <div class="flex items-center gap-3 lg:gap-4 shrink-0">
        @hasSection('topbar-actions')
            @yield('topbar-actions')
        @else
            {{-- Compact Search Input --}}
            <form action="{{ url()->current() }}" method="GET" class="hidden md:flex items-center gap-2 h-10 w-[240px] px-[17px] rounded-full bg-white border border-[#F2EAD3] focus-within:border-[#344F1F] transition-colors">
                <img
                    src="{{ asset('images/admin/dashboard/search.svg') }}"
                    alt=""
                    width="18"
                    height="18"
                    class="w-[18px] h-[18px] shrink-0"
                >
                <input
                    type="search"
                    name="q"
                    value="{{ request('q') }}"
                    placeholder="Cari berita, ekskul, data..."
                    class="w-full bg-transparent text-[13px] font-normal text-[#344F1F] placeholder:text-[#4A6633]/60 focus:outline-none"
                >
            </form>

            {{-- Primary Quick-Create Button --}}
            <a
                href="{{ $buatBeritaUrl }}"
                class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#344F1F] hover:bg-[#263B16] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
            >
                <img
                    src="{{ asset('images/admin/dashboard/plus.svg') }}"
                    alt=""
                    width="18"
                    height="18"
                    class="w-[18px] h-[18px] shrink-0"
                >
                <span class="hidden sm:inline font-bold text-[#F9F5F0] text-[13px] tracking-[1.04px] leading-[18px] whitespace-nowrap">
                    Buat Berita Baru
                </span>
            </a>

            {{-- Admin Profile Pill --}}
            <div class="flex items-center gap-2.5 pl-[7px] pr-[15px] py-[5px] rounded-full bg-white border border-[#F2EAD3]">
                <div class="w-8 h-8 rounded-full bg-[#1F3112] flex items-center justify-center shrink-0">
                    <span class="font-semibold text-[#F4991A] text-xs leading-4">
                        {{ $initials }}
                    </span>
                </div>
                <div class="hidden sm:flex flex-col leading-tight">
                    <span class="font-semibold text-[#344F1F] text-xs leading-4">
                        {{ $userName }}
                    </span>
                    <span class="font-semibold text-[#4A6633] text-xs leading-4">
                        {{ $roleLabel }}
                    </span>
                </div>
            </div>
        @endif
    </div>
</header>
