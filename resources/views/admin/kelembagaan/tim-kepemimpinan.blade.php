{{-- resources/views/admin/kelembagaan/tim-kepemimpinan.blade.php --}}
@extends('layouts.admin')

@section('title', 'Para Guru — MTS Riyadlul Ulum')
@section('breadcrumb', 'Admin Panel / Profil & Kelembagaan / Para Guru')
@section('page-title', 'Para Guru')

@section('topbar-actions')
    <a
        href="{{ route('admin.kelembagaan.kepemimpinan') }}"
        class="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-[#F2EAD3] hover:bg-[#F2EAD3]/50 font-bold text-[#4A6633] text-[13px] tracking-[1.04px] transition-colors"
    >
        Batal / Reset
    </a>
    <button
        type="submit"
        form="para-guru-form"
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
    $memberList = old('members', $members);
@endphp

<form
    id="para-guru-form"
    method="POST"
    action="{{ route('admin.kelembagaan.kepemimpinan.update') }}"
    enctype="multipart/form-data"
    class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
>
    @csrf
    @method('PUT')

    {{-- KOLOM KIRI: Pengantar & Daftar Profil Para Guru (7 kolom) --}}
    <div class="lg:col-span-7 flex flex-col gap-6">
        {{-- Card 1: Judul & Pengantar Bagian Para Guru --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Judul &amp; Pengantar Bagian Para Guru
                </h2>
                <span class="px-3 py-1 rounded-full bg-[#F2EAD3]/70 font-semibold text-[#344F1F] text-xs leading-4 shrink-0">
                    Halaman Tentang &middot; {{ $sectionIndex }}
                </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div class="sm:col-span-3 flex flex-col gap-1.5">
                    <label for="section_index" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Indeks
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

                <div class="sm:col-span-4 flex flex-col gap-1.5">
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

                <div class="sm:col-span-5 flex flex-col gap-1.5">
                    <label for="heading_title" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Judul Utama (H2)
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
            </div>

            <div class="flex flex-col gap-1.5">
                <label for="subtitle" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Sub-judul Kanan
                </label>
                <input
                    id="subtitle"
                    name="subtitle"
                    type="text"
                    value="{{ old('subtitle', $subtitle) }}"
                    class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                >
            </div>
        </section>

        {{-- Card 2: Profil Kepala Sekolah & Para Guru --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                        Profil Kepala Sekolah &amp; Para Guru
                    </h2>
                    <p class="mt-1 font-normal text-[#4A6633] text-xs leading-4">
                        Atur urutan tampil dari kiri ke kanan. Rasio foto potret 3:4.
                    </p>
                </div>
                <button
                    type="button"
                    id="add-member-btn"
                    class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4991A] hover:bg-[#DC840C] font-bold text-[#1F3112] text-xs transition-colors shrink-0"
                >
                    <span>+ Tambah Guru</span>
                </button>
            </div>

            <div id="members-container" class="flex flex-col gap-4">
                @foreach ($memberList as $index => $member)
                    @php
                        $photo = $member['photo_url'] ?? ($member['existing_photo'] ?? 'images/admin/pilar/kepala-default.png');
                    @endphp
                    <div class="member-row rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex flex-col sm:flex-row gap-4 items-start">
                        {{-- Drag Handle & 3:4 Photo --}}
                        <div class="flex items-center gap-3 shrink-0">
                            <img src="{{ asset('images/admin/hero/drag.svg') }}" alt="" width="16" height="16" class="w-4 h-4 opacity-60">
                            <div class="relative w-24 aspect-[3/4] rounded-2xl overflow-hidden border border-[#F2EAD3] bg-[#1F3112]">
                                <img
                                    src="{{ asset($photo) }}"
                                    alt=""
                                    class="member-photo-preview w-full h-full object-cover"
                                >
                                <label
                                    for="member_photo_{{ $index }}"
                                    class="cursor-pointer absolute inset-x-0 bottom-0 py-1.5 bg-[#1F3112]/85 hover:bg-[#344F1F] text-center font-semibold text-[#F4991A] text-[11px] transition-colors"
                                >
                                    Ganti Foto
                                </label>
                                <input
                                    id="member_photo_{{ $index }}"
                                    name="member_photos[{{ $index }}]"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    class="member-photo-input hidden"
                                >
                                <input
                                    type="hidden"
                                    name="members[{{ $index }}][existing_photo]"
                                    value="{{ $photo }}"
                                    class="member-existing-photo"
                                >
                            </div>
                        </div>

                        {{-- Fields --}}
                        <div class="flex-1 w-full flex flex-col gap-3">
                            <div class="flex items-start justify-between gap-3">
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                                    <div class="flex flex-col gap-1">
                                        <label class="font-semibold text-[#4A6633] text-xs">Jabatan</label>
                                        <input
                                            type="text"
                                            required
                                            name="members[{{ $index }}][role_title]"
                                            value="{{ $member['role_title'] ?? '' }}"
                                            class="member-role-input h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-semibold text-xs text-[#995A00] focus:outline-none"
                                        >
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <label class="font-semibold text-[#4A6633] text-xs">Nama Lengkap &amp; Gelar</label>
                                        <input
                                            type="text"
                                            required
                                            name="members[{{ $index }}][full_name]"
                                            value="{{ $member['full_name'] ?? '' }}"
                                            class="member-name-input h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-bold text-xs text-[#344F1F] focus:outline-none"
                                        >
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    class="remove-member-btn p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0 mt-5"
                                    aria-label="Hapus guru"
                                >
                                    <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="16" height="16" class="w-4 h-4">
                                </button>
                            </div>

                            <div class="flex flex-col gap-1">
                                <label class="font-semibold text-[#4A6633] text-xs">Deskripsi Singkat</label>
                                <textarea
                                    name="members[{{ $index }}][bio]"
                                    rows="2"
                                    required
                                    class="member-bio-input px-3.5 py-2 rounded-2xl bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-xs font-normal text-[#4A6633] leading-[18px] focus:outline-none resize-none"
                                >{{ $member['bio'] ?? '' }}</textarea>
                            </div>

                            <div class="flex flex-col gap-1">
                                <label class="font-semibold text-[#4A6633] text-xs">Email Resmi Institusi</label>
                                <div class="flex items-center gap-2 h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus-within:border-[#344F1F]">
                                    <img src="{{ asset('images/auth/icon-mail.svg') }}" alt="" width="14" height="14" class="w-3.5 h-3.5 shrink-0 opacity-75">
                                    <input
                                        type="email"
                                        name="members[{{ $index }}][email]"
                                        value="{{ $member['email'] ?? '' }}"
                                        placeholder="nama@mtsriyadlululum.sch.id"
                                        class="member-email-input w-full bg-transparent text-xs font-normal text-[#4A6633] focus:outline-none"
                                    >
                                </div>
                            </div>
                        </div>
                    </div>
                @endforeach
            </div>
        </section>
    </div>

    {{-- KOLOM KANAN: Pratinjau Section 05 & Opsi Kartu (5 kolom) --}}
    <div class="lg:col-span-5 flex flex-col gap-6">
        {{-- Card 1: Pratinjau Section 05 --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Pratinjau Section {{ $sectionIndex }}
                </h2>
                <span class="px-2.5 py-0.5 rounded-full bg-[#F2EAD3] font-semibold text-[#344F1F] text-xs leading-4">
                    Halaman Tentang
                </span>
            </div>

            <div class="rounded-2xl bg-[#F9F5F0] border border-[#F2EAD3] p-4 flex flex-col gap-3">
                <div>
                    <p class="text-[10px] font-bold text-[#995A00]">
                        <span id="preview-index">{{ $sectionIndex }}</span> &nbsp; <span id="preview-eyebrow" class="text-[#4A6633]">{{ $eyebrow }}</span>
                    </p>
                    <h3 id="preview-heading" class="font-extrabold text-[#344F1F] text-xs leading-snug mt-0.5">
                        {{ $headingTitle }}
                    </h3>
                </div>

                {{-- Grid Kartu Guru yang otomatis turun ke bawah saat bertambah --}}
                <div
                    id="preview-members-grid"
                    class="grid gap-2.5 {{ old('grid_four_cols', $gridFourCols) ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2' }}"
                >
                    @foreach ($memberList as $member)
                        @php
                            $photo = $member['photo_url'] ?? ($member['existing_photo'] ?? 'images/admin/pilar/kepala-default.png');
                        @endphp
                        <div class="flex flex-col gap-1">
                            <div class="aspect-[3/4] rounded-xl overflow-hidden bg-[#1F3112] border border-[#F2EAD3]">
                                <img src="{{ asset($photo) }}" alt="" class="w-full h-full object-cover">
                            </div>
                            <p class="text-[9px] font-bold text-[#995A00] leading-tight truncate">
                                {{ $member['role_title'] ?? '' }}
                            </p>
                            <p class="text-[10px] font-bold text-[#344F1F] leading-tight truncate">
                                {{ $member['full_name'] ?? '' }}
                            </p>
                        </div>
                    @endforeach
                </div>
            </div>
        </section>

        {{-- Card 2: Opsi Kartu & Kontak Pimpinan --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
            <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px] pb-1">
                Opsi Kartu &amp; Kontak Pimpinan
            </h2>

            <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                <div class="flex flex-col gap-0.5">
                    <span class="font-bold text-[#344F1F] text-[13px] leading-[18px]">
                        Tampilkan Alamat Email
                    </span>
                    <span class="font-normal text-[#4A6633] text-xs leading-4">
                        Perlihatkan kontak email resmi di bawah bio guru/pimpinan
                    </span>
                </div>
                <span class="relative inline-flex items-center shrink-0">
                    <input type="checkbox" name="show_email" value="1" {{ old('show_email', $showEmail) ? 'checked' : '' }} class="peer sr-only">
                    <span class="w-10 h-[22px] rounded-full bg-[#F2EAD3] peer-checked:bg-[#344F1F] transition-colors"></span>
                    <span class="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-[#F4991A] peer-checked:translate-x-[18px] transition-all"></span>
                </span>
            </label>

            <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                <div class="flex flex-col gap-0.5">
                    <span class="font-bold text-[#344F1F] text-[13px] leading-[18px]">
                        Sinkronkan Kepala Sekolah ke Beranda
                    </span>
                    <span class="font-normal text-[#4A6633] text-xs leading-4">
                        Otomatis perbarui foto &amp; nama di Section 01 Beranda
                    </span>
                </div>
                <span class="relative inline-flex items-center shrink-0">
                    <input type="checkbox" name="sync_principal" value="1" {{ old('sync_principal', $syncPrincipal) ? 'checked' : '' }} class="peer sr-only">
                    <span class="w-10 h-[22px] rounded-full bg-[#F2EAD3] peer-checked:bg-[#344F1F] transition-colors"></span>
                    <span class="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-[#F4991A] peer-checked:translate-x-[18px] transition-all"></span>
                </span>
            </label>

            <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                <div class="flex flex-col gap-0.5">
                    <span class="font-bold text-[#344F1F] text-[13px] leading-[18px]">
                        Tata Letak Grid 4 Kolom
                    </span>
                    <span class="font-normal text-[#4A6633] text-xs leading-4">
                        Tampilkan sejajar 4 kartu per baris pada layar desktop
                    </span>
                </div>
                <span class="relative inline-flex items-center shrink-0">
                    <input id="toggle-grid-4" type="checkbox" name="grid_four_cols" value="1" {{ old('grid_four_cols', $gridFourCols) ? 'checked' : '' }} class="peer sr-only">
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
        const bindText = (inputId, targetId) => {
            const input = document.getElementById(inputId);
            const target = document.getElementById(targetId);
            input?.addEventListener('input', () => {
                if (target) target.textContent = input.value;
            });
        };

        bindText('section_index', 'preview-index');
        bindText('eyebrow', 'preview-eyebrow');
        bindText('heading_title', 'preview-heading');

        const container = document.getElementById('members-container');
        const previewGrid = document.getElementById('preview-members-grid');
        const toggleGrid4 = document.getElementById('toggle-grid-4');

        toggleGrid4?.addEventListener('change', () => {
            if (!previewGrid) return;
            previewGrid.classList.toggle('sm:grid-cols-4', toggleGrid4.checked);
        });

        const syncMembers = () => {
            if (!container) return;
            const rows = Array.from(container.querySelectorAll('.member-row'));

            rows.forEach((row, idx) => {
                const photoInput = row.querySelector('.member-photo-input');
                const photoLabel = row.querySelector('label[for^="member_photo_"]');
                const existingPhoto = row.querySelector('.member-existing-photo');
                const roleInput = row.querySelector('.member-role-input');
                const nameInput = row.querySelector('.member-name-input');
                const bioInput = row.querySelector('.member-bio-input');
                const emailInput = row.querySelector('.member-email-input');

                if (photoInput) {
                    photoInput.id = `member_photo_${idx}`;
                    photoInput.name = `member_photos[${idx}]`;
                }
                if (photoLabel) photoLabel.setAttribute('for', `member_photo_${idx}`);
                if (existingPhoto) existingPhoto.name = `members[${idx}][existing_photo]`;
                if (roleInput) roleInput.name = `members[${idx}][role_title]`;
                if (nameInput) nameInput.name = `members[${idx}][full_name]`;
                if (bioInput) bioInput.name = `members[${idx}][bio]`;
                if (emailInput) emailInput.name = `members[${idx}][email]`;
            });

            if (previewGrid) {
                previewGrid.innerHTML = '';
                rows.forEach((row) => {
                    const imgSrc = row.querySelector('.member-photo-preview')?.getAttribute('src') || '';
                    const role = row.querySelector('.member-role-input')?.value || '';
                    const name = row.querySelector('.member-name-input')?.value || '';

                    const card = document.createElement('div');
                    card.className = 'flex flex-col gap-1';

                    const photoWrap = document.createElement('div');
                    photoWrap.className = 'aspect-[3/4] rounded-xl overflow-hidden bg-[#1F3112] border border-[#F2EAD3]';
                    const img = document.createElement('img');
                    img.src = imgSrc;
                    img.alt = '';
                    img.className = 'w-full h-full object-cover';
                    photoWrap.appendChild(img);

                    const pRole = document.createElement('p');
                    pRole.className = 'text-[9px] font-bold text-[#995A00] leading-tight truncate';
                    pRole.textContent = role;

                    const pName = document.createElement('p');
                    pName.className = 'text-[10px] font-bold text-[#344F1F] leading-tight truncate';
                    pName.textContent = name;

                    card.appendChild(photoWrap);
                    card.appendChild(pRole);
                    card.appendChild(pName);
                    previewGrid.appendChild(card);
                });
            }
        };

        container?.addEventListener('input', syncMembers);

        container?.addEventListener('change', (e) => {
            const photoInput = e.target.closest('.member-photo-input');
            if (!photoInput) return;
            const file = photoInput.files?.[0];
            if (!file) return;
            const row = photoInput.closest('.member-row');
            const img = row?.querySelector('.member-photo-preview');
            if (img) {
                img.src = URL.createObjectURL(file);
                syncMembers();
            }
        });

        container?.addEventListener('click', (e) => {
            const btn = e.target.closest('.remove-member-btn');
            if (btn) {
                if (container.querySelectorAll('.member-row').length <= 1) return;
                btn.closest('.member-row')?.remove();
                syncMembers();
            }
        });

        document.getElementById('add-member-btn')?.addEventListener('click', () => {
            const idx = container?.querySelectorAll('.member-row').length || 0;
            const defaultPhoto = "{{ asset('images/admin/pilar/kepala-default.png') }}";
            const row = document.createElement('div');
            row.className = 'member-row rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex flex-col sm:flex-row gap-4 items-start';
            row.innerHTML = `
                <div class="flex items-center gap-3 shrink-0">
                    <img src="{{ asset('images/admin/hero/drag.svg') }}" alt="" width="16" height="16" class="w-4 h-4 opacity-60">
                    <div class="relative w-24 aspect-[3/4] rounded-2xl overflow-hidden border border-[#F2EAD3] bg-[#1F3112]">
                        <img src="${defaultPhoto}" alt="" class="member-photo-preview w-full h-full object-cover">
                        <label for="member_photo_${idx}" class="cursor-pointer absolute inset-x-0 bottom-0 py-1.5 bg-[#1F3112]/85 hover:bg-[#344F1F] text-center font-semibold text-[#F4991A] text-[11px] transition-colors">Ganti Foto</label>
                        <input id="member_photo_${idx}" name="member_photos[${idx}]" type="file" accept="image/jpeg,image/png,image/webp" class="member-photo-input hidden">
                        <input type="hidden" name="members[${idx}][existing_photo]" value="images/admin/pilar/kepala-default.png" class="member-existing-photo">
                    </div>
                </div>
                <div class="flex-1 w-full flex flex-col gap-3">
                    <div class="flex items-start justify-between gap-3">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                            <div class="flex flex-col gap-1">
                                <label class="font-semibold text-[#4A6633] text-xs">Jabatan</label>
                                <input type="text" required name="members[${idx}][role_title]" value="" placeholder="Guru Mata Pelajaran" class="member-role-input h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-semibold text-xs text-[#995A00] focus:outline-none">
                            </div>
                            <div class="flex flex-col gap-1">
                                <label class="font-semibold text-[#4A6633] text-xs">Nama Lengkap &amp; Gelar</label>
                                <input type="text" required name="members[${idx}][full_name]" value="" placeholder="Nama Lengkap" class="member-name-input h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus:border-[#344F1F] font-bold text-xs text-[#344F1F] focus:outline-none">
                            </div>
                        </div>
                        <button type="button" class="remove-member-btn p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0 mt-5" aria-label="Hapus guru">
                            <img src="{{ asset('images/admin/hero/trash.svg') }}" alt="" width="16" height="16" class="w-4 h-4">
                        </button>
                    </div>
                    <div class="flex flex-col gap-1">
                        <label class="font-semibold text-[#4A6633] text-xs">Deskripsi Singkat</label>
                        <textarea name="members[${idx}][bio]" rows="2" required placeholder="Deskripsi singkat pengalaman mengajar..." class="member-bio-input px-3.5 py-2 rounded-2xl bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-xs font-normal text-[#4A6633] leading-[18px] focus:outline-none resize-none"></textarea>
                    </div>
                    <div class="flex flex-col gap-1">
                        <label class="font-semibold text-[#4A6633] text-xs">Email Resmi Institusi</label>
                        <div class="flex items-center gap-2 h-10 px-3.5 rounded-[20px] bg-white border border-[#F2EAD3] focus-within:border-[#344F1F]">
                            <img src="{{ asset('images/auth/icon-mail.svg') }}" alt="" width="14" height="14" class="w-3.5 h-3.5 shrink-0 opacity-75">
                            <input type="email" name="members[${idx}][email]" value="" placeholder="nama@mtsriyadlululum.sch.id" class="member-email-input w-full bg-transparent text-xs font-normal text-[#4A6633] focus:outline-none">
                        </div>
                    </div>
                </div>
            `;
            container?.appendChild(row);
            syncMembers();
            row.querySelector('.member-role-input')?.focus();
        });
    });
</script>
@endpush
