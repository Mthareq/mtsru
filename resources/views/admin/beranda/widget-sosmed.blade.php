{{-- resources/views/admin/beranda/widget-sosmed.blade.php --}}
@extends('layouts.admin')

@section('title', 'Pengaturan Widget Media Sosial — MTS Riyadlul Ulum')
@section('breadcrumb', 'Admin Panel / Halaman Beranda / Widget Media Sosial')
@section('page-title', 'Pengaturan Widget Media Sosial')

@section('topbar-actions')
    <a
        href="{{ route('admin.beranda.sosmed') }}"
        class="inline-flex items-center justify-center h-10 px-[17px] rounded-full bg-white border border-[#F2EAD3] hover:bg-[#F2EAD3]/50 font-bold text-[#4A6633] text-[13px] tracking-[1.04px] transition-colors"
    >
        Batal / Reset
    </a>
    <button
        type="submit"
        form="widget-sosmed-form"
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
    id="widget-sosmed-form"
    method="POST"
    action="{{ route('admin.beranda.sosmed.update') }}"
    enctype="multipart/form-data"
    class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
>
    @csrf
    @method('PUT')

    {{-- KOLOM KIRI: Informasi Akun & 6 Poster (7 kolom) --}}
    <div class="lg:col-span-7 flex flex-col gap-6">
        {{-- Card 1: Informasi Akun Resmi Sekolah --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-5">
            <div class="flex items-center justify-between gap-4">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Informasi Akun Resmi Sekolah
                </h2>
                <span class="px-3 py-1 rounded-full bg-[#F2EAD3]/70 font-semibold text-[#344F1F] text-xs leading-4 shrink-0">
                    Instagram Feed
                </span>
            </div>

            {{-- Logo Profil Instagram --}}
            <div class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                    <div class="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-[#F4991A] to-[#344F1F] shrink-0">
                        <div class="w-full h-full rounded-full bg-[#1F3112] p-1 overflow-hidden flex items-center justify-center">
                            <img
                                id="ig-logo-preview"
                                src="{{ asset($igLogo) }}"
                                alt="Logo Profil Instagram"
                                class="w-full h-full object-contain rounded-full"
                            >
                        </div>
                    </div>
                    <div class="flex flex-col gap-0.5">
                        <span class="font-bold text-[#344F1F] text-[13px] leading-[18px]">
                            Logo Profil Instagram
                        </span>
                        <span class="font-normal text-[#4A6633] text-xs leading-4 max-w-[260px]">
                            Rasio 1:1 (min. 320&times;320 px). Dibingkai cincin aksen emas pada widget beranda.
                        </span>
                    </div>
                </div>

                <label
                    for="ig_logo_file"
                    class="inline-flex items-center gap-2 cursor-pointer h-9 px-4 rounded-full bg-white border border-[#F2EAD3] hover:bg-[#F2EAD3]/60 font-bold text-[#344F1F] text-xs transition-colors"
                >
                    <img src="{{ asset('images/admin/sosmed/camera.svg') }}" alt="" width="15" height="15" class="w-[15px] h-[15px]">
                    <span>Ganti Logo Profil</span>
                </label>
                <input id="ig_logo_file" name="ig_logo_file" type="file" accept="image/jpeg,image/png,image/webp" class="hidden">
            </div>

            {{-- Username & Nama Tampilan --}}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex flex-col gap-1.5">
                    <label for="ig_username" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Username / Handle Instagram
                    </label>
                    <div class="flex items-center h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus-within:border-[#344F1F] focus-within:bg-white transition-colors">
                        <span class="text-sm font-bold text-[#4A6633] mr-1">@</span>
                        <input
                            id="ig_username"
                            name="ig_username"
                            type="text"
                            required
                            value="{{ old('ig_username', $igUsername) }}"
                            class="w-full bg-transparent text-sm font-normal text-[#344F1F] focus:outline-none"
                        >
                    </div>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="ig_display_name" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Nama Tampilan Profil
                    </label>
                    <input
                        id="ig_display_name"
                        name="ig_display_name"
                        type="text"
                        required
                        value="{{ old('ig_display_name', $igDisplayName) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>
            </div>

            {{-- Jumlah Posts, Followers, Following --}}
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div class="flex flex-col gap-1.5">
                    <label for="ig_posts_count" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Jumlah Posts
                    </label>
                    <input
                        id="ig_posts_count"
                        name="ig_posts_count"
                        type="text"
                        value="{{ old('ig_posts_count', $igPostsCount) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="ig_followers_count" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Jumlah Followers
                    </label>
                    <input
                        id="ig_followers_count"
                        name="ig_followers_count"
                        type="text"
                        value="{{ old('ig_followers_count', $igFollowersCount) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="ig_following_count" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Jumlah Following
                    </label>
                    <input
                        id="ig_following_count"
                        name="ig_following_count"
                        type="text"
                        value="{{ old('ig_following_count', $igFollowingCount) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>
            </div>

            {{-- Bio Baris 1 & 2 --}}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex flex-col gap-1.5">
                    <label for="ig_bio_1" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Bio Baris 1
                    </label>
                    <input
                        id="ig_bio_1"
                        name="ig_bio_1"
                        type="text"
                        value="{{ old('ig_bio_1', $igBio1) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="ig_bio_2" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Bio Baris 2
                    </label>
                    <input
                        id="ig_bio_2"
                        name="ig_bio_2"
                        type="text"
                        value="{{ old('ig_bio_2', $igBio2) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>
            </div>

            {{-- Teks Tautan Bio & Tombol CTA --}}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex flex-col gap-1.5">
                    <label for="ig_bio_link" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Teks Tautan Bio
                    </label>
                    <input
                        id="ig_bio_link"
                        name="ig_bio_link"
                        type="text"
                        value="{{ old('ig_bio_link', $igBioLink) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-semibold text-[#995A00] focus:outline-none transition-colors"
                    >
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="ig_cta_label" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                        Tombol CTA Bawah Kartu
                    </label>
                    <input
                        id="ig_cta_label"
                        name="ig_cta_label"
                        type="text"
                        value="{{ old('ig_cta_label', $igCtaLabel) }}"
                        class="h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus:border-[#344F1F] focus:bg-white text-sm font-normal text-[#344F1F] focus:outline-none transition-colors"
                    >
                </div>
            </div>

            {{-- Tautan Tombol CTA (Link Instagram) --}}
            <div class="flex flex-col gap-1.5">
                <label for="ig_cta_url" class="font-bold text-[#344F1F] text-[13px] tracking-[1.04px] leading-[18px]">
                    Tautan Tombol CTA (Link Instagram)
                </label>
                <div class="flex items-center gap-2.5 h-[46px] px-[17px] rounded-[24px] bg-[#F9F5F0]/60 border border-[#F2EAD3] focus-within:border-[#344F1F] focus-within:bg-white transition-colors">
                    <img src="{{ asset('images/admin/sosmed/link.svg') }}" alt="" width="15" height="15" class="w-[15px] h-[15px] shrink-0 opacity-75">
                    <input
                        id="ig_cta_url"
                        name="ig_cta_url"
                        type="url"
                        value="{{ old('ig_cta_url', $igCtaUrl) }}"
                        placeholder="https://instagram.com/mtsriyadlululum"
                        class="w-full bg-transparent text-sm font-normal text-[#344F1F] focus:outline-none"
                    >
                </div>
            </div>
        </section>

        {{-- Card 2: Daftar 6 Poster / Postingan Pilihan --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl px-6 sm:px-[29px] py-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Daftar 6 Poster / Postingan Pilihan
                </h2>
                <p class="font-normal text-[#4A6633] text-xs leading-4">
                    Urutan #1&ndash;#6 tampil berjajar pada galeri Instagram di beranda sekolah.
                </p>
            </div>

            <div>
                <button
                    type="button"
                    id="upload-next-poster-btn"
                    class="inline-flex items-center gap-2 h-9 px-4 rounded-full bg-[#F4991A] hover:bg-[#DC840C] font-bold text-[#1F3112] text-xs transition-colors"
                >
                    <img src="{{ asset('images/admin/sosmed/upload.svg') }}" alt="" width="15" height="15" class="w-[15px] h-[15px]">
                    <span>Unggah Poster Baru</span>
                </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                @foreach ($posts as $index => $post)
                    @php
                        $thumb = $post->thumbnail_url ?? '';
                        $caption = old("posts.{$index}.caption", $post->caption ?? '');
                        $postUrl = old("posts.{$index}.post_url", $post->post_url ?? '');
                    @endphp
                    <div class="rounded-2xl bg-[#F9F5F0]/70 border border-[#F2EAD3] p-2.5 flex flex-col gap-2.5">
                        <div class="relative aspect-square rounded-xl overflow-hidden bg-[#F2EAD3]/70">
                            <img
                                id="poster-img-{{ $index }}"
                                src="{{ $thumb !== '' ? asset($thumb) : '' }}"
                                alt=""
                                class="w-full h-full object-cover {{ $thumb !== '' ? '' : 'hidden' }}"
                            >

                            <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#1F3112]/80 font-bold text-[#F9F5F0] text-[10px]">
                                #{{ $index + 1 }}
                            </span>

                            <div class="absolute top-2 right-2 flex items-center gap-1">
                                <label
                                    for="post_file_{{ $index }}"
                                    title="Ganti poster"
                                    class="cursor-pointer w-6 h-6 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm"
                                >
                                    <img src="{{ asset('images/admin/sosmed/swap.svg') }}" alt="Ganti" width="12" height="12" class="w-3 h-3">
                                </label>
                                <button
                                    type="button"
                                    data-remove-poster="{{ $index }}"
                                    title="Hapus poster"
                                    class="w-6 h-6 rounded-full bg-white/90 hover:bg-red-50 flex items-center justify-center shadow-sm"
                                >
                                    <img src="{{ asset('images/admin/sosmed/trash.svg') }}" alt="Hapus" width="12" height="12" class="w-3 h-3">
                                </button>
                            </div>

                            <input
                                id="post_file_{{ $index }}"
                                name="post_files[{{ $index }}]"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                data-poster-file="{{ $index }}"
                                class="hidden"
                            >
                            <input type="hidden" name="posts[{{ $index }}][existing_thumbnail]" value="{{ $thumb }}">
                            <input type="hidden" id="remove_thumbnail_{{ $index }}" name="posts[{{ $index }}][remove_thumbnail]" value="0">
                        </div>

                        <input
                            type="text"
                            name="posts[{{ $index }}][caption]"
                            value="{{ $caption }}"
                            placeholder="Judul / caption singkat"
                            class="h-8 px-3 rounded-xl bg-white border border-[#F2EAD3] focus:border-[#344F1F] text-[11px] font-semibold text-[#344F1F] focus:outline-none"
                        >

                        <div class="flex items-center gap-1.5 h-8 px-2.5 rounded-xl bg-white border border-[#F2EAD3] focus-within:border-[#344F1F]">
                            <img src="{{ asset('images/admin/sosmed/link.svg') }}" alt="" width="12" height="12" class="w-3 h-3 shrink-0 opacity-70">
                            <input
                                type="text"
                                name="posts[{{ $index }}][post_url]"
                                value="{{ $postUrl }}"
                                placeholder="https://instagram.com/p/..."
                                class="w-full bg-transparent text-[11px] font-normal text-[#4A6633] focus:outline-none"
                            >
                        </div>
                    </div>
                @endforeach
            </div>
        </section>
    </div>

    {{-- KOLOM KANAN: Pratinjau & Opsi Visibilitas (5 kolom) --}}
    <div class="lg:col-span-5 flex flex-col gap-6">
        {{-- Card 1: Pratinjau Kartu Instagram --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div class="flex items-center justify-between gap-2">
                <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px]">
                    Pratinjau Kartu Instagram
                </h2>
                <span class="px-2.5 py-0.5 rounded-full bg-[#F2EAD3] font-semibold text-[#344F1F] text-xs leading-4">
                    Beranda
                </span>
            </div>

            <div class="rounded-2xl bg-[#F9F5F0] border border-[#F2EAD3] p-5 flex flex-col gap-4">
                <div class="rounded-2xl bg-white border border-[#F2EAD3] p-4 flex flex-col gap-3">
                    <div class="flex items-start gap-3">
                        <div class="w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-[#F4991A] to-[#344F1F] shrink-0">
                            <div class="w-full h-full rounded-full bg-[#1F3112] p-0.5 overflow-hidden flex items-center justify-center">
                                <img id="live-ig-logo" src="{{ asset($igLogo) }}" alt="" class="w-full h-full object-contain rounded-full">
                            </div>
                        </div>

                        <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <span id="preview-ig-username" class="font-bold text-[#1E2916] text-xs truncate">
                                    {{ $igUsername }}
                                </span>
                                <span class="px-2.5 py-0.5 rounded-full bg-[#344F1F] font-semibold text-[#F9F5F0] text-[10px] shrink-0">
                                    Ikuti
                                </span>
                            </div>

                            <p id="preview-ig-stats" class="mt-1 text-[10px] text-[#4A6633] {{ $showStats ? '' : 'hidden' }}">
                                <strong id="preview-posts-count" class="text-[#1E2916]">{{ $igPostsCount }}</strong> posts &middot;
                                <strong id="preview-followers-count" class="text-[#1E2916]">{{ $igFollowersCount }}</strong> followers &middot;
                                <strong id="preview-following-count" class="text-[#1E2916]">{{ $igFollowingCount }}</strong> following
                            </p>

                            <div class="mt-1.5 flex flex-col gap-0.5 text-[10px] leading-tight">
                                <span id="preview-ig-display-name" class="font-bold text-[#1E2916]">{{ $igDisplayName }}</span>
                                <span id="preview-ig-bio-1" class="text-[#4A6633]">{{ $igBio1 }}</span>
                                <span id="preview-ig-bio-2" class="text-[#4A6633]">{{ $igBio2 }}</span>
                                <span id="preview-ig-bio-link" class="font-semibold text-[#995A00]">{{ $igBioLink }}</span>
                            </div>
                        </div>
                    </div>

                    {{-- Tabs POSTS / REELS --}}
                    <div class="border-t border-[#F2EAD3] pt-2.5 flex items-center justify-center gap-6 text-[10px] font-bold tracking-wider">
                        <span class="inline-flex items-center gap-1 text-[#344F1F]">
                            <img src="{{ asset('images/admin/sosmed/tab-posts.svg') }}" alt="" width="11" height="11" class="w-2.5 h-2.5">
                            <span>POSTS</span>
                        </span>
                        <span class="inline-flex items-center gap-1 text-[#4A6633]/60">
                            <img src="{{ asset('images/admin/sosmed/tab-reels.svg') }}" alt="" width="11" height="11" class="w-2.5 h-2.5">
                            <span>REELS</span>
                        </span>
                    </div>

                    {{-- 6 Mini Thumbnails --}}
                    <div class="grid grid-cols-6 gap-1.5">
                        @foreach ($posts as $index => $post)
                            @php $thumb = $post->thumbnail_url ?? ''; @endphp
                            <div class="aspect-square rounded-lg bg-[#F9F5F0] border border-[#F2EAD3] overflow-hidden">
                                <img
                                    id="live-poster-img-{{ $index }}"
                                    src="{{ $thumb !== '' ? asset($thumb) : '' }}"
                                    alt=""
                                    class="w-full h-full object-cover {{ $thumb !== '' ? '' : 'hidden' }}"
                                >
                            </div>
                        @endforeach
                    </div>
                </div>

                <div class="text-center">
                    <a
                        id="preview-ig-cta-link"
                        href="{{ $igCtaUrl ?: '#' }}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#344F1F] hover:bg-[#263B16] transition-colors font-bold text-[#F9F5F0] text-xs"
                    >
                        <span id="preview-ig-cta">{{ $igCtaLabel }}</span>
                        <img src="{{ asset('images/admin/sosmed/external.svg') }}" alt="" width="13" height="13" class="w-3 h-3">
                    </a>
                </div>
            </div>
        </section>

        {{-- Card 2: Opsi Visibilitas & Tautan --}}
        <section class="bg-white border border-[#F2EAD3] rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3">
            <h2 class="font-bold text-[#344F1F] text-lg leading-6 tracking-[-0.2px] pb-1">
                Opsi Visibilitas &amp; Tautan
            </h2>

            <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                <div class="flex flex-col gap-0.5">
                    <span class="font-bold text-[#344F1F] text-[13px] leading-[18px]">
                        Tampilkan Widget di Beranda
                    </span>
                    <span class="font-normal text-[#4A6633] text-xs leading-4">
                        Munculkan kartu Instagram sebelum Footer
                    </span>
                </div>
                <span class="relative inline-flex items-center shrink-0">
                    <input type="checkbox" name="ig_show_widget" value="1" {{ old('ig_show_widget', $showWidget) ? 'checked' : '' }} class="peer sr-only">
                    <span class="w-10 h-[22px] rounded-full bg-[#F2EAD3] peer-checked:bg-[#344F1F] transition-colors"></span>
                    <span class="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-[#F4991A] peer-checked:translate-x-[18px] transition-all"></span>
                </span>
            </label>

            <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                <div class="flex flex-col gap-0.5">
                    <span class="font-bold text-[#344F1F] text-[13px] leading-[18px]">
                        Tampilkan Angka Statistik
                    </span>
                    <span class="font-normal text-[#4A6633] text-xs leading-4">
                        Perlihatkan jumlah posts, followers &amp; following
                    </span>
                </div>
                <span class="relative inline-flex items-center shrink-0">
                    <input id="toggle-ig-stats" type="checkbox" name="ig_show_stats" value="1" {{ old('ig_show_stats', $showStats) ? 'checked' : '' }} class="peer sr-only">
                    <span class="w-10 h-[22px] rounded-full bg-[#F2EAD3] peer-checked:bg-[#344F1F] transition-colors"></span>
                    <span class="absolute left-0.5 top-0.5 w-[18px] h-[18px] rounded-full bg-white shadow-sm peer-checked:bg-[#F4991A] peer-checked:translate-x-[18px] transition-all"></span>
                </span>
            </label>

            <label class="rounded-2xl bg-[#F9F5F0]/80 border border-[#F2EAD3] p-4 flex items-center justify-between gap-4 cursor-pointer select-none">
                <div class="flex flex-col gap-0.5">
                    <span class="font-bold text-[#344F1F] text-[13px] leading-[18px]">
                        Buka Postingan di Tab Baru
                    </span>
                    <span class="font-normal text-[#4A6633] text-xs leading-4">
                        Arahkan klik gambar langsung ke aplikasi Instagram
                    </span>
                </div>
                <span class="relative inline-flex items-center shrink-0">
                    <input type="checkbox" name="ig_open_new_tab" value="1" {{ old('ig_open_new_tab', $openNewTab) ? 'checked' : '' }} class="peer sr-only">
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

        bindText('ig_username', 'preview-ig-username');
        bindText('ig_display_name', 'preview-ig-display-name');
        bindText('ig_posts_count', 'preview-posts-count');
        bindText('ig_followers_count', 'preview-followers-count');
        bindText('ig_following_count', 'preview-following-count');
        bindText('ig_bio_1', 'preview-ig-bio-1');
        bindText('ig_bio_2', 'preview-ig-bio-2');
        bindText('ig_bio_link', 'preview-ig-bio-link');
        bindText('ig_cta_label', 'preview-ig-cta');

        const ctaUrlInput = document.getElementById('ig_cta_url');
        const ctaUrlPreview = document.getElementById('preview-ig-cta-link');
        ctaUrlInput?.addEventListener('input', () => {
            if (ctaUrlPreview) ctaUrlPreview.href = ctaUrlInput.value.trim() || '#';
        });

        // Toggle stats preview visibility
        const statsToggle = document.getElementById('toggle-ig-stats');
        const statsPreview = document.getElementById('preview-ig-stats');
        statsToggle?.addEventListener('change', () => {
            statsPreview?.classList.toggle('hidden', !statsToggle.checked);
        });

        // Logo Upload Preview
        const logoInput = document.getElementById('ig_logo_file');
        const logoPreview = document.getElementById('ig-logo-preview');
        const liveLogo = document.getElementById('live-ig-logo');
        logoInput?.addEventListener('change', () => {
            const file = logoInput.files?.[0];
            if (!file) return;
            const url = URL.createObjectURL(file);
            if (logoPreview) logoPreview.src = url;
            if (liveLogo) liveLogo.src = url;
        });

        // Poster Upload & Remove Preview
        document.querySelectorAll('[data-poster-file]').forEach((input) => {
            const idx = input.dataset.posterFile;
            input.addEventListener('change', () => {
                const file = input.files?.[0];
                if (!file) return;
                const url = URL.createObjectURL(file);
                const img = document.getElementById(`poster-img-${idx}`);
                const liveImg = document.getElementById(`live-poster-img-${idx}`);
                const removeFlag = document.getElementById(`remove_thumbnail_${idx}`);
                if (img) {
                    img.src = url;
                    img.classList.remove('hidden');
                }
                if (liveImg) {
                    liveImg.src = url;
                    liveImg.classList.remove('hidden');
                }
                if (removeFlag) removeFlag.value = '0';
            });
        });

        document.querySelectorAll('[data-remove-poster]').forEach((btn) => {
            const idx = btn.dataset.removePoster;
            btn.addEventListener('click', () => {
                const img = document.getElementById(`poster-img-${idx}`);
                const liveImg = document.getElementById(`live-poster-img-${idx}`);
                const fileInput = document.getElementById(`post_file_${idx}`);
                const removeFlag = document.getElementById(`remove_thumbnail_${idx}`);
                if (img) {
                    img.src = '';
                    img.classList.add('hidden');
                }
                if (liveImg) {
                    liveImg.src = '';
                    liveImg.classList.add('hidden');
                }
                if (fileInput) fileInput.value = '';
                if (removeFlag) removeFlag.value = '1';
            });
        });

        // Unggah Poster Baru -> pilih slot kosong pertama, atau slot #1
        document.getElementById('upload-next-poster-btn')?.addEventListener('click', () => {
            for (let i = 0; i < 6; i++) {
                const img = document.getElementById(`poster-img-${i}`);
                if (img && img.classList.contains('hidden')) {
                    document.getElementById(`post_file_${i}`)?.click();
                    return;
                }
            }
            document.getElementById('post_file_0')?.click();
        });
    });
</script>
@endpush
