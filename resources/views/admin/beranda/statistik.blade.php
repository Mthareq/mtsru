{{-- resources/views/admin/beranda/statistik.blade.php --}}
@extends('layouts.admin')

@section('title', 'Statistik Sekolah (Dalam Angka) — MTS Riyadlul Ulum')
@section('breadcrumb', 'Admin Panel / Halaman Beranda / Statistik & Dalam Angka')
@section('page-title', 'Statistik Sekolah (Dalam Angka)')

@section('topbar-actions')
    <a
        href="{{ route('admin.beranda.statistik') }}"
        class="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-[#F2EAD3] hover:bg-[#F2EAD3]/50 font-bold text-[#4A6633] text-[13px] tracking-[1.04px] transition-colors"
    >
        Batal / Reset
    </a>
    <button
        type="submit"
        form="statistik-form"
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

<form
    id="statistik-form"
    method="POST"
    action="{{ route('admin.beranda.statistik.update') }}"
    class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
>
    @csrf
    @method('PUT')

    {{-- KOLOM KIRI: Form Pengaturan (7 kolom) --}}
    <div class="lg:col-span-7 flex flex-col gap-6">
        {{-- Card 1: Judul & Sub-judul Bagian Dalam Angka --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Judul &amp; Sub-judul Bagian Dalam Angka
                </h2>
                <span class="px-3 py-1 rounded-full bg-[#F2EAD3]/70 font-semibold text-[#344F1F] text-xs leading-4 shrink-0">
                    Section {{ $sectionIndex }} &middot; Beranda
                </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div class="sm:col-span-4 flex flex-col gap-1.5">
                    <label for="section_index" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Nomor Indeks
                    </label>
                    <input
                        id="section_index"
                        name="section_index"
                        type="text"
                        required
                        value="{{ old('section_index', $sectionIndex) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>

                <div class="sm:col-span-8 flex flex-col gap-1.5">
                    <label for="eyebrow" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Label Eyebrow
                    </label>
                    <input
                        id="eyebrow"
                        name="eyebrow"
                        type="text"
                        required
                        value="{{ old('eyebrow', $eyebrow) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex flex-col gap-1.5">
                    <label for="title" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Judul Utama
                    </label>
                    <input
                        id="title"
                        name="title"
                        type="text"
                        required
                        value="{{ old('title', $title) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="highlighted_word" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Kata Sorotan (Aksen #F4991A)
                    </label>
                    <input
                        id="highlighted_word"
                        name="highlighted_word"
                        type="text"
                        value="{{ old('highlighted_word', $highlightedWord) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>
            </div>

            <div class="flex flex-col gap-1.5">
                <label for="subtitle" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Deskripsi Samping Kanan
                </label>
                <textarea
                    id="subtitle"
                    name="subtitle"
                    rows="2"
                    class="px-[17px] py-3 rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] leading-[22px] focus:outline-none transition-colors resize-y"
                >{{ old('subtitle', $subtitle) }}</textarea>
            </div>
        </section>

        {{-- Card 2: Data 4 Kartu Statistik Utama --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Data 4 Kartu Statistik Utama
                </h2>
                <span class="font-semibold text-[#4A6633] text-xs leading-4">
                    Tanda &lsquo;+&rsquo; otomatis berwarna emas (#F4991A)
                </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                @foreach ($sectionCards as $index => $card)
                    @php
                        $numVal = old("section_cards.{$index}.numeric_value", $card->numeric_value);
                        $suffixVal = old("section_cards.{$index}.suffix", $card->suffix ?? '+');
                        $labelVal = old("section_cards.{$index}.label", $card->label);
                        $iconFile = $card->icon_name ?: ('card-' . ($index + 1) . '.svg');
                    @endphp
                    <div class="rounded-2xl bg-[#F9F5F0]/60 border border-[#F2EAD3] p-4 flex flex-col gap-3">
                        <div class="flex items-center gap-2.5">
                            <div class="w-8 h-8 rounded-xl bg-[#344F1F] flex items-center justify-center shrink-0">
                                <img
                                    src="{{ asset('images/admin/statistik/' . $iconFile) }}"
                                    alt=""
                                    width="16"
                                    height="16"
                                    class="w-4 h-4"
                                >
                            </div>
                            <span class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                                Kartu 0{{ $index + 1 }}
                            </span>
                        </div>

                        <div class="grid grid-cols-12 gap-2.5">
                            <div class="col-span-8 flex flex-col gap-1">
                                <label class="font-semibold text-[#4A6633] text-xs leading-4">
                                    Angka
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    required
                                    name="section_cards[{{ $index }}][numeric_value]"
                                    value="{{ $numVal }}"
                                    data-stat-card-value="{{ $index }}"
                                    class="h-[42px] px-3.5 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-sm font-bold text-[#344F1F] focus:outline-none"
                                >
                            </div>
                            <div class="col-span-4 flex flex-col gap-1">
                                <label class="font-semibold text-[#4A6633] text-xs leading-4">
                                    Simbol
                                </label>
                                <input
                                    type="text"
                                    maxlength="10"
                                    name="section_cards[{{ $index }}][suffix]"
                                    value="{{ $suffixVal }}"
                                    data-stat-card-suffix="{{ $index }}"
                                    class="h-[42px] px-3 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-sm font-bold text-[#995A00] text-center focus:outline-none"
                                >
                            </div>
                        </div>

                        <div class="flex flex-col gap-1">
                            <label class="font-semibold text-[#4A6633] text-xs leading-4">
                                Label Metrik
                            </label>
                            <input
                                type="text"
                                required
                                name="section_cards[{{ $index }}][label]"
                                value="{{ $labelVal }}"
                                data-stat-card-label="{{ $index }}"
                                class="h-[42px] px-3.5 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-[13px] font-semibold text-[#344F1F] focus:outline-none"
                            >
                        </div>
                    </div>
                @endforeach
            </div>
        </section>

        {{-- Card 3: Angka Cepat di Hero Beranda --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Angka Cepat di Hero Beranda
                </h2>
                <span class="font-semibold text-[#4A6633] text-xs leading-4">
                    Tampil di bawah tombol CTA Hero
                </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                @foreach ($heroQuickStats as $index => $quick)
                    @php
                        $qNum = old("hero_quick.{$index}.numeric_value", $quick->numeric_value);
                        $qSuffix = old("hero_quick.{$index}.suffix", $quick->suffix ?? '+');
                        $qLabel = old("hero_quick.{$index}.label", $quick->label);
                    @endphp
                    <div class="rounded-2xl bg-[#F9F5F0]/60 border border-[#F2EAD3] p-3.5 flex flex-col gap-2.5">
                        <div class="grid grid-cols-12 gap-2">
                            <input
                                type="number"
                                min="0"
                                required
                                name="hero_quick[{{ $index }}][numeric_value]"
                                value="{{ $qNum }}"
                                class="col-span-8 h-[42px] px-3 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-sm text-[#344F1F] focus:outline-none"
                            >
                            <input
                                type="text"
                                maxlength="10"
                                name="hero_quick[{{ $index }}][suffix]"
                                value="{{ $qSuffix }}"
                                class="col-span-4 h-[42px] px-2 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-sm text-[#995A00] text-center focus:outline-none"
                            >
                        </div>
                        <input
                            type="text"
                            required
                            name="hero_quick[{{ $index }}][label]"
                            value="{{ $qLabel }}"
                            class="h-[38px] px-3.5 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-xs font-semibold text-[#4A6633] focus:outline-none"
                        >
                    </div>
                @endforeach
            </div>
        </section>
    </div>

    {{-- KOLOM KANAN: Pratinjau & Otomatisasi (5 kolom) --}}
    <div class="lg:col-span-5 flex flex-col gap-6">
        {{-- Card 1: Pratinjau Tampilan Gelap --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
            <div class="flex items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Pratinjau Tampilan Gelap
                </h2>
                <span class="px-2.5 py-0.5 rounded-full bg-[#F2EAD3] font-semibold text-[#344F1F] text-xs leading-4">
                    Section {{ $sectionIndex }}
                </span>
            </div>

            <div class="rounded-2xl bg-[#1F3112] p-5 flex flex-col gap-4 border border-[#344F1F]/30">
                <div class="flex flex-col gap-1">
                    <div class="flex items-center gap-2 text-[11px] font-semibold text-[#F4991A]">
                        <span id="preview-index">{{ $sectionIndex }}</span>
                        <span class="text-[#F2EAD3]/40">&mdash;</span>
                        <span id="preview-eyebrow" class="text-[#F2EAD3]/80">{{ $eyebrow }}</span>
                    </div>
                    <h3 class="text-lg font-extrabold text-[#F9F5F0] leading-snug">
                        <span id="preview-title">{{ $title }}</span>
                        <span id="preview-highlight" class="text-[#F4991A]">{{ $highlightedWord }}</span>
                    </h3>
                </div>

                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    @foreach ($sectionCards as $index => $card)
                        <div class="rounded-2xl bg-[#344F1F]/60 border border-[#F2EAD3]/10 p-3 text-center flex flex-col gap-0.5">
                            <p class="text-base font-extrabold text-[#F9F5F0] leading-tight">
                                <span data-preview-card-value="{{ $index }}">{{ $card->numeric_value }}</span><span data-preview-card-suffix="{{ $index }}" class="text-[#F4991A]">{{ $card->suffix ?? '+' }}</span>
                            </p>
                            <p data-preview-card-label="{{ $index }}" class="text-[10px] font-semibold text-[#F2EAD3]/85 leading-tight">
                                {{ $card->label }}
                            </p>
                        </div>
                    @endforeach
                </div>
            </div>
        </section>

        {{-- Card 2: Sumber Data & Otomatisasi --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div>
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Sumber Data &amp; Otomatisasi
                </h2>
                <p class="mt-1 font-semibold text-[#4A6633] text-xs leading-[18px]">
                    Hubungkan angka statistik dengan database modul kesiswaan atau isi manual.
                </p>
            </div>

            <div class="flex flex-col gap-3">
                {{-- Toggle 1: Hitung Otomatis Prestasi Siswa --}}
                <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                    <div class="flex flex-col gap-0.5">
                        <span class="font-bold text-[#344F1F] text-[13px] tracking-[0.5px] leading-[18px]">
                            Hitung Otomatis Prestasi Siswa
                        </span>
                        <span class="font-normal text-[#4A6633] text-xs leading-4">
                            Ambil total dari modul Prestasi Siswa (saat ini: {{ $prestasiCount }})
                        </span>
                    </div>
                    <span class="relative inline-flex items-center shrink-0">
                        <input
                            type="checkbox"
                            name="auto_sync_prestasi"
                            value="1"
                            {{ old('auto_sync_prestasi', $autoSyncPrestasi) ? 'checked' : '' }}
                            class="peer sr-only"
                        >
                        <span class="w-10 h-[22px] rounded-full bg-[#F2EAD3] peer-checked:bg-[#344F1F] transition-colors"></span>
                        <span class="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-[#F4991A] peer-checked:translate-x-[18px] transition-all"></span>
                    </span>
                </label>

                {{-- Toggle 2: Animasi Counter Saat Scroll --}}
                <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                    <div class="flex flex-col gap-0.5">
                        <span class="font-bold text-[#344F1F] text-[13px] tracking-[0.5px] leading-[18px]">
                            Animasi Counter Saat Scroll
                        </span>
                        <span class="font-normal text-[#4A6633] text-xs leading-4">
                            Angka menghitung naik saat pengunjung melihat bagian ini
                        </span>
                    </div>
                    <span class="relative inline-flex items-center shrink-0">
                        <input
                            type="checkbox"
                            name="scroll_animation"
                            value="1"
                            {{ old('scroll_animation', $scrollAnimation) ? 'checked' : '' }}
                            class="peer sr-only"
                        >
                        <span class="w-10 h-[22px] rounded-full bg-[#F2EAD3] peer-checked:bg-[#344F1F] transition-colors"></span>
                        <span class="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-[#F4991A] peer-checked:translate-x-[18px] transition-all"></span>
                    </span>
                </label>
            </div>
        </section>
    </div>
</form>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', () => {
        const bindText = (inputId, targetId) => {
            const input = document.getElementById(inputId);
            const target = document.getElementById(targetId);
            input?.addEventListener('input', () => {
                if (target) target.textContent = input.value;
            });
        };

        bindText('section_index', 'preview-index');
        bindText('eyebrow', 'preview-eyebrow');
        bindText('title', 'preview-title');
        bindText('highlighted_word', 'preview-highlight');

        document.querySelectorAll('[data-stat-card-value]').forEach((el) => {
            const idx = el.dataset.statCardValue;
            const target = document.querySelector(`[data-preview-card-value="${idx}"]`);
            el.addEventListener('input', () => {
                if (target) target.textContent = el.value || '0';
            });
        });

        document.querySelectorAll('[data-stat-card-suffix]').forEach((el) => {
            const idx = el.dataset.statCardSuffix;
            const target = document.querySelector(`[data-preview-card-suffix="${idx}"]`);
            el.addEventListener('input', () => {
                if (target) target.textContent = el.value;
            });
        });

        document.querySelectorAll('[data-stat-card-label]').forEach((el) => {
            const idx = el.dataset.statCardLabel;
            const target = document.querySelector(`[data-preview-card-label="${idx}"]`);
            el.addEventListener('input', () => {
                if (target) target.textContent = el.value;
            });
        });
    });
</script>
@endpush
