{{-- resources/views/admin/beranda/pilar-sambutan.blade.php --}}
@extends('layouts.admin')

@section('title', 'Pilar Keunggulan & Sambutan — MTS Riyadlul Ulum')
@section('breadcrumb', 'Admin Panel / Halaman Beranda / Pilar & Sambutan')
@section('page-title', 'Pilar Keunggulan & Sambutan')

@section('topbar-actions')
    <a
        href="{{ route('admin.beranda.pilar') }}"
        class="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-[#F2EAD3] hover:bg-[#F2EAD3]/50 font-bold text-[#4A6633] text-[13px] tracking-[1.04px] transition-colors"
    >
        Batal / Reset
    </a>
    <button
        type="submit"
        form="pilar-sambutan-form"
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
    id="pilar-sambutan-form"
    method="POST"
    action="{{ route('admin.beranda.pilar.update') }}"
    enctype="multipart/form-data"
    class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
>
    @csrf
    @method('PUT')

    {{-- KOLOM KIRI: Form Pengaturan (7 kolom) --}}
    <div class="lg:col-span-7 flex flex-col gap-6">
        {{-- Card 1: Teks Visi & Sorotan Kata Kunci --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Teks Visi &amp; Sorotan Kata Kunci
                </h2>
                <span class="px-3 py-1 rounded-full bg-[#F2EAD3]/70 font-semibold text-[#344F1F] text-xs leading-4 shrink-0">
                    Section {{ $sectionIndex }} &middot; Beranda
                </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div class="sm:col-span-4 flex flex-col gap-1.5">
                    <label for="section_index" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Indeks Bagian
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

            {{-- Pernyataan Visi Utama (H2) --}}
            <div class="flex flex-col gap-1.5">
                <label for="vision_statement" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Pernyataan Visi Utama (H2)
                </label>
                <textarea
                    id="vision_statement"
                    name="vision_statement"
                    rows="2"
                    required
                    class="px-[17px] py-3 rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] leading-[22px] focus:outline-none transition-colors resize-y"
                >{{ old('vision_statement', $visionStatement) }}</textarea>
            </div>

            {{-- Kata yang Disorot Warna Emas (#F4991A) --}}
            <div class="flex flex-col gap-2">
                <label class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Kata yang Disorot Warna Emas (#F4991A)
                </label>
                <div id="highlight-words-container" class="flex flex-wrap items-center gap-2">
                    @foreach (old('highlighted_words', $highlightedWords) as $word)
                        <div class="highlight-chip inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4991A]/15 border border-[#F4991A]/40">
                            <input type="hidden" name="highlighted_words[]" value="{{ $word }}">
                            <span class="font-bold text-[#995A00] text-xs leading-4">{{ $word }}</span>
                            <button type="button" class="remove-highlight-btn p-0.5 hover:opacity-70" aria-label="Hapus kata sorotan">
                                <img src="{{ asset('images/admin/hero/close.svg') }}" alt="" width="12" height="12" class="w-3 h-3">
                            </button>
                        </div>
                    @endforeach

                    <button
                        type="button"
                        id="add-highlight-btn"
                        class="px-3 py-1.5 rounded-full bg-[#F2EAD3] hover:bg-[#F4991A]/30 font-semibold text-[#344F1F] text-xs leading-4 transition-colors"
                    >
                        + Pilih Kata
                    </button>
                </div>
            </div>

            {{-- Sub-judul Pendukung --}}
            <div class="flex flex-col gap-1.5">
                <label for="subtitle" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Sub-judul Pendukung
                </label>
                <input
                    id="subtitle"
                    name="subtitle"
                    type="text"
                    value="{{ old('subtitle', $subtitle) }}"
                    class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                >
            </div>

            {{-- Label Tombol Aksi & Tautan Tujuan --}}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex flex-col gap-1.5">
                    <label for="cta_label" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Label Tombol Aksi
                    </label>
                    <input
                        id="cta_label"
                        name="cta_label"
                        type="text"
                        value="{{ old('cta_label', $ctaLabel) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="cta_url" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Tautan Tujuan
                    </label>
                    <input
                        id="cta_url"
                        name="cta_url"
                        type="text"
                        value="{{ old('cta_url', $ctaUrl) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>
            </div>
        </section>

        {{-- Card 2: Pilar Pendidikan & Karakter --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Pilar Pendidikan &amp; Karakter
                </h2>
                <span class="font-semibold text-[#4A6633] text-xs leading-4">
                    4 kartu tampil di sisi kanan foto Kepala Sekolah
                </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                @foreach ($pillars as $index => $pillar)
                    @php
                        $pTitle = old("pillars.{$index}.title", $pillar->title);
                        $pDesc = old("pillars.{$index}.description", $pillar->description);
                        $pIcon = $pillar->icon_name ?: ('pilar-' . ($index + 1) . '.svg');
                    @endphp
                    <div class="rounded-2xl bg-[#F9F5F0]/60 border border-[#F2EAD3] p-4 flex flex-col gap-3">
                        <div class="flex items-center gap-2.5">
                            <div class="w-8 h-8 rounded-xl bg-[#344F1F] flex items-center justify-center shrink-0">
                                <img
                                    src="{{ asset('images/admin/pilar/' . $pIcon) }}"
                                    alt=""
                                    width="16"
                                    height="16"
                                    class="w-4 h-4"
                                >
                            </div>
                            <span class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                                Pilar 0{{ $index + 1 }}
                            </span>
                        </div>

                        <input
                            type="text"
                            required
                            name="pillars[{{ $index }}][title]"
                            value="{{ $pTitle }}"
                            data-pillar-title="{{ $index }}"
                            class="h-[42px] px-3.5 rounded-[24px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-[13px] font-bold text-[#344F1F] focus:outline-none"
                        >

                        <textarea
                            rows="2"
                            required
                            name="pillars[{{ $index }}][description]"
                            data-pillar-desc="{{ $index }}"
                            class="px-3.5 py-2.5 rounded-2xl bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-xs font-normal text-[#4A6633] leading-[18px] focus:outline-none resize-none"
                        >{{ $pDesc }}</textarea>
                    </div>
                @endforeach
            </div>
        </section>
    </div>

    {{-- KOLOM KANAN: Foto Kepala Sekolah & Pratinjau Section 01 (5 kolom) --}}
    <div class="lg:col-span-5 flex flex-col gap-6">
        {{-- Card 1: Kartu Foto Kepala Sekolah --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div>
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Kartu Foto Kepala Sekolah
                </h2>
                <p class="mt-1 font-semibold text-[#4A6633] text-xs leading-4">
                    Rasio potret vertikal 3:4 (JPG/WebP, maks. 3MB).
                </p>
            </div>

            <div class="flex flex-col sm:flex-row gap-4 items-start">
                <div class="w-28 aspect-[3/4] rounded-2xl overflow-hidden border border-[#F2EAD3] bg-[#F2EAD3]/40 shrink-0">
                    <img
                        id="kepala-preview-img"
                        src="{{ asset($kepalaPhoto) }}"
                        alt="Foto Kepala Sekolah"
                        class="w-full h-full object-cover"
                    >
                </div>

                <div class="flex-1 w-full flex flex-col gap-3">
                    <div class="flex flex-col gap-1">
                        <label for="kepala_jabatan" class="font-semibold text-[#4A6633] text-xs leading-4">
                            Keterangan Jabatan
                        </label>
                        <input
                            id="kepala_jabatan"
                            name="kepala_jabatan"
                            type="text"
                            required
                            value="{{ old('kepala_jabatan', $kepalaJabatan) }}"
                            class="h-10 px-3.5 rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-xs font-semibold text-[#344F1F] focus:outline-none"
                        >
                    </div>

                    <div class="flex flex-col gap-1">
                        <label for="kepala_nama" class="font-semibold text-[#4A6633] text-xs leading-4">
                            Nama Lengkap &amp; Gelar
                        </label>
                        <input
                            id="kepala_nama"
                            name="kepala_nama"
                            type="text"
                            required
                            value="{{ old('kepala_nama', $kepalaNama) }}"
                            class="h-10 px-3.5 rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-[13px] font-bold text-[#344F1F] focus:outline-none"
                        >
                    </div>

                    <div class="pt-1">
                        <label
                            for="kepala_photo_file"
                            class="inline-flex items-center justify-center cursor-pointer h-9 px-4 rounded-full bg-white border border-[#344F1F]/30 hover:bg-[#F2EAD3]/60 font-bold text-[#344F1F] text-xs transition-colors"
                        >
                            Ganti Foto Potret
                        </label>
                        <input
                            id="kepala_photo_file"
                            name="kepala_photo_file"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            class="hidden"
                        >
                    </div>
                </div>
            </div>
        </section>

        {{-- Card 2: Pratinjau Section 01 --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3.5">
            <div class="flex items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Pratinjau Section {{ $sectionIndex }}
                </h2>
                <span class="px-2.5 py-0.5 rounded-full bg-[#F2EAD3] font-semibold text-[#344F1F] text-xs leading-4">
                    Beranda
                </span>
            </div>

            <div class="rounded-2xl bg-[#F9F5F0] border border-[#F2EAD3] p-4 grid grid-cols-12 gap-3.5 items-stretch">
                {{-- Foto Potret Kiri --}}
                <div class="col-span-5 relative rounded-2xl overflow-hidden bg-[#1F3112] min-h-[210px]">
                    <img
                        id="live-kepala-img"
                        src="{{ asset($kepalaPhoto) }}"
                        alt=""
                        class="w-full h-full object-cover"
                    >
                    <div class="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#1F3112]/90 via-[#1F3112]/50 to-transparent">
                        <p id="preview-kepala-nama" class="font-bold text-[#F9F5F0] text-[11px] leading-tight">
                            {{ $kepalaNama }}
                        </p>
                    </div>
                </div>

                {{-- Visi, Sub-judul & 4 Pilar Kanan --}}
                <div class="col-span-7 flex flex-col justify-between gap-3 py-0.5">
                    <div class="flex flex-col gap-1">
                        <p class="text-[10px] font-bold text-[#995A00]">
                            <span id="preview-index">{{ $sectionIndex }}</span> &mdash; <span id="preview-section-title">{{ $sectionTitle }}</span>
                        </p>
                        <h3 id="preview-vision" class="font-extrabold text-[#344F1F] text-[13px] leading-snug">
                            {{ $visionStatement }}
                        </h3>
                        <p id="preview-subtitle" class="mt-0.5 text-[11px] font-medium text-[#4A6633] leading-[16px]">
                            {{ $subtitle }}
                        </p>
                    </div>

                    <div class="grid grid-cols-2 gap-1.5">
                        @foreach ($pillars as $index => $pillar)
                            @php
                                $pIcon = $pillar->icon_name ?: ('pilar-' . ($index + 1) . '.svg');
                            @endphp
                            <div class="rounded-xl bg-[#F2EAD3]/70 border border-[#344F1F]/10 p-2 flex flex-col gap-1">
                                <div class="w-5 h-5 rounded-md bg-[#344F1F] flex items-center justify-center">
                                    <img src="{{ asset('images/admin/pilar/' . $pIcon) }}" alt="" width="11" height="11" class="w-2.5 h-2.5">
                                </div>
                                <span data-preview-pillar-title="{{ $index }}" class="font-bold text-[#344F1F] text-[10px] leading-tight line-clamp-1">
                                    {{ $pillar->title }}
                                </span>
                                <p data-preview-pillar-desc="{{ $index }}" class="text-[9px] font-normal text-[#4A6633] leading-[13px] line-clamp-2">
                                    {{ $pillar->description }}
                                </p>
                            </div>
                        @endforeach
                    </div>

                    <div>
                        <span id="preview-cta-label" class="inline-flex items-center px-3 py-1 rounded-full bg-[#344F1F] font-bold text-[#F9F5F0] text-[10px]">
                            {{ $ctaLabel }}
                        </span>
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
        // Highlighted Words Chips
        const highlightContainer = document.getElementById('highlight-words-container');
        const addHighlightBtn = document.getElementById('add-highlight-btn');

        const renderVisionPreview = () => {
            const visionInput = document.getElementById('vision_statement');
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
            const word = prompt('Masukkan kata dari pernyataan visi yang ingin disorot emas:');
            if (!word || !word.trim()) return;
            const clean = word.trim();
            const chip = document.createElement('div');
            chip.className = 'highlight-chip inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4991A]/15 border border-[#F4991A]/40';
            chip.innerHTML = `
                <input type="hidden" name="highlighted_words[]" value="">
                <span class="font-bold text-[#995A00] text-xs leading-4"></span>
                <button type="button" class="remove-highlight-btn p-0.5 hover:opacity-70" aria-label="Hapus kata sorotan">
                    <img src="{{ asset('images/admin/hero/close.svg') }}" alt="" width="12" height="12" class="w-3 h-3">
                </button>
            `;
            chip.querySelector('input').value = clean;
            chip.querySelector('span').textContent = clean;
            highlightContainer?.insertBefore(chip, addHighlightBtn);
            renderVisionPreview();
        });

        // Live Preview Text Sync
        document.getElementById('vision_statement')?.addEventListener('input', renderVisionPreview);

        const bindLiveText = (inputId, targetId) => {
            const input = document.getElementById(inputId);
            const target = document.getElementById(targetId);
            input?.addEventListener('input', () => {
                if (target) target.textContent = input.value;
            });
        };

        bindLiveText('section_index', 'preview-index');
        bindLiveText('section_title', 'preview-section-title');
        bindLiveText('subtitle', 'preview-subtitle');
        bindLiveText('cta_label', 'preview-cta-label');
        bindLiveText('kepala_nama', 'preview-kepala-nama');

        document.querySelectorAll('[data-pillar-title]').forEach((el) => {
            const idx = el.dataset.pillarTitle;
            const target = document.querySelector(`[data-preview-pillar-title="${idx}"]`);
            el.addEventListener('input', () => {
                if (target) target.textContent = el.value;
            });
        });

        document.querySelectorAll('[data-pillar-desc]').forEach((el) => {
            const idx = el.dataset.pillarDesc;
            const target = document.querySelector(`[data-preview-pillar-desc="${idx}"]`);
            el.addEventListener('input', () => {
                if (target) target.textContent = el.value;
            });
        });

        // Portrait Photo Upload Preview
        const photoInput = document.getElementById('kepala_photo_file');
        const previewImg = document.getElementById('kepala-preview-img');
        const liveImg = document.getElementById('live-kepala-img');

        photoInput?.addEventListener('change', () => {
            const file = photoInput.files?.[0];
            if (!file) return;
            const url = URL.createObjectURL(file);
            if (previewImg) previewImg.src = url;
            if (liveImg) liveImg.src = url;
        });
    });
</script>
@endpush
