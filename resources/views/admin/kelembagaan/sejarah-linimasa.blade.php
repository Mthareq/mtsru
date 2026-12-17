{{-- resources/views/admin/kelembagaan/sejarah-linimasa.blade.php --}}
@extends('layouts.admin')

@section('title', 'Sejarah & Linimasa Sekolah — MTS Riyadlul Ulum')
@section('breadcrumb', 'Admin Panel / Profil & Kelembagaan / Sejarah & Linimasa')
@section('page-title', 'Sejarah & Linimasa Sekolah')

@section('topbar-actions')
    <a
        href="{{ route('admin.kelembagaan.sejarah') }}"
        class="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-[#F2EAD3] hover:bg-[#F2EAD3]/50 font-bold text-[#4A6633] text-[13px] tracking-[1.04px] transition-colors"
    >
        Batal / Reset
    </a>
    <button
        type="submit"
        form="sejarah-linimasa-form"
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
    $milestoneList = old('milestones', $milestones);
@endphp

<form
    id="sejarah-linimasa-form"
    method="POST"
    action="{{ route('admin.kelembagaan.sejarah.update') }}"
    enctype="multipart/form-data"
    class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
>
    @csrf
    @method('PUT')

    {{-- KOLOM KIRI: Pengantar & Titik Tahun (7 kolom) --}}
    <div class="lg:col-span-7 flex flex-col gap-6">
        {{-- Card 1: Judul Utama & Pengantar Sejarah --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Judul Utama &amp; Pengantar Sejarah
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
                        Label Bagian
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
                <label for="heading_title" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Judul Utama Bagian (H2)
                </label>
                <input
                    id="heading_title"
                    name="heading_title"
                    type="text"
                    required
                    value="{{ old('heading_title', $headingTitle) }}"
                    class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-bold text-[#344F1F] focus:outline-none transition-colors"
                >
            </div>

            <div class="flex flex-col gap-1.5">
                <label for="subtitle" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Sub-judul Pengantar
                </label>
                <textarea
                    id="subtitle"
                    name="subtitle"
                    rows="2"
                    class="px-[17px] py-3 rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] leading-[22px] focus:outline-none transition-colors resize-y"
                >{{ old('subtitle', $subtitle) }}</textarea>
            </div>
        </section>

        {{-- Card 2: Titik Tahun & Fase Perkembangan --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Titik Tahun &amp; Fase Perkembangan
                </h2>
                <p class="font-normal text-[#4A6633] text-xs leading-4">
                    Urutkan tonggak sejarah secara kronologis dari tahun paling awal.
                </p>
            </div>

            <div>
                <button
                    type="button"
                    id="add-milestone-btn"
                    class="inline-flex items-center px-4 py-2 rounded-full bg-[#F4991A] hover:bg-[#DC840C] font-bold text-[#1F3112] text-xs transition-colors"
                >
                    + Tambah Tahun Sejarah
                </button>
            </div>

            <div id="milestones-container" class="flex flex-col gap-4 pt-1">
                @foreach ($milestoneList as $index => $item)
                    <div class="milestone-row rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex flex-col gap-3">
                        <div class="flex items-center justify-between gap-3">
                            <div class="flex items-center gap-2.5 flex-1 min-w-0">
                                <img src="{{ asset('images/admin/hero/drag.svg') }}" alt="" width="16" height="16" class="w-4 h-4 shrink-0 opacity-60">
                                <span class="w-2 h-2 rounded-full bg-[#344F1F] shrink-0"></span>
                                <input
                                    type="text"
                                    required
                                    name="milestones[{{ $index }}][year]"
                                    value="{{ $item['year'] ?? '' }}"
                                    placeholder="Tahun"
                                    class="milestone-year-input w-20 h-9 px-3 rounded-full bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-[13px] text-[#344F1F] text-center focus:outline-none shrink-0"
                                >
                                <input
                                    type="text"
                                    required
                                    name="milestones[{{ $index }}][phase_title]"
                                    value="{{ $item['phase_title'] ?? '' }}"
                                    placeholder="Judul fase perkembangan"
                                    class="milestone-title-input flex-1 min-w-0 h-9 px-3.5 rounded-full bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-bold text-[13px] text-[#995A00] focus:outline-none"
                                >
                            </div>

                            <button
                                type="button"
                                class="remove-milestone-btn p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0"
                                aria-label="Hapus tahun sejarah"
                            >
                                <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="16" height="16" class="w-4 h-4">
                            </button>
                        </div>

                        <textarea
                            name="milestones[{{ $index }}][description]"
                            rows="2"
                            required
                            placeholder="Ceritakan tonggak sejarah pada tahun ini..."
                            class="milestone-desc-input w-full px-3.5 py-2.5 rounded-2xl bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-xs font-normal text-[#4A6633] leading-[18px] focus:outline-none resize-y"
                        >{{ $item['description'] ?? '' }}</textarea>
                    </div>
                @endforeach
            </div>
        </section>
    </div>

    {{-- KOLOM KANAN: Foto Utama & Pratinjau Section 03 (5 kolom) --}}
    <div class="lg:col-span-5 flex flex-col gap-6">
        {{-- Card 1: Foto Utama Kolom Kiri Sejarah --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
            <div>
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Foto Utama Kolom Kiri Sejarah
                </h2>
                <p class="mt-1 font-semibold text-[#4A6633] text-xs leading-4">
                    Rasio lanskap 16:11 (JPG/WebP, maks. 3MB).
                </p>
            </div>

            <div class="relative aspect-[16/11] rounded-2xl overflow-hidden border border-[#F2EAD3] bg-[#1F3112]">
                <img
                    id="banner-preview-img"
                    src="{{ asset($bannerImage) }}"
                    alt="Foto utama sejarah"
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

        {{-- Card 2: Pratinjau Section 03 --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Pratinjau Section {{ $sectionIndex }}
                </h2>
                <span class="px-2.5 py-0.5 rounded-full bg-[#F2EAD3] font-semibold text-[#344F1F] text-xs leading-4">
                    Halaman Tentang
                </span>
            </div>

            <div class="rounded-2xl bg-[#F9F5F0] border border-[#F2EAD3] p-4 grid grid-cols-12 gap-4 items-start">
                {{-- Kolom Kiri Preview --}}
                <div class="col-span-5 flex flex-col gap-2">
                    <p class="text-[10px] font-bold text-[#995A00]">
                        <span id="preview-index">{{ $sectionIndex }}</span> &mdash; <span id="preview-section-title">{{ $sectionTitle }}</span>
                    </p>
                    <h3 id="preview-heading" class="font-extrabold text-[#344F1F] text-xs leading-snug">
                        {{ $headingTitle }}
                    </h3>
                    <p id="preview-subtitle" class="text-[10px] font-normal text-[#4A6633] leading-[15px]">
                        {{ $subtitle }}
                    </p>
                    <div class="mt-1 aspect-[16/11] rounded-xl overflow-hidden border border-[#F2EAD3] bg-[#1F3112]">
                        <img id="live-banner-img" src="{{ asset($bannerImage) }}" alt="" class="w-full h-full object-cover">
                    </div>
                </div>

                {{-- Kolom Kanan Preview: Timeline --}}
                <div id="preview-timeline-list" class="col-span-7 flex flex-col gap-2.5 border-l border-[#344F1F]/15 pl-3">
                    @foreach ($milestoneList as $item)
                        <div class="relative flex flex-col gap-0.5">
                            <span class="absolute -left-[16px] top-1 w-2 h-2 rounded-full bg-[#344F1F]"></span>
                            <p class="text-[10px] leading-tight">
                                <strong class="font-extrabold text-[#344F1F]">{{ $item['year'] ?? '' }}</strong>
                                <span class="font-bold text-[#995A00] ml-1">{{ $item['phase_title'] ?? '' }}</span>
                            </p>
                            <p class="text-[9px] font-normal text-[#4A6633] leading-[13px] line-clamp-2">
                                {{ $item['description'] ?? '' }}
                            </p>
                        </div>
                    @endforeach
                </div>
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
        bindText('section_title', 'preview-section-title');
        bindText('heading_title', 'preview-heading');
        bindText('subtitle', 'preview-subtitle');

        // Image Upload Preview
        const fileInput = document.getElementById('banner_image_file');
        const previewImg = document.getElementById('banner-preview-img');
        const liveImg = document.getElementById('live-banner-img');
        const filenameEl = document.getElementById('banner-filename');

        fileInput?.addEventListener('change', () => {
            const file = fileInput.files?.[0];
            if (!file) return;
            const url = URL.createObjectURL(file);
            if (previewImg) previewImg.src = url;
            if (liveImg) liveImg.src = url;
            if (filenameEl) filenameEl.textContent = file.name;
        });

        // Milestones Add / Remove / Reindex / Live Preview
        const container = document.getElementById('milestones-container');
        const previewList = document.getElementById('preview-timeline-list');

        const syncMilestones = () => {
            if (!container) return;
            const rows = Array.from(container.querySelectorAll('.milestone-row'));

            rows.forEach((row, idx) => {
                const yearInput = row.querySelector('.milestone-year-input');
                const titleInput = row.querySelector('.milestone-title-input');
                const descInput = row.querySelector('.milestone-desc-input');
                if (yearInput) yearInput.name = `milestones[${idx}][year]`;
                if (titleInput) titleInput.name = `milestones[${idx}][phase_title]`;
                if (descInput) descInput.name = `milestones[${idx}][description]`;
            });

            if (previewList) {
                previewList.innerHTML = '';
                rows.forEach((row) => {
                    const year = row.querySelector('.milestone-year-input')?.value || '';
                    const title = row.querySelector('.milestone-title-input')?.value || '';
                    const desc = row.querySelector('.milestone-desc-input')?.value || '';

                    const wrap = document.createElement('div');
                    wrap.className = 'relative flex flex-col gap-0.5';

                    const dot = document.createElement('span');
                    dot.className = 'absolute -left-[16px] top-1 w-2 h-2 rounded-full bg-[#344F1F]';

                    const header = document.createElement('p');
                    header.className = 'text-[10px] leading-tight';

                    const strong = document.createElement('strong');
                    strong.className = 'font-extrabold text-[#344F1F]';
                    strong.textContent = year;

                    const spanTitle = document.createElement('span');
                    spanTitle.className = 'font-bold text-[#995A00] ml-1';
                    spanTitle.textContent = title;

                    header.appendChild(strong);
                    header.appendChild(spanTitle);

                    const pDesc = document.createElement('p');
                    pDesc.className = 'text-[9px] font-normal text-[#4A6633] leading-[13px] line-clamp-2';
                    pDesc.textContent = desc;

                    wrap.appendChild(dot);
                    wrap.appendChild(header);
                    wrap.appendChild(pDesc);
                    previewList.appendChild(wrap);
                });
            }
        };

        container?.addEventListener('input', syncMilestones);
        container?.addEventListener('click', (e) => {
            const removeBtn = e.target.closest('.remove-milestone-btn');
            if (removeBtn) {
                if (container.querySelectorAll('.milestone-row').length <= 1) return;
                removeBtn.closest('.milestone-row')?.remove();
                syncMilestones();
            }
        });

        document.getElementById('add-milestone-btn')?.addEventListener('click', () => {
            const idx = container?.querySelectorAll('.milestone-row').length || 0;
            const row = document.createElement('div');
            row.className = 'milestone-row rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex flex-col gap-3';
            row.innerHTML = `
                <div class="flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5 flex-1 min-w-0">
                        <img src="{{ asset('images/admin/hero/drag.svg') }}" alt="" width="16" height="16" class="w-4 h-4 shrink-0 opacity-60">
                        <span class="w-2 h-2 rounded-full bg-[#344F1F] shrink-0"></span>
                        <input type="text" required name="milestones[${idx}][year]" value="" placeholder="Tahun" class="milestone-year-input w-20 h-9 px-3 rounded-full bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-extrabold text-[13px] text-[#344F1F] text-center focus:outline-none shrink-0">
                        <input type="text" required name="milestones[${idx}][phase_title]" value="" placeholder="Judul fase perkembangan" class="milestone-title-input flex-1 min-w-0 h-9 px-3.5 rounded-full bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-bold text-[13px] text-[#995A00] focus:outline-none">
                    </div>
                    <button type="button" class="remove-milestone-btn p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0" aria-label="Hapus tahun sejarah">
                        <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="16" height="16" class="w-4 h-4">
                    </button>
                </div>
                <textarea name="milestones[${idx}][description]" rows="2" required placeholder="Ceritakan tonggak sejarah pada tahun ini..." class="milestone-desc-input w-full px-3.5 py-2.5 rounded-2xl bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-xs font-normal text-[#4A6633] leading-[18px] focus:outline-none resize-y"></textarea>
            `;
            container?.appendChild(row);
            syncMilestones();
            row.querySelector('.milestone-year-input')?.focus();
        });
    });
</script>
@endpush
