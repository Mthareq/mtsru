{{-- resources/views/admin/kelembagaan/sebaran-lulusan.blade.php --}}
@extends('layouts.admin')

@section('title', 'Data Sebaran Lulusan — MTS Riyadlul Ulum')
@section('breadcrumb', 'Admin Panel / Profil & Kelembagaan / Data Sebaran Lulusan')
@section('page-title', 'Data Sebaran Lulusan')

@section('topbar-actions')
    <a
        href="{{ route('admin.kelembagaan.sebaran') }}"
        class="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-[#F2EAD3] hover:bg-[#F2EAD3]/50 font-bold text-[#4A6633] text-[13px] tracking-[1.04px] transition-colors"
    >
        Batal / Reset
    </a>
    <button
        type="submit"
        form="sebaran-lulusan-form"
        class="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#344F1F] hover:bg-[#263B16] shadow-[0_1px_2px_rgba(0,0,0,0.08)] font-bold text-[#F9F5F0] text-[13px] tracking-[1.04px] transition-colors"
    >
        <img
            src="{{ asset('images/admin/hero/save.svg') }}"
            alt=""
            width="17"
            height="17"
            class="w-[17px] h-[17px]"
        >
        <span>Simpan Perubahan</span>
    </button>
@endsection

@section('content')
@if (session('success'))
    <div class="mb-6 rounded-2xl bg-[#344F1F]/10 border border-[#344F1F]/25 px-4 py-3 text-[13px] font-bold text-[#344F1F]">
        {{ session('success') }}
    </div>
@endif

@if ($errors->any())
    <div class="mb-6 rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-[13px] font-semibold text-red-700">
        {{ $errors->first() }}
    </div>
@endif

@php
    $schoolList = old('schools', $schools);
    $totalVal = max(1, (int) old('total_graduates', $totalGraduates));
    $negeriVal = (int) old('negeri_count', $negeriCount);
    $swastaVal = (int) old('swasta_count', $swastaCount);
    $abroadVal = (int) old('abroad_count', $abroadCount);
    $otherVal = (int) old('other_count', $otherCount);
    $fmtPct = fn (int $n) => number_format(($n / $totalVal) * 100, 1, ',', '.');
    $topSchool = collect($schoolList)->sortByDesc(fn ($s) => (int) ($s['student_count'] ?? 0))->first();
    $topPct = $topSchool ? $fmtPct((int) ($topSchool['student_count'] ?? 0)) : '0,0';
@endphp

<form
    id="sebaran-lulusan-form"
    method="POST"
    action="{{ route('admin.kelembagaan.sebaran.update') }}"
    class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
>
    @csrf
    @method('PUT')

    {{-- KOLOM KIRI: Ringkasan Kategori & Tabel Sekolah Tujuan (7 kolom) --}}
    <div class="lg:col-span-7 flex flex-col gap-6">
        {{-- Card 1: Ringkasan Kategori Tujuan Lulusan --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Ringkasan Kategori Tujuan Lulusan
                </h2>
                <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2EAD3]/70 font-semibold text-[#344F1F] text-xs">
                    <span>Tahun Ajaran</span>
                    <input
                        id="academic_year"
                        name="academic_year"
                        type="text"
                        required
                        value="{{ old('academic_year', $academicYear) }}"
                        class="w-20 bg-transparent font-bold text-[#344F1F] focus:outline-none text-center"
                    >
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div class="sm:col-span-8 flex flex-col gap-1.5">
                    <label for="heading_title" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Judul Bagian (H2)
                    </label>
                    <input
                        id="heading_title"
                        name="heading_title"
                        type="text"
                        required
                        value="{{ old('heading_title', $headingTitle) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>

                <div class="sm:col-span-4 flex flex-col gap-1.5">
                    <label for="total_graduates" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Total Lulusan Angkatan
                    </label>
                    <div class="flex items-center h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus-within:border-[#344F1F] focus-within:bg-white transition-colors">
                        <input
                            id="total_graduates"
                            name="total_graduates"
                            type="number"
                            min="1"
                            required
                            value="{{ $totalVal }}"
                            class="w-full bg-transparent text-sm font-bold text-[#344F1F] focus:outline-none"
                        >
                        <span class="text-xs font-semibold text-[#4A6633] ml-1 shrink-0">Siswa</span>
                    </div>
                </div>
            </div>

            {{-- 4 Kotak Kategori --}}
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div class="rounded-2xl bg-[#F9F5F0]/70 border border-[#F2EAD3] p-3.5 flex flex-col gap-2">
                    <label for="negeri_count" class="font-semibold text-[#4A6633] text-xs leading-4">
                        SMA / MA Negeri
                    </label>
                    <input
                        id="negeri_count"
                        name="negeri_count"
                        type="number"
                        min="0"
                        required
                        value="{{ $negeriVal }}"
                        class="category-count-input h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-base text-[#344F1F] focus:outline-none"
                    >
                    <span id="negeri-pct" class="font-semibold text-[#4A6633] text-[11px]">
                        {{ $fmtPct($negeriVal) }}% dari total
                    </span>
                </div>

                <div class="rounded-2xl bg-[#F9F5F0]/70 border border-[#F2EAD3] p-3.5 flex flex-col gap-2">
                    <label for="swasta_count" class="font-semibold text-[#4A6633] text-xs leading-4">
                        SMA / MA Swasta
                    </label>
                    <input
                        id="swasta_count"
                        name="swasta_count"
                        type="number"
                        min="0"
                        required
                        value="{{ $swastaVal }}"
                        class="category-count-input h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-base text-[#344F1F] focus:outline-none"
                    >
                    <span id="swasta-pct" class="font-semibold text-[#4A6633] text-[11px]">
                        {{ $fmtPct($swastaVal) }}% dari total
                    </span>
                </div>

                <div class="rounded-2xl bg-[#F9F5F0]/70 border border-[#F2EAD3] p-3.5 flex flex-col gap-2">
                    <label for="abroad_count" class="font-semibold text-[#4A6633] text-xs leading-4">
                        Luar Negeri
                    </label>
                    <input
                        id="abroad_count"
                        name="abroad_count"
                        type="number"
                        min="0"
                        required
                        value="{{ $abroadVal }}"
                        class="category-count-input h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-base text-[#344F1F] focus:outline-none"
                    >
                    <span id="abroad-pct" class="font-semibold text-[#4A6633] text-[11px]">
                        {{ $fmtPct($abroadVal) }}% dari total
                    </span>
                </div>

                <div class="rounded-2xl bg-[#F9F5F0]/70 border border-[#F2EAD3] p-3.5 flex flex-col gap-2">
                    <label for="other_count" class="font-semibold text-[#4A6633] text-xs leading-4">
                        Sekolah Lainnya
                    </label>
                    <input
                        id="other_count"
                        name="other_count"
                        type="number"
                        min="0"
                        required
                        value="{{ $otherVal }}"
                        class="category-count-input h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-base text-[#344F1F] focus:outline-none"
                    >
                    <span id="other-pct" class="font-semibold text-[#4A6633] text-[11px]">
                        {{ $fmtPct($otherVal) }}% dari total
                    </span>
                </div>
            </div>
        </section>

        {{-- Card 2: Rincian Sekolah Tujuan Lulusan --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Rincian Sekolah Tujuan Lulusan
                </h2>
                <p class="font-normal text-[#4A6633] text-xs leading-4">
                    Persentase dihitung otomatis dari total <span id="school-total-hint">{{ $totalVal }}</span> lulusan dan disinkronkan ke grafik donat.
                </p>
            </div>

            <div>
                <button
                    type="button"
                    id="add-school-btn"
                    class="inline-flex items-center px-4 py-2 rounded-full bg-[#F4991A] hover:bg-[#DC840C] font-bold text-[#1F3112] text-xs transition-colors"
                >
                    + Tambah Sekolah
                </button>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="border-b border-[#F2EAD3]">
                            <th class="py-3 pr-2 font-semibold text-[#4A6633] text-[11px] tracking-[0.6px] uppercase">RANK</th>
                            <th class="py-3 px-2 font-semibold text-[#4A6633] text-[11px] tracking-[0.6px] uppercase">NAMA SEKOLAH TUJUAN</th>
                            <th class="py-3 px-2 font-semibold text-[#4A6633] text-[11px] tracking-[0.6px] uppercase">KATEGORI</th>
                            <th class="py-3 px-2 font-semibold text-[#4A6633] text-[11px] tracking-[0.6px] uppercase">JUMLAH</th>
                            <th class="py-3 px-2 font-semibold text-[#4A6633] text-[11px] tracking-[0.6px] uppercase">PERSEN</th>
                            <th class="py-3 pl-2 font-semibold text-[#4A6633] text-[11px] tracking-[0.6px] uppercase text-right">AKSI</th>
                        </tr>
                    </thead>
                    <tbody id="schools-tbody" class="divide-y divide-[#F2EAD3]">
                        @foreach ($schoolList as $index => $school)
                            @php
                                $count = (int) ($school['student_count'] ?? 0);
                                $rankBadgeClass = match ($index) {
                                    0 => 'bg-[#344F1F] text-[#F9F5F0]',
                                    1 => 'bg-[#F4991A] text-[#1F3112]',
                                    default => 'bg-[#F2EAD3] text-[#344F1F]',
                                };
                            @endphp
                            <tr class="school-row">
                                <td class="py-3 pr-2">
                                    <span class="school-rank inline-flex items-center justify-center w-6 h-6 rounded-full font-bold text-xs {{ $rankBadgeClass }}">
                                        {{ $index + 1 }}
                                    </span>
                                </td>
                                <td class="py-3 px-2">
                                    <input
                                        type="text"
                                        required
                                        name="schools[{{ $index }}][school_name]"
                                        value="{{ $school['school_name'] ?? '' }}"
                                        class="school-name-input w-full min-w-[150px] bg-transparent font-bold text-[#344F1F] text-[13px] focus:outline-none focus:bg-[#F9F5F0] px-2 py-1 rounded-lg"
                                    >
                                </td>
                                <td class="py-3 px-2">
                                    <select
                                        name="schools[{{ $index }}][category]"
                                        class="school-cat-select h-8 px-2.5 rounded-full bg-[#F2EAD3]/70 font-semibold text-[#344F1F] text-xs focus:outline-none"
                                    >
                                        @foreach (['Negeri', 'Swasta', 'Luar Negeri', 'Lainnya'] as $cat)
                                            <option value="{{ $cat }}" {{ ($school['category'] ?? 'Negeri') === $cat ? 'selected' : '' }}>
                                                {{ $cat }}
                                            </option>
                                        @endforeach
                                    </select>
                                </td>
                                <td class="py-3 px-2">
                                    <input
                                        type="number"
                                        min="0"
                                        required
                                        name="schools[{{ $index }}][student_count]"
                                        value="{{ $count }}"
                                        class="school-count-input w-16 h-8 px-2.5 rounded-full bg-[#F9F5F0] border border-[#F2EAD3] focus:border-[#344F1F] font-bold text-xs text-[#344F1F] text-center focus:outline-none"
                                    >
                                </td>
                                <td class="py-3 px-2 font-bold text-[#344F1F] text-xs whitespace-nowrap">
                                    <span class="school-pct">{{ $fmtPct($count) }}%</span>
                                </td>
                                <td class="py-3 pl-2 text-right whitespace-nowrap">
                                    <button
                                        type="button"
                                        class="remove-school-btn p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                                        aria-label="Hapus sekolah"
                                    >
                                        <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="15" height="15" class="w-[15px] h-[15px]">
                                    </button>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            </div>
        </section>
    </div>

    {{-- KOLOM KANAN: Pratinjau Section 04 & Opsi Grafik (5 kolom) --}}
    <div class="lg:col-span-5 flex flex-col gap-6">
        {{-- Card 1: Pratinjau Section 04 --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Pratinjau Section 04
                </h2>
                <span class="px-2.5 py-0.5 rounded-full bg-[#F2EAD3] font-semibold text-[#344F1F] text-xs leading-4">
                    Halaman Tentang
                </span>
            </div>

            <div class="rounded-2xl bg-[#F9F5F0] border border-[#F2EAD3] p-4 flex flex-col gap-3">
                {{-- Top Highlight Banner --}}
                <div id="preview-top-banner" class="rounded-2xl bg-[#344F1F] p-4 flex items-center justify-between gap-3 {{ old('highlight_top', $highlightTop) ? '' : 'hidden' }}">
                    <div class="flex flex-col gap-0.5 min-w-0">
                        <span class="text-[10px] font-semibold text-[#F2EAD3]/80">
                            Tujuan terbanyak
                        </span>
                        <p id="preview-top-school" class="font-bold text-[#F9F5F0] text-xs leading-snug truncate">
                            {{ $topSchool['school_name'] ?? '-' }} &middot; {{ (int) ($topSchool['student_count'] ?? 0) }} dari {{ $totalVal }} lulusan
                        </p>
                    </div>
                    <span id="preview-top-pct" class="font-extrabold text-[#F4991A] text-xl shrink-0">
                        {{ $topPct }}%
                    </span>
                </div>

                {{-- Dark Forest Green Donut Card --}}
                <div class="rounded-2xl bg-[#1F3112] p-5 flex flex-col items-center gap-4">
                    <span id="preview-academic-year" class="px-3 py-1 rounded-full bg-[#344F1F]/80 font-semibold text-[#F2EAD3] text-[10px]">
                        Tahun Ajaran {{ old('academic_year', $academicYear) }}
                    </span>

                    {{-- Donut Chart --}}
                    <div class="relative w-28 h-28 flex items-center justify-center">
                        <div
                            id="preview-donut-ring"
                            class="w-28 h-28 rounded-full"
                            style="background: conic-gradient(#F4991A 0% 72.9%, #6B8E4E 72.9% 80.6%, #F2EAD3 80.6% 99.1%, #344F1F 99.1% 100%);"
                        ></div>
                        <div class="absolute w-[74px] h-[74px] rounded-full bg-[#1F3112] flex flex-col items-center justify-center text-center">
                            <span id="preview-donut-pct" class="font-extrabold text-[#F9F5F0] text-sm leading-tight">
                                {{ $topPct }}%
                            </span>
                            <span class="text-[9px] font-semibold text-[#F2EAD3]/80">
                                Teratas
                            </span>
                        </div>
                    </div>

                    {{-- 4 Mini Category Pills --}}
                    <div class="grid grid-cols-2 gap-2 w-full">
                        <div class="rounded-xl bg-[#344F1F]/50 border border-[#F2EAD3]/10 px-3 py-2">
                            <p id="preview-negeri-val" class="font-extrabold text-[#F4991A] text-xs">{{ $negeriVal }}</p>
                            <p class="text-[10px] font-semibold text-[#F2EAD3]/85">SMA / MA Negeri</p>
                        </div>
                        <div class="rounded-xl bg-[#344F1F]/50 border border-[#F2EAD3]/10 px-3 py-2">
                            <p id="preview-swasta-val" class="font-extrabold text-[#F4991A] text-xs">{{ $swastaVal }}</p>
                            <p class="text-[10px] font-semibold text-[#F2EAD3]/85">SMA / MA Swasta</p>
                        </div>
                        <div class="rounded-xl bg-[#344F1F]/50 border border-[#F2EAD3]/10 px-3 py-2">
                            <p id="preview-abroad-val" class="font-extrabold text-[#F4991A] text-xs">{{ $abroadVal }}</p>
                            <p class="text-[10px] font-semibold text-[#F2EAD3]/85">Luar Negeri</p>
                        </div>
                        <div class="rounded-xl bg-[#344F1F]/50 border border-[#F2EAD3]/10 px-3 py-2">
                            <p id="preview-other-val" class="font-extrabold text-[#F4991A] text-xs">{{ $otherVal }}</p>
                            <p class="text-[10px] font-semibold text-[#F2EAD3]/85">Lainnya</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {{-- Card 2: Opsi Grafik & Otomatisasi --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
            <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px] pb-1">
                Opsi Grafik &amp; Otomatisasi
            </h2>

            <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                <div class="flex flex-col gap-0.5">
                    <span class="font-bold text-[#344F1F] text-[13px] leading-[18px]">
                        Sorot Otomatis Tujuan Terbanyak
                    </span>
                    <span class="font-normal text-[#4A6633] text-xs leading-4">
                        Tampilkan peringkat #1 pada banner sorotan hijau atas
                    </span>
                </div>
                <span class="relative inline-flex items-center shrink-0">
                    <input id="toggle-highlight-top" type="checkbox" name="highlight_top" value="1" {{ old('highlight_top', $highlightTop) ? 'checked' : '' }} class="peer sr-only">
                    <span class="w-10 h-[22px] rounded-full bg-[#F2EAD3] peer-checked:bg-[#344F1F] transition-colors"></span>
                    <span class="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-[#F4991A] peer-checked:translate-x-[18px] transition-all"></span>
                </span>
            </label>

            <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                <div class="flex flex-col gap-0.5">
                    <span class="font-bold text-[#344F1F] text-[13px] leading-[18px]">
                        Hitung Persentase Otomatis
                    </span>
                    <span class="font-normal text-[#4A6633] text-xs leading-4">
                        Bagi jumlah siswa sekolah dengan total lulusan angkatan
                    </span>
                </div>
                <span class="relative inline-flex items-center shrink-0">
                    <input id="toggle-auto-percent" type="checkbox" name="auto_percent" value="1" {{ old('auto_percent', $autoPercent) ? 'checked' : '' }} class="peer sr-only">
                    <span class="w-10 h-[22px] rounded-full bg-[#F2EAD3] peer-checked:bg-[#344F1F] transition-colors"></span>
                    <span class="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-[#F4991A] peer-checked:translate-x-[18px] transition-all"></span>
                </span>
            </label>
        </section>
    </div>
</form>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', () => {
        const totalInput = document.getElementById('total_graduates');
        const negeriInput = document.getElementById('negeri_count');
        const swastaInput = document.getElementById('swasta_count');
        const abroadInput = document.getElementById('abroad_count');
        const otherInput = document.getElementById('other_count');
        const tbody = document.getElementById('schools-tbody');
        const donutRing = document.getElementById('preview-donut-ring');

        const formatPct = (val, total) => {
            const pct = total > 0 ? (val / total) * 100 : 0;
            return pct.toFixed(1).replace('.', ',');
        };

        const syncAll = () => {
            const total = Math.max(1, parseInt(totalInput?.value || '1', 10) || 1);
            const negeri = Math.max(0, parseInt(negeriInput?.value || '0', 10) || 0);
            const swasta = Math.max(0, parseInt(swastaInput?.value || '0', 10) || 0);
            const abroad = Math.max(0, parseInt(abroadInput?.value || '0', 10) || 0);
            const other = Math.max(0, parseInt(otherInput?.value || '0', 10) || 0);

            document.getElementById('school-total-hint').textContent = String(total);
            document.getElementById('negeri-pct').textContent = `${formatPct(negeri, total)}% dari total`;
            document.getElementById('swasta-pct').textContent = `${formatPct(swasta, total)}% dari total`;
            document.getElementById('abroad-pct').textContent = `${formatPct(abroad, total)}% dari total`;
            document.getElementById('other-pct').textContent = `${formatPct(other, total)}% dari total`;

            document.getElementById('preview-negeri-val').textContent = String(negeri);
            document.getElementById('preview-swasta-val').textContent = String(swasta);
            document.getElementById('preview-abroad-val').textContent = String(abroad);
            document.getElementById('preview-other-val').textContent = String(other);

            // Donut chart segments
            const sumCat = Math.max(1, negeri + swasta + abroad + other);
            const p1 = (swasta / sumCat) * 100;
            const p2 = p1 + (negeri / sumCat) * 100;
            const p3 = p2 + (other / sumCat) * 100;
            if (donutRing) {
                donutRing.style.background = `conic-gradient(#F4991A 0% ${p1.toFixed(1)}%, #6B8E4E ${p1.toFixed(1)}% ${p2.toFixed(1)}%, #F2EAD3 ${p2.toFixed(1)}% ${p3.toFixed(1)}%, #344F1F ${p3.toFixed(1)}% 100%)`;
            }

            // Rows & Top school
            const rows = Array.from(tbody?.querySelectorAll('.school-row') || []);
            let topName = '-';
            let topCount = -1;

            rows.forEach((row, idx) => {
                const rankBadge = row.querySelector('.school-rank');
                if (rankBadge) rankBadge.textContent = String(idx + 1);

                const nameIn = row.querySelector('.school-name-input');
                const catIn = row.querySelector('.school-cat-select');
                const countIn = row.querySelector('.school-count-input');
                const pctEl = row.querySelector('.school-pct');

                if (nameIn) nameIn.name = `schools[${idx}][school_name]`;
                if (catIn) catIn.name = `schools[${idx}][category]`;
                if (countIn) countIn.name = `schools[${idx}][student_count]`;

                const c = Math.max(0, parseInt(countIn?.value || '0', 10) || 0);
                if (pctEl) pctEl.textContent = `${formatPct(c, total)}%`;

                if (c > topCount) {
                    topCount = c;
                    topName = nameIn?.value.trim() || '-';
                }
            });

            const topPct = formatPct(Math.max(0, topCount), total);
            document.getElementById('preview-top-school').textContent = `${topName} · ${Math.max(0, topCount)} dari ${total} lulusan`;
            document.getElementById('preview-top-pct').textContent = `${topPct}%`;
            document.getElementById('preview-donut-pct').textContent = `${topPct}%`;
        };

        [totalInput, negeriInput, swastaInput, abroadInput, otherInput].forEach((el) => {
            el?.addEventListener('input', syncAll);
        });

        document.getElementById('academic_year')?.addEventListener('input', (e) => {
            const target = document.getElementById('preview-academic-year');
            if (target) target.textContent = `Tahun Ajaran ${e.target.value}`;
        });

        document.getElementById('toggle-highlight-top')?.addEventListener('change', (e) => {
            document.getElementById('preview-top-banner')?.classList.toggle('hidden', !e.target.checked);
        });

        tbody?.addEventListener('input', syncAll);
        tbody?.addEventListener('click', (e) => {
            const btn = e.target.closest('.remove-school-btn');
            if (btn) {
                if (tbody.querySelectorAll('.school-row').length <= 1) return;
                btn.closest('.school-row')?.remove();
                syncAll();
            }
        });

        document.getElementById('add-school-btn')?.addEventListener('click', () => {
            const idx = tbody?.querySelectorAll('.school-row').length || 0;
            const tr = document.createElement('tr');
            tr.className = 'school-row';
            tr.innerHTML = `
                <td class="py-3 pr-2">
                    <span class="school-rank inline-flex items-center justify-center w-6 h-6 rounded-full font-bold text-xs bg-[#F2EAD3] text-[#344F1F]">${idx + 1}</span>
                </td>
                <td class="py-3 px-2">
                    <input type="text" required name="schools[${idx}][school_name]" value="" placeholder="Nama sekolah tujuan" class="school-name-input w-full min-w-[150px] bg-transparent font-bold text-[#344F1F] text-[13px] focus:outline-none focus:bg-[#F9F5F0] px-2 py-1 rounded-lg">
                </td>
                <td class="py-3 px-2">
                    <select name="schools[${idx}][category]" class="school-cat-select h-8 px-2.5 rounded-full bg-[#F2EAD3]/70 font-semibold text-[#344F1F] text-xs focus:outline-none">
                        <option value="Negeri">Negeri</option>
                        <option value="Swasta">Swasta</option>
                        <option value="Luar Negeri">Luar Negeri</option>
                        <option value="Lainnya">Lainnya</option>
                    </select>
                </td>
                <td class="py-3 px-2">
                    <input type="number" min="0" required name="schools[${idx}][student_count]" value="0" class="school-count-input w-16 h-8 px-2.5 rounded-full bg-[#F9F5F0] border border-[#F2EAD3] focus:border-[#344F1F] font-bold text-xs text-[#344F1F] text-center focus:outline-none">
                </td>
                <td class="py-3 px-2 font-bold text-[#344F1F] text-xs whitespace-nowrap">
                    <span class="school-pct">0,0%</span>
                </td>
                <td class="py-3 pl-2 text-right whitespace-nowrap">
                    <button type="button" class="remove-school-btn p-1.5 rounded-lg hover:bg-red-50 transition-colors" aria-label="Hapus sekolah">
                        <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="15" height="15" class="w-[15px] h-[15px]">
                    </button>
                </td>
            `;
            tbody?.appendChild(tr);
            syncAll();
            tr.querySelector('.school-name-input')?.focus();
        });

        syncAll();
    });
</script>
@endpush
