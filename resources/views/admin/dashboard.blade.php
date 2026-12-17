{{-- resources/views/admin/dashboard.blade.php --}}
@extends('layouts.admin')

@section('title', 'Dashboard Admin — MTS Riyadlul Ulum')
@section('breadcrumb', 'Admin Panel / Dashboard')
@section('page-title', 'Ringkasan Sistem')

@section('content')
@php
    $routeOr = fn (string $name, string $fallback = '#') => \Illuminate\Support\Facades\Route::has($name)
        ? route($name)
        : $fallback;
@endphp

<div class="flex flex-col gap-7">
    {{-- ROW 1: Ringkasan Statistik Utama (4 KPI Cards) --}}
    <section aria-label="Ringkasan Statistik Utama" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {{-- KPI Card 1: Total Berita Terbit --}}
        <article class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col justify-between">
            <div class="flex items-center justify-between gap-3">
                <span class="font-normal text-[#4A6633] text-[13px] leading-[18px]">
                    Total Berita Terbit
                </span>
                <div class="w-10 h-10 rounded-[24px] bg-[#344F1F] flex items-center justify-center shrink-0">
                    <img
                        src="{{ asset('images/admin/dashboard/kpi-berita.svg') }}"
                        alt=""
                        width="20"
                        height="20"
                        class="w-5 h-5"
                    >
                </div>
            </div>

            <div class="pt-3">
                <p class="font-bold text-[#344F1F] text-[32px] leading-[38px] tracking-[-0.5px]">
                    {{ $totalBeritaTerbit }}
                </p>
            </div>

            <div class="pt-3">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F2EAD3]/70 font-semibold text-[#344F1F] text-xs leading-4">
                    +{{ $beritaMingguIni }} minggu ini
                </span>
            </div>
        </article>

        {{-- KPI Card 2: Unit Ekstrakurikuler --}}
        <article class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col justify-between">
            <div class="flex items-center justify-between gap-3">
                <span class="font-normal text-[#4A6633] text-[13px] leading-[18px]">
                    Unit Ekstrakurikuler
                </span>
                <div class="w-10 h-10 rounded-[24px] bg-[#344F1F] flex items-center justify-center shrink-0">
                    <img
                        src="{{ asset('images/admin/dashboard/kpi-ekskul.svg') }}"
                        alt=""
                        width="20"
                        height="20"
                        class="w-5 h-5"
                    >
                </div>
            </div>

            <div class="pt-3">
                <p class="font-bold text-[#344F1F] text-[32px] leading-[38px] tracking-[-0.5px]">
                    {{ $totalEkstrakurikuler }}
                </p>
            </div>

            <div class="pt-3">
                <span class="font-semibold text-[#4A6633] text-xs leading-4">
                    {{ $jumlahKategoriEkskul }} kategori aktif
                </span>
            </div>
        </article>

        {{-- KPI Card 3: Data Prestasi Siswa --}}
        <article class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col justify-between">
            <div class="flex items-center justify-between gap-3">
                <span class="font-normal text-[#4A6633] text-[13px] leading-[18px]">
                    Data Prestasi Siswa
                </span>
                <div class="w-10 h-10 rounded-[24px] bg-[#344F1F] flex items-center justify-center shrink-0">
                    <img
                        src="{{ asset('images/admin/dashboard/kpi-prestasi.svg') }}"
                        alt=""
                        width="20"
                        height="20"
                        class="w-5 h-5"
                    >
                </div>
            </div>

            <div class="pt-3">
                <p class="font-bold text-[#344F1F] text-[32px] leading-[38px] tracking-[-0.5px]">
                    {{ number_format($totalPrestasi, 0, ',', '.') }}{{ $totalPrestasi > 0 ? '+' : '' }}
                </p>
            </div>

            <div class="pt-3">
                <span class="font-semibold text-[#4A6633] text-xs leading-4">
                    Tersinkron ke Beranda
                </span>
            </div>
        </article>

        {{-- KPI Card 4: Highlighted Dark Forest Green Accent Card (Status PSB) --}}
        <article
            class="rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.08)] flex flex-col justify-between gap-3"
            style="background-image: linear-gradient(150deg, rgb(29, 46, 17) 0%, rgb(52, 79, 31) 100%);"
        >
            <div class="flex items-center justify-between gap-3">
                <span class="font-normal text-[#F2EAD3] text-[13px] leading-[18px]">
                    Status PSB {{ $jalurPpdbAktif->academic_year ?? 'TP 2027/2028' }}
                </span>
                <img
                    src="{{ asset('images/admin/dashboard/kpi-psb.svg') }}"
                    alt=""
                    width="22"
                    height="22"
                    class="w-[22px] h-[22px] shrink-0"
                >
            </div>

            <div class="pt-2">
                <p class="font-extrabold text-[#F9F5F0] text-2xl leading-[30px] tracking-[-0.4px]">
                    {{ $jalurPpdbAktif->tab_title ?? 'Jalur Tes' }}
                </p>
            </div>

            <div class="pt-2">
                <span class="inline-flex items-center px-3 py-1 rounded-full bg-[#F4991A] font-semibold text-[#1F3112] text-xs leading-4">
                    {{ ($jalurPpdbAktif?->is_open ?? true) ? 'Publikasi Aktif' : 'Ditutup' }}
                </span>
            </div>
        </article>
    </section>

    {{-- ROW 2: 2-Column Main Management Grid (65% : 35%) --}}
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {{-- LEFT PANEL: Publikasi Berita Terbaru --}}
        <section class="lg:col-span-8 bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Publikasi Berita Terbaru
                </h2>
                <a
                    href="{{ $routeOr('admin.publikasi.berita.index') }}"
                    class="font-bold text-[#995A00] text-[13px] tracking-[1.04px] leading-[18px] hover:underline whitespace-nowrap"
                >
                    Kelola Semua Berita &rarr;
                </a>
            </div>

            <div class="border border-[#F2EAD3] rounded-[24px] overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="bg-[#F2EAD3]/50 border-b border-[#F2EAD3]">
                            <th class="px-4 py-4 font-semibold text-[#4A6633] text-xs tracking-[0.6px] uppercase">
                                JUDUL ARTIKEL
                            </th>
                            <th class="px-4 py-4 font-semibold text-[#4A6633] text-xs tracking-[0.6px] uppercase whitespace-nowrap">
                                TANGGAL
                            </th>
                            <th class="px-4 py-4 font-semibold text-[#4A6633] text-xs tracking-[0.6px] uppercase">
                                STATUS
                            </th>
                            <th class="px-4 py-4 font-semibold text-[#4A6633] text-xs tracking-[0.6px] uppercase text-right">
                                AKSI
                            </th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-[#F2EAD3]">
                        @forelse ($beritaTerbaru as $berita)
                            @php
                                $statusMap = [
                                    'published' => ['label' => 'Terbit', 'class' => 'bg-[#F2EAD3] text-[#344F1F]'],
                                    'draft' => ['label' => 'Draf', 'class' => 'bg-[#F4991A]/25 text-[#344F1F]'],
                                    'scheduled' => ['label' => 'Terjadwal', 'class' => 'bg-[#F2EAD3]/60 text-[#4A6633]'],
                                ];
                                $badge = $statusMap[$berita->status] ?? $statusMap['draft'];
                                $tanggal = $berita->published_at ?? $berita->created_at;
                            @endphp
                            <tr class="hover:bg-[#F9F5F0]/60 transition-colors">
                                <td class="px-4 py-3.5">
                                    <div class="flex items-center gap-3 min-w-[220px]">
                                        @if (!empty($berita->cover_image))
                                            <img
                                                src="{{ str_starts_with($berita->cover_image, 'http') ? $berita->cover_image : asset($berita->cover_image) }}"
                                                alt=""
                                                class="w-10 h-10 rounded-2xl object-cover shrink-0 bg-[#F2EAD3]"
                                            >
                                        @else
                                            <div class="w-10 h-10 rounded-2xl bg-[#F2EAD3]/60 shrink-0"></div>
                                        @endif
                                        <span class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px] line-clamp-1">
                                            {{ $berita->title }}
                                        </span>
                                    </div>
                                </td>
                                <td class="px-4 py-3.5 font-normal text-[#4A6633] text-[13px] leading-[18px] whitespace-nowrap">
                                    {{ $tanggal ? $tanggal->translatedFormat('d M Y') : '-' }}
                                </td>
                                <td class="px-4 py-3.5 whitespace-nowrap">
                                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-semibold text-xs leading-4 {{ $badge['class'] }}">
                                        {{ $badge['label'] }}
                                    </span>
                                </td>
                                <td class="px-4 py-3.5 text-right whitespace-nowrap">
                                    <div class="inline-flex items-center gap-1.5">
                                        <a
                                            href="{{ $routeOr('admin.publikasi.berita.edit') }}"
                                            title="Sunting artikel"
                                            class="p-1.5 rounded-2xl hover:bg-[#F2EAD3]/70 transition-colors"
                                        >
                                            <img
                                                src="{{ asset('images/admin/dashboard/action-edit.svg') }}"
                                                alt="Sunting"
                                                width="18"
                                                height="18"
                                                class="w-[18px] h-[18px]"
                                            >
                                        </a>
                                        <a
                                            href="{{ $routeOr('publik.berita.detail') }}"
                                            title="Pratinjau artikel"
                                            class="p-1.5 rounded-2xl hover:bg-[#F2EAD3]/70 transition-colors"
                                        >
                                            <img
                                                src="{{ asset('images/admin/dashboard/action-eye.svg') }}"
                                                alt="Pratinjau"
                                                width="18"
                                                height="18"
                                                class="w-[18px] h-[18px]"
                                            >
                                        </a>
                                    </div>
                                </td>
                            </tr>
                        @empty
                            <tr>
                                <td colspan="4" class="px-4 py-8 text-center text-[13px] font-semibold text-[#4A6633]">
                                    Belum ada artikel berita yang tersimpan.
                                </td>
                            </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>

        {{-- RIGHT PANEL: Pintasan Pembaruan Cepat & Aktivitas Terakhir --}}
        <aside class="lg:col-span-4 bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
            <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                Pintasan Pembaruan Cepat
            </h2>

            <div class="flex flex-col gap-2.5 pt-1 pb-2">
                <a
                    href="{{ $routeOr('admin.beranda.statistik') }}"
                    class="flex items-center justify-between gap-2 px-3.5 py-3 rounded-[24px] bg-[#F9F5F0] hover:bg-[#F2EAD3]/70 transition-colors"
                >
                    <span class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Update Angka Statistik Beranda
                    </span>
                    <img
                        src="{{ asset('images/admin/dashboard/arrow-right.svg') }}"
                        alt=""
                        width="18"
                        height="18"
                        class="w-[18px] h-[18px] shrink-0"
                    >
                </a>

                <a
                    href="{{ $routeOr('admin.ppdb.jadwal') }}"
                    class="flex items-center justify-between gap-2 px-3.5 py-3 rounded-[24px] bg-[#F9F5F0] hover:bg-[#F2EAD3]/70 transition-colors"
                >
                    <span class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Edit Jadwal &amp; Biaya PSB
                    </span>
                    <img
                        src="{{ asset('images/admin/dashboard/arrow-right.svg') }}"
                        alt=""
                        width="18"
                        height="18"
                        class="w-[18px] h-[18px] shrink-0"
                    >
                </a>

                <a
                    href="{{ $routeOr('admin.kelembagaan.sebaran') }}"
                    class="flex items-center justify-between gap-2 px-3.5 py-3 rounded-[24px] bg-[#F9F5F0] hover:bg-[#F2EAD3]/70 transition-colors"
                >
                    <span class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Perbarui Sebaran Lulusan
                    </span>
                    <img
                        src="{{ asset('images/admin/dashboard/arrow-right.svg') }}"
                        alt=""
                        width="18"
                        height="18"
                        class="w-[18px] h-[18px] shrink-0"
                    >
                </a>
            </div>

            <hr class="border-[#F2EAD3]">

            <h3 class="pt-2 font-bold text-[#344F1F] text-base leading-[22px] tracking-[-0.1px]">
                Aktivitas Terakhir
            </h3>

            <ul class="flex flex-col gap-3">
                @forelse ($aktivitasTerakhir as $index => $log)
                    <li class="flex items-start gap-2.5">
                        <span class="mt-1.5 w-2 h-2 rounded-full shrink-0 {{ $index === 0 ? 'bg-[#F4991A]' : 'bg-[#344F1F]' }}"></span>
                        <p class="font-semibold text-[#4A6633] text-xs leading-[19.5px]">
                            {{ $log->pengguna->name ?? 'Admin' }}
                            {{ $log->status === 'success' ? 'berhasil masuk ke sistem' : 'gagal masuk ke sistem' }}
                            &middot; {{ $log->created_at ? $log->created_at->diffForHumans() : 'Baru saja' }}
                        </p>
                    </li>
                @empty
                    <li class="flex items-start gap-2.5">
                        <span class="mt-1.5 w-2 h-2 rounded-full shrink-0 bg-[#F4991A]"></span>
                        <p class="font-semibold text-[#4A6633] text-xs leading-[19.5px]">
                            Belum ada aktivitas login terbaru.
                        </p>
                    </li>
                @endforelse
            </ul>
        </aside>
    </div>
</div>
@endsection
