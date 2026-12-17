{{-- resources/views/admin/kelembagaan/visi-misi.blade.php --}}
@extends('layouts.admin')

@section('title', 'Visi & Misi Sekolah — MTS Riyadlul Ulum')
@section('breadcrumb', 'Admin Panel / Profil & Kelembagaan / Visi & Misi Sekolah')
@section('page-title', 'Visi & Misi Sekolah')

@section('topbar-actions')
    <a
        href="{{ route('admin.kelembagaan.visi-misi') }}"
        class="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-[#F2EAD3] hover:bg-[#F2EAD3]/50 font-bold text-[#4A6633] text-[13px] tracking-[1.04px] transition-colors"
    >
        Batal / Reset
    </a>
    <button
        type="submit"
        form="visi-misi-form"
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
    $missionList = old('missions', $missions);
@endphp

<form
    id="visi-misi-form"
    method="POST"
    action="{{ route('admin.kelembagaan.visi-misi.update') }}"
    enctype="multipart/form-data"
    class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
>
    @csrf
    @method('PUT')

    {{-- KOLOM KIRI: Visi & Daftar Misi (7 kolom) --}}
    <div class="lg:col-span-7 flex flex-col gap-6">
        {{-- Card 1: Teks Visi Utama & Sorotan Frasa --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Teks Visi Utama &amp; Sorotan Frasa
                </h2>
                <span class="px-3 py-1 rounded-full bg-[#F2EAD3]/70 font-semibold text-[#344F1F] text-xs leading-4 shrink-0">
                    Halaman Tentang &middot; {{ $sectionIndex }}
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
                    <label for="section_title" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Judul Bagian
                    </label>
                    <input
                        id="section_title"
                        name="section_title"
                        type="text"
                        required
                        value="{{ old('section_title', $sectionTitle) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>
            </div>

            <div class="flex flex-col gap-1.5">
                <label for="vision_text" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Kalimat Visi Sekolah Lengkap
                </label>
                <textarea
                    id="vision_text"
                    name="vision_text"
                    rows="3"
                    required
                    class="px-[17px] py-3 rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] leading-[22px] focus:outline-none transition-colors resize-y"
                >{{ old('vision_text', $visionText) }}</textarea>
            </div>

            {{-- Frasa yang Disorot Warna Emas (#F4991A) --}}
            <div class="flex flex-col gap-2">
                <label class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Frasa yang Disorot Warna Emas (#F4991A)
                </label>
                <div id="highlight-words-container" class="flex flex-wrap items-center gap-2">
                    @foreach (old('highlighted_words', $highlightedWords) as $word)
                        <div class="highlight-chip inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4991A]/15 border border-[#F4991A]/40">
                            <input type="hidden" name="highlighted_words[]" value="{{ $word }}">
                            <span class="font-bold text-[#995A00] text-xs leading-4">{{ $word }}</span>
                            <button type="button" class="remove-highlight-btn p-0.5 hover:opacity-70" aria-label="Hapus sorotan">
                                <img src="{{ asset('images/admin/hero/close.svg') }}" alt="" width="12" height="12" class="w-3 h-3">
                            </button>
                        </div>
                    @endforeach

                    <button
                        type="button"
                        id="add-highlight-btn"
                        class="px-3 py-1.5 rounded-full bg-[#F2EAD3] hover:bg-[#F4991A]/30 font-semibold text-[#344F1F] text-xs leading-4 transition-colors"
                    >
                        + Tambah Sorotan
                    </button>
                </div>
            </div>
        </section>

        {{-- Card 2: Daftar Misi Sekolah --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                        Daftar Misi Sekolah (<span id="mission-count">{{ count($missionList) }}</span> Poin)
                    </h2>
                    <p class="mt-1 font-normal text-[#4A6633] text-xs leading-4">
                        Atur poin misi yang tampil sebagai kartu di halaman Tentang Kami.
                    </p>
                </div>
                <button
                    type="button"
                    id="add-mission-btn"
                    class="inline-flex items-center px-4 py-2 rounded-full bg-[#F4991A] hover:bg-[#DC840C] font-bold text-[#1F3112] text-xs transition-colors shrink-0"
                >
                    + Tambah Poin Misi
                </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex flex-col gap-1.5">
                    <label for="mission_heading" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Judul Bagian Misi (H2)
                    </label>
                    <input
                        id="mission_heading"
                        name="mission_heading"
                        type="text"
                        required
                        value="{{ old('mission_heading', $missionHeading) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="mission_subheading" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Sub-judul Kanan
                    </label>
                    <input
                        id="mission_subheading"
                        name="mission_subheading"
                        type="text"
                        value="{{ old('mission_subheading', $missionSubheading) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>
            </div>

            {{-- Daftar Poin Misi --}}
            <div id="missions-container" class="flex flex-col gap-3">
                @foreach ($missionList as $index => $missionText)
                    <div class="mission-row flex items-start gap-3 px-4 py-3 rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3]">
                        <div class="flex items-center gap-2 pt-1 shrink-0">
                            <img src="{{ asset('images/admin/hero/drag.svg') }}" alt="" width="16" height="16" class="w-4 h-4 opacity-60">
                            <span class="mission-number font-extrabold text-[#F4991A] text-xs w-5">
                                {{ str_pad((string) ($index + 1), 2, '0', STR_PAD_LEFT) }}
                            </span>
                        </div>

                        <textarea
                            name="missions[]"
                            rows="2"
                            required
                            class="mission-input flex-1 bg-transparent text-[13px] font-medium text-[#344F1F] leading-[19px] focus:outline-none resize-none"
                        >{{ $missionText }}</textarea>

                        <button
                            type="button"
                            class="remove-mission-btn p-1 rounded-lg hover:bg-red-50 transition-colors shrink-0 mt-0.5"
                            aria-label="Hapus poin misi"
                        >
                            <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="16" height="16" class="w-4 h-4">
                        </button>
                    </div>
                @endforeach
            </div>
        </section>
    </div>

    {{-- KOLOM KANAN: Foto Dekoratif & Pratinjau Halaman Tentang (5 kolom) --}}
    <div class="lg:col-span-5 flex flex-col gap-6">
        {{-- Card 1: Foto Dekoratif Sisi Kanan Banner --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
            <div>
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Foto Dekoratif Sisi Kanan Banner
                </h2>
                <p class="mt-1 font-semibold text-[#4A6633] text-xs leading-4">
                    Menyatu dengan gradien hijau hutan (#1D2E11) di sisi kiri.
                </p>
            </div>

            <div class="relative h-[180px] rounded-2xl overflow-hidden border border-[#F2EAD3] bg-[#1F3112]">
                <img
                    id="banner-preview-img"
                    src="{{ asset($bannerImage) }}"
                    alt="Foto dekoratif banner"
                    class="w-full h-full object-cover"
                >
                <div class="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1F3112]/90 to-transparent flex items-end justify-between px-3.5 pb-3">
                    <span id="banner-filename" class="font-semibold text-[#F9F5F0] text-xs leading-4 truncate pr-2">
                        {{ basename($bannerImage) }}
                    </span>
                    <label
                        for="banner_image_file"
                        class="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4991A] hover:bg-[#DC840C] font-semibold text-[#1F3112] text-xs leading-4 shrink-0 transition-colors"
                    >
                        <span>Ganti Foto</span>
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

        {{-- Card 2: Pratinjau Halaman Tentang --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Pratinjau Halaman Tentang
                </h2>
                <span class="px-2.5 py-0.5 rounded-full bg-[#F2EAD3] font-semibold text-[#344F1F] text-xs leading-4">
                    Section 01 &amp; 02
                </span>
            </div>

            <div class="rounded-2xl bg-[#F9F5F0] border border-[#F2EAD3] p-4 flex flex-col gap-4">
                {{-- Kotak Gelap Visi --}}
                <div class="rounded-2xl bg-[#1D2E11] p-4 flex flex-col gap-2">
                    <p class="text-[10px] font-bold text-[#F4991A]">
                        <span id="preview-index">{{ $sectionIndex }}</span> &nbsp; <span id="preview-section-title" class="text-[#F2EAD3]/80">{{ $sectionTitle }}</span>
                    </p>
                    <p id="preview-vision" class="font-bold text-[#F9F5F0] text-xs leading-[18px]">
                        {{ $visionText }}
                    </p>
                </div>

                {{-- Misi Header & 4 Mini Cards --}}
                <div class="flex flex-col gap-2.5">
                    <h3 id="preview-mission-heading" class="font-extrabold text-[#344F1F] text-xs">
                        {{ $missionHeading }}
                    </h3>

                    <div id="preview-missions-grid" class="grid grid-cols-2 gap-2">
                        @foreach ($missionList as $idx => $item)
                            <div class="rounded-xl bg-white border border-[#F2EAD3] p-2.5 flex items-start gap-2">
                                <span class="font-extrabold text-[#F4991A] text-[10px] shrink-0">
                                    {{ str_pad((string) ($idx + 1), 2, '0', STR_PAD_LEFT) }}
                                </span>
                                <p class="font-medium text-[#344F1F] text-[10px] leading-tight line-clamp-3">
                                    {{ $item }}
                                </p>
                            </div>
                        @endforeach
                    </div>
                </div>
            </div>
        </section>
    </div>
</form>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', () => {
        const highlightContainer = document.getElementById('highlight-words-container');
        const addHighlightBtn = document.getElementById('add-highlight-btn');

        const renderVisionPreview = () => {
            const visionInput = document.getElementById('vision_text');
            const previewEl = document.getElementById('preview-vision');
            if (!visionInput || !previewEl) return;

            const text = visionInput.value;
            const words = Array.from(highlightContainer?.querySelectorAll('input[name="highlighted_words[]"]') || [])
                .map((el) => el.value.trim())
                .filter(Boolean);

            if (!words.length) {
                previewEl.textContent = text;
                return;
            }

            const escaped = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
            const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
            const parts = text.split(regex);

            previewEl.innerHTML = '';
            parts.forEach((part) => {
                const isMatch = words.some((w) => w.toLowerCase() === part.toLowerCase());
                if (isMatch) {
                    const span = document.createElement('span');
                    span.className = 'text-[#F4991A]';
                    span.textContent = part;
                    previewEl.appendChild(span);
                } else {
                    previewEl.appendChild(document.createTextNode(part));
                }
            });
        };

        renderVisionPreview();

        highlightContainer?.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('.remove-highlight-btn');
            if (removeBtn) {
                removeBtn.closest('.highlight-chip')?.remove();
                renderVisionPreview();
            }
        });

        addHighlightBtn?.addEventListener('click', () => {
            const word = prompt('Masukkan frasa dari kalimat visi yang ingin disorot emas:');
            if (!word || !word.trim()) return;
            const clean = word.trim();
            const chip = document.createElement('div');
            chip.className = 'highlight-chip inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4991A]/15 border border-[#F4991A]/40';
            chip.innerHTML = `
                <input type="hidden" name="highlighted_words[]" value="">
                <span class="font-bold text-[#995A00] text-xs leading-4"></span>
                <button type="button" class="remove-highlight-btn p-0.5 hover:opacity-70" aria-label="Hapus sorotan">
                    <img src="{{ asset('images/admin/hero/close.svg') }}" alt="" width="12" height="12" class="w-3 h-3">
                </button>
            `;
            chip.querySelector('input').value = clean;
            chip.querySelector('span').textContent = clean;
            highlightContainer?.insertBefore(chip, addHighlightBtn);
            renderVisionPreview();
        });

        // Live sync text
        document.getElementById('vision_text')?.addEventListener('input', renderVisionPreview);
        const bindText = (inputId, targetId) => {
            const input = document.getElementById(inputId);
            const target = document.getElementById(targetId);
            input?.addEventListener('input', () => {
                if (target) target.textContent = input.value;
            });
        };
        bindText('section_index', 'preview-index');
        bindText('section_title', 'preview-section-title');
        bindText('mission_heading', 'preview-mission-heading');

        // Missions Add / Remove / Renumber / Live Preview
        const missionsContainer = document.getElementById('missions-container');
        const missionCountEl = document.getElementById('mission-count');
        const previewGrid = document.getElementById('preview-missions-grid');

        const syncMissions = () => {
            if (!missionsContainer) return;
            const rows = Array.from(missionsContainer.querySelectorAll('.mission-row'));
            if (missionCountEl) missionCountEl.textContent = String(rows.length);

            rows.forEach((row, idx) => {
                const num = row.querySelector('.mission-number');
                if (num) num.textContent = String(idx + 1).padStart(2, '0');
            });

            if (previewGrid) {
                previewGrid.innerHTML = '';
                rows.forEach((row, idx) => {
                    const text = row.querySelector('.mission-input')?.value || '';
                    const card = document.createElement('div');
                    card.className = 'rounded-xl bg-white border border-[#F2EAD3] p-2.5 flex items-start gap-2';
                    const numSpan = document.createElement('span');
                    numSpan.className = 'font-extrabold text-[#F4991A] text-[10px] shrink-0';
                    numSpan.textContent = String(idx + 1).padStart(2, '0');
                    const p = document.createElement('p');
                    p.className = 'font-medium text-[#344F1F] text-[10px] leading-tight line-clamp-3';
                    p.textContent = text;
                    card.appendChild(numSpan);
                    card.appendChild(p);
                    previewGrid.appendChild(card);
                });
            }
        };

        missionsContainer?.addEventListener('input', syncMissions);
        missionsContainer?.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('.remove-mission-btn');
            if (removeBtn) {
                if (missionsContainer.querySelectorAll('.mission-row').length <= 1) return;
                removeBtn.closest('.mission-row')?.remove();
                syncMissions();
            }
        });

        document.getElementById('add-mission-btn')?.addEventListener('click', () => {
            const nextNum = String((missionsContainer?.querySelectorAll('.mission-row').length || 0) + 1).padStart(2, '0');
            const row = document.createElement('div');
            row.className = 'mission-row flex items-start gap-3 px-4 py-3 rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3]';
            row.innerHTML = `
                <div class="flex items-center gap-2 pt-1 shrink-0">
                    <img src="{{ asset('images/admin/hero/drag.svg') }}" alt="" width="16" height="16" class="w-4 h-4 opacity-60">
                    <span class="mission-number font-extrabold text-[#F4991A] text-xs w-5">${nextNum}</span>
                </div>
                <textarea name="missions[]" rows="2" required placeholder="Tulis poin misi madrasah..." class="mission-input flex-1 bg-transparent text-[13px] font-medium text-[#344F1F] leading-[19px] focus:outline-none resize-none"></textarea>
                <button type="button" class="remove-mission-btn p-1 rounded-lg hover:bg-red-50 transition-colors shrink-0 mt-0.5" aria-label="Hapus poin misi">
                    <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="16" height="16" class="w-4 h-4">
                </button>
            `;
            missionsContainer?.appendChild(row);
            syncMissions();
            row.querySelector('textarea')?.focus();
        });

        // Banner Photo Upload Preview
        const fileInput = document.getElementById('banner_image_file');
        const previewImg = document.getElementById('banner-preview-img');
        const filenameEl = document.getElementById('banner-filename');
        fileInput?.addEventListener('change', () => {
            const file = fileInput.files?.[0];
            if (!file) return;
            if (previewImg) previewImg.src = URL.createObjectURL(file);
            if (filenameEl) filenameEl.textContent = file.name;
        });
    });
</script>
@endpush
