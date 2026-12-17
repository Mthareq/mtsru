{{-- resources/views/admin/beranda/hero-running-text.blade.php --}}
@extends('layouts.admin')

@section('title', 'Pengaturan Hero & Running Text — MTS Riyadlul Ulum')
@section('breadcrumb', 'Admin Panel / Halaman Beranda / Hero & Running Text')
@section('page-title', 'Pengaturan Hero & Running Text')

@section('topbar-actions')
    <a
        href="{{ route('admin.beranda.hero') }}"
        class="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-[#F2EAD3] hover:bg-[#F2EAD3]/50 font-bold text-[#4A6633] text-[13px] tracking-[1.04px] transition-colors"
    >
        Batal / Reset
    </a>
    <button
        type="submit"
        form="hero-running-text-form"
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
    id="hero-running-text-form"
    method="POST"
    action="{{ route('admin.beranda.hero.update') }}"
    enctype="multipart/form-data"
    class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
>
    @csrf
    @method('PUT')

    {{-- KOLOM KIRI: Form Editor (7 kolom) --}}
    <div class="lg:col-span-7 flex flex-col gap-6">
        {{-- Card 1: Teks Utama & Sub-judul Hero --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Teks Utama &amp; Sub-judul Hero
                </h2>

                <label class="inline-flex items-center gap-2.5 cursor-pointer select-none">
                    <span class="font-semibold text-[#4A6633] text-xs leading-4">
                        Tampilkan Hero
                    </span>
                    <span class="relative inline-flex items-center">
                        <input
                            type="checkbox"
                            name="is_hero_visible"
                            value="1"
                            {{ old('is_hero_visible', $isHeroVisible) ? 'checked' : '' }}
                            class="peer sr-only"
                        >
                        <span class="w-10 h-[22px] rounded-full bg-[#F2EAD3] peer-checked:bg-[#344F1F] transition-colors"></span>
                        <span class="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-[#F4991A] peer-checked:translate-x-[18px] transition-all"></span>
                    </span>
                </label>
            </div>

            {{-- Teks Lokasi / Eyebrow --}}
            <div class="flex flex-col gap-1.5">
                <label for="eyebrow" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Teks Lokasi / Eyebrow
                </label>
                <input
                    id="eyebrow"
                    name="eyebrow"
                    type="text"
                    value="{{ old('eyebrow', $eyebrow) }}"
                    class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                >
            </div>

            {{-- Judul Utama (H1) --}}
            <div class="flex flex-col gap-1.5">
                <label for="title" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Judul Utama (H1)
                </label>
                <input
                    id="title"
                    name="title"
                    type="text"
                    required
                    value="{{ old('title', $title) }}"
                    class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-bold text-[#344F1F] focus:outline-none transition-colors"
                >
            </div>

            {{-- Sub-judul / Slogan --}}
            <div class="flex flex-col gap-1.5">
                <label for="slogan" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Sub-judul / Slogan
                </label>
                <input
                    id="slogan"
                    name="slogan"
                    type="text"
                    value="{{ old('slogan', $slogan) }}"
                    class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                >
            </div>

            {{-- Deskripsi Singkat --}}
            <div class="flex flex-col gap-1.5">
                <label for="subtitle" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Deskripsi Singkat
                </label>
                <textarea
                    id="subtitle"
                    name="subtitle"
                    rows="3"
                    class="px-[17px] py-3 rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] leading-[22px] focus:outline-none transition-colors resize-y"
                >{{ old('subtitle', $subtitle) }}</textarea>
            </div>

            {{-- Primary CTA & Secondary CTA --}}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="rounded-2xl bg-[#F9F5F0]/60 border border-[#F2EAD3] p-4 flex flex-col gap-2.5">
                    <span class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Tombol Utama (Primary CTA)
                    </span>
                    <input
                        id="cta_label"
                        name="cta_label"
                        type="text"
                        value="{{ old('cta_label', $ctaLabel) }}"
                        placeholder="Label tombol"
                        class="h-[42px] px-[15px] rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-[13px] font-semibold text-[#344F1F] focus:outline-none"
                    >
                    <input
                        id="cta_url"
                        name="cta_url"
                        type="text"
                        value="{{ old('cta_url', $ctaUrl) }}"
                        placeholder="/tentang-kami"
                        class="h-[38px] px-[15px] rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-xs font-normal text-[#4A6633] focus:outline-none"
                    >
                </div>

                <div class="rounded-2xl bg-[#F9F5F0]/60 border border-[#F2EAD3] p-4 flex flex-col gap-2.5">
                    <span class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Tombol Sekunder (Ghost CTA)
                    </span>
                    <input
                        id="secondary_cta_label"
                        name="secondary_cta_label"
                        type="text"
                        value="{{ old('secondary_cta_label', $secondaryCtaLabel) }}"
                        placeholder="Label tombol"
                        class="h-[42px] px-[15px] rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-[13px] font-semibold text-[#344F1F] focus:outline-none"
                    >
                    <input
                        id="secondary_cta_url"
                        name="secondary_cta_url"
                        type="text"
                        value="{{ old('secondary_cta_url', $secondaryCtaUrl) }}"
                        placeholder="/ppdb"
                        class="h-[38px] px-[15px] rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-xs font-normal text-[#4A6633] focus:outline-none"
                    >
                </div>
            </div>
        </section>

        {{-- Card 2: Badge Akreditasi Bawah Hero --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Badge Akreditasi Bawah Hero
                </h2>
                <button
                    type="button"
                    id="add-badge-btn"
                    class="px-3.5 py-1.5 rounded-full bg-[#F2EAD3] hover:bg-[#F4991A]/30 font-semibold text-[#344F1F] text-xs leading-4 transition-colors"
                >
                    + Tambah Badge
                </button>
            </div>

            <div id="badges-container" class="flex flex-wrap gap-2.5">
                @foreach (old('badges', $badges) as $badge)
                    <div class="badge-chip inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F9F5F0] border border-[#F2EAD3]">
                        <input type="hidden" name="badges[]" value="{{ $badge }}">
                        <span class="font-semibold text-[#344F1F] text-xs leading-4">{{ $badge }}</span>
                        <button type="button" class="remove-badge-btn p-0.5 hover:opacity-70" aria-label="Hapus badge">
                            <img src="{{ asset('images/admin/hero/close.svg') }}" alt="" width="13" height="13" class="w-[13px] h-[13px]">
                        </button>
                    </div>
                @endforeach
            </div>
        </section>

        {{-- Card 2.5: Angka Cepat di Hero Beranda --}}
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
                                data-quick-value="{{ $index }}"
                                class="col-span-8 h-[42px] px-3 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-sm text-[#344F1F] focus:outline-none"
                            >
                            <input
                                type="text"
                                maxlength="10"
                                name="hero_quick[{{ $index }}][suffix]"
                                value="{{ $qSuffix }}"
                                data-quick-suffix="{{ $index }}"
                                class="col-span-4 h-[42px] px-2 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-sm text-[#995A00] text-center focus:outline-none"
                            >
                        </div>
                        <input
                            type="text"
                            required
                            name="hero_quick[{{ $index }}][label]"
                            value="{{ $qLabel }}"
                            data-quick-label="{{ $index }}"
                            class="h-[38px] px-3.5 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-xs font-semibold text-[#4A6633] focus:outline-none"
                        >
                    </div>
                @endforeach
            </div>
        </section>

        {{-- Card 3: Teks Berjalan (Marquee Bar) --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Teks Berjalan (Marquee Bar)
                </h2>
                <select
                    name="marquee_speed"
                    class="h-8 px-3 rounded-full bg-[#F9F5F0] border border-[#F2EAD3] font-semibold text-[#344F1F] text-xs focus:outline-none focus:border-[#344F1F]"
                >
                    <option value="slow" {{ old('marquee_speed', $marqueeSpeed) === 'slow' ? 'selected' : '' }}>Kecepatan: Lambat</option>
                    <option value="normal" {{ old('marquee_speed', $marqueeSpeed) === 'normal' ? 'selected' : '' }}>Kecepatan: Normal</option>
                    <option value="fast" {{ old('marquee_speed', $marqueeSpeed) === 'fast' ? 'selected' : '' }}>Kecepatan: Cepat</option>
                </select>
            </div>

            <div id="running-texts-container" class="flex flex-col gap-2.5">
                @foreach (old('running_texts', $runningTexts) as $textItem)
                    <div class="running-text-row flex items-center gap-3 px-[15px] py-2.5 rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3]">
                        <img
                            src="{{ asset('images/admin/hero/drag.svg') }}"
                            alt=""
                            width="16"
                            height="16"
                            class="w-4 h-4 shrink-0 opacity-70"
                        >
                        <input
                            type="text"
                            name="running_texts[]"
                            value="{{ $textItem }}"
                            class="running-text-input w-full bg-transparent font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px] focus:outline-none"
                        >
                        <button
                            type="button"
                            class="remove-running-text-btn p-1 rounded-lg hover:bg-red-50 transition-colors shrink-0"
                            aria-label="Hapus poin"
                        >
                            <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="16" height="16" class="w-4 h-4">
                        </button>
                    </div>
                @endforeach
            </div>

            <button
                type="button"
                id="add-running-text-btn"
                class="w-full py-2.5 rounded-[24px] border border-dashed border-[#4A6633]/40 hover:border-[#344F1F] hover:bg-[#F9F5F0]/60 font-bold text-[#344F1F] text-[13px] tracking-[1.04px] transition-colors"
            >
                + Tambah Poin Running Text
            </button>
        </section>
    </div>

    {{-- KOLOM KANAN: Media & Pratinjau (5 kolom) --}}
    <div class="lg:col-span-5 flex flex-col gap-6">
        {{-- Card 1: Foto Latar Lobi Sekolah --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
            <div>
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Foto Latar Lobi Sekolah
                </h2>
                <p class="mt-1 font-semibold text-[#4A6633] text-xs leading-4">
                    Rekomendasi resolusi 1920&times;1080px (JPG/WebP, maks. 3MB).
                </p>
            </div>

            <div class="relative h-[180px] rounded-2xl overflow-hidden border border-[#F2EAD3] bg-[#1F3112]">
                <img
                    id="banner-preview-img"
                    src="{{ asset($bannerImage) }}"
                    alt="Foto latar lobi sekolah"
                    class="w-full h-full object-cover"
                >
                <div class="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1F3112]/90 to-transparent flex items-end justify-between px-3.5 pb-3">
                    <span id="banner-filename" class="font-semibold text-[#F9F5F0] text-xs leading-4 truncate pr-2">
                        {{ basename($bannerImage) }}
                    </span>
                    <label
                        for="banner_image_file"
                        class="cursor-pointer px-3 py-1 rounded-full bg-[#F4991A] hover:bg-[#DC840C] font-semibold text-[#1F3112] text-xs leading-4 shrink-0 transition-colors"
                    >
                        Ganti Foto
                    </label>
                </div>
                <input
                    id="banner_image_file"
                    name="banner_image_file"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    class="hidden"
                >
            </div>
        </section>

        {{-- Card 2: Pratinjau Tampilan Publik --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
            <div class="flex items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Pratinjau Tampilan Publik
                </h2>
                <span class="px-2.5 py-0.5 rounded-full bg-[#F2EAD3] font-semibold text-[#344F1F] text-xs leading-4">
                    Desktop 1440px
                </span>
            </div>

            <div class="rounded-2xl overflow-hidden bg-[#1F3112] border border-[#344F1F]/20">
                <div class="relative p-5 min-h-[210px] flex flex-col justify-between">
                    <img
                        id="live-preview-bg"
                        src="{{ asset($bannerImage) }}"
                        alt=""
                        class="absolute inset-0 w-full h-full object-cover opacity-35"
                    >
                    <div
                        class="absolute inset-0"
                        style="background-image: linear-gradient(90deg, rgba(31, 49, 18, 0.96) 0%, rgba(52, 79, 31, 0.72) 100%);"
                    ></div>

                    <div class="relative z-10 flex flex-col gap-1.5">
                        <span id="preview-eyebrow" class="text-[11px] font-semibold text-[#F2EAD3]/80">
                            {{ $eyebrow }}
                        </span>
                        <h3 id="preview-title" class="text-lg font-extrabold text-[#F9F5F0] leading-snug">
                            {{ $title }}
                        </h3>
                        <p id="preview-slogan" class="text-xs font-semibold text-[#F4991A]">
                            {{ $slogan }}
                        </p>

                        <div class="flex flex-wrap gap-2 pt-2">
                            <span id="preview-cta-primary" class="px-3 py-1 rounded-full bg-[#F4991A] text-[#1F3112] text-[11px] font-bold">
                                {{ $ctaLabel }}
                            </span>
                            <span id="preview-cta-secondary" class="px-3 py-1 rounded-full border border-[#F9F5F0]/40 text-[#F9F5F0] text-[11px] font-semibold">
                                {{ $secondaryCtaLabel }}
                            </span>
                        </div>
                    </div>

                    <div class="relative z-10 flex items-center gap-6 pt-5 mt-4 border-t border-[#F2EAD3]/15">
                        @foreach ($heroQuickStats as $index => $stat)
                            <div>
                                <p class="text-sm font-extrabold text-[#F9F5F0]"><span data-preview-quick-value="{{ $index }}">{{ $stat->numeric_value }}</span><span data-preview-quick-suffix="{{ $index }}">{{ $stat->suffix }}</span></p>
                                <p data-preview-quick-label="{{ $index }}" class="text-[10px] text-[#F2EAD3]/80">{{ $stat->label }}</p>
                            </div>
                        @endforeach
                    </div>
                </div>

                {{-- Mini Marquee Preview --}}
                <div class="bg-[#1A290F] border-t border-[#F2EAD3]/15 px-4 py-2 overflow-hidden">
                    <p id="preview-marquee" class="text-[10px] font-bold tracking-wider text-[#F2EAD3] uppercase truncate">
                        &bull; {{ implode('   •   ', $runningTexts) }}
                    </p>
                </div>
            </div>
        </section>
    </div>
</form>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', () => {
        // Live Preview Sync
        const bindLiveText = (inputId, targetId) => {
            const input = document.getElementById(inputId);
            const target = document.getElementById(targetId);
            input?.addEventListener('input', () => {
                if (target) target.textContent = input.value;
            });
        };

        bindLiveText('eyebrow', 'preview-eyebrow');
        bindLiveText('title', 'preview-title');
        bindLiveText('slogan', 'preview-slogan');
        bindLiveText('cta_label', 'preview-cta-primary');
        bindLiveText('secondary_cta_label', 'preview-cta-secondary');

        // Live Sync Angka Cepat Hero
        document.querySelectorAll('[data-quick-value]').forEach((el) => {
            const idx = el.dataset.quickValue;
            const target = document.querySelector(`[data-preview-quick-value="${idx}"]`);
            el.addEventListener('input', () => {
                if (target) target.textContent = el.value || '0';
            });
        });
        document.querySelectorAll('[data-quick-suffix]').forEach((el) => {
            const idx = el.dataset.quickSuffix;
            const target = document.querySelector(`[data-preview-quick-suffix="${idx}"]`);
            el.addEventListener('input', () => {
                if (target) target.textContent = el.value;
            });
        });
        document.querySelectorAll('[data-quick-label]').forEach((el) => {
            const idx = el.dataset.quickLabel;
            const target = document.querySelector(`[data-preview-quick-label="${idx}"]`);
            el.addEventListener('input', () => {
                if (target) target.textContent = el.value;
            });
        });

        // Image Upload Preview
        const fileInput = document.getElementById('banner_image_file');
        const previewImg = document.getElementById('banner-preview-img');
        const liveBg = document.getElementById('live-preview-bg');
        const filenameEl = document.getElementById('banner-filename');

        fileInput?.addEventListener('change', () => {
            const file = fileInput.files?.[0];
            if (!file) return;
            const url = URL.createObjectURL(file);
            if (previewImg) previewImg.src = url;
            if (liveBg) liveBg.src = url;
            if (filenameEl) filenameEl.textContent = file.name;
        });

        // Badges Add / Remove
        const badgesContainer = document.getElementById('badges-container');
        const addBadgeBtn = document.getElementById('add-badge-btn');

        badgesContainer?.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('.remove-badge-btn');
            if (removeBtn) {
                removeBtn.closest('.badge-chip')?.remove();
            }
        });

        addBadgeBtn?.addEventListener('click', () => {
            const label = prompt('Masukkan teks badge akreditasi:');
            if (!label || !label.trim()) return;
            const clean = label.trim();
            const chip = document.createElement('div');
            chip.className = 'badge-chip inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F9F5F0] border border-[#F2EAD3]';
            chip.innerHTML = `
                <input type="hidden" name="badges[]" value="">
                <span class="font-semibold text-[#344F1F] text-xs leading-4"></span>
                <button type="button" class="remove-badge-btn p-0.5 hover:opacity-70" aria-label="Hapus badge">
                    <img src="{{ asset('images/admin/hero/close.svg') }}" alt="" width="13" height="13" class="w-[13px] h-[13px]">
                </button>
            `;
            chip.querySelector('input').value = clean;
            chip.querySelector('span').textContent = clean;
            badgesContainer?.appendChild(chip);
        });

        // Running Text Add / Remove / Live Sync
        const runningContainer = document.getElementById('running-texts-container');
        const addRunningBtn = document.getElementById('add-running-text-btn');
        const previewMarquee = document.getElementById('preview-marquee');

        const syncMarqueePreview = () => {
            if (!previewMarquee || !runningContainer) return;
            const values = Array.from(runningContainer.querySelectorAll('.running-text-input'))
                .map((el) => el.value.trim())
                .filter(Boolean);
            previewMarquee.textContent = values.length ? '• ' + values.join('   •   ') : '• Belum ada teks berjalan';
        };

        runningContainer?.addEventListener('input', syncMarqueePreview);
        runningContainer?.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('.remove-running-text-btn');
            if (removeBtn) {
                removeBtn.closest('.running-text-row')?.remove();
                syncMarqueePreview();
            }
        });

        addRunningBtn?.addEventListener('click', () => {
            const row = document.createElement('div');
            row.className = 'running-text-row flex items-center gap-3 px-[15px] py-2.5 rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3]';
            row.innerHTML = `
                <img src="{{ asset('images/admin/hero/drag.svg') }}" alt="" width="16" height="16" class="w-4 h-4 shrink-0 opacity-70">
                <input type="text" name="running_texts[]" value="" placeholder="Tulis poin running text..." class="running-text-input w-full bg-transparent font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px] focus:outline-none">
                <button type="button" class="remove-running-text-btn p-1 rounded-lg hover:bg-red-50 transition-colors shrink-0" aria-label="Hapus poin">
                    <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="16" height="16" class="w-4 h-4">
                </button>
            `;
            runningContainer?.appendChild(row);
            row.querySelector('input')?.focus();
        });
    });
</script>
@endpush
