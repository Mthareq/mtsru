{{-- resources/views/admin/publikasi/prestasi/tampilan.blade.php --}}
@extends('layouts.admin')

@section('title', 'Kelola Halaman Prestasi Siswa — Admin CMS')
@section('breadcrumb', 'Admin Panel / Publikasi & Kesiswaan / Prestasi Siswa / Kelola Tampilan & Arsip')
@section('page-title', 'Kelola Halaman Prestasi Siswa')

@section('topbar-actions')
    <button type="button" id="btn-tambah-poster" class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-accent hover:bg-accent-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <span class="font-bold text-[13px] text-text-main whitespace-nowrap">+ Tambah Poster Prestasi</span>
    </button>
    <a href="{{ route('admin.publikasi.prestasi.arsip') }}" class="inline-flex items-center h-10 px-4 rounded-full bg-white border border-surface-alt text-[13px] font-semibold text-primary hover:border-primary transition-colors">
        <span class="whitespace-nowrap">Arsip Tabel Prestasi</span>
    </a>
    <a href="{{ route('admin.publikasi.prestasi.index') }}" class="inline-flex items-center h-10 px-4 rounded-full bg-primary text-background font-bold text-[13px] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <span class="whitespace-nowrap">Halaman Prestasi Siswa</span>
    </a>
    <button type="submit" form="form-prestasi" class="inline-flex items-center h-10 px-5 rounded-full bg-primary hover:bg-primary-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <span class="font-bold text-[13px] text-background whitespace-nowrap">Simpan Semua Perubahan</span>
    </button>
@endsection

@section('content')
    @if (session('success'))
        <div class="mb-6 rounded-2xl border border-primary/20 bg-primary/10 px-5 py-3 text-[13px] font-semibold text-primary">
            {{ session('success') }}
        </div>
    @endif

    @if (session('error') || ($errors ?? null)?->any())
        <div class="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-[13px] font-semibold text-red-700">
            {{ session('error') ?? ($errors ?? null)?->first() }}
        </div>
    @endif

    <form id="form-prestasi" method="POST" action="{{ route('admin.publikasi.prestasi.update') }}">
        @csrf
        @method('PUT')

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {{-- KOLOM KIRI --}}
            <div class="lg:col-span-7 space-y-6">
                {{-- Card 1: Hero --}}
                <section id="hero" class="scroll-mt-6 rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                    <div class="flex items-start justify-between gap-3 px-6 py-5 border-b border-surface-alt">
                        <div>
                            <p class="text-[11px] font-bold tracking-[0.6px] text-primary-soft">SECTION 1 — HERO BANNER &amp; 3 KARTU STATISTIK</p>
                            <h2 class="mt-1 font-bold text-[16px] text-primary">Hero Banner Prestasi</h2>
                        </div>
                        <span class="rounded-full bg-surface-alt px-3 py-1 text-[11px] font-bold text-primary">Bagian Atas Halaman</span>
                    </div>

                    <div class="px-6 py-6 space-y-5">
                        <div>
                            <label class="block text-[12px] font-bold text-primary-soft mb-2" for="eyebrow">Eyebrow Pill</label>
                            <input id="eyebrow" name="eyebrow" type="text" maxlength="100" value="{{ old('eyebrow', $hero['eyebrow']) }}" class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none">
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label class="block text-[12px] font-bold text-primary-soft mb-2" for="line1">Judul Baris 1 (Warna Emas)</label>
                                <input id="line1" name="line1" type="text" maxlength="150" value="{{ old('line1', $hero['line1']) }}" class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none">
                            </div>
                            <div>
                                <label class="block text-[12px] font-bold text-primary-soft mb-2" for="line2">Judul Baris 2 (Putih)</label>
                                <input id="line2" name="line2" type="text" maxlength="150" value="{{ old('line2', $hero['line2']) }}" class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none">
                            </div>
                        </div>
                        <div>
                            <label class="block text-[12px] font-bold text-primary-soft mb-2" for="subtitle">Deskripsi Subjudul</label>
                            <input id="subtitle" name="subtitle" type="text" maxlength="500" value="{{ old('subtitle', $hero['subtitle']) }}" class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none">
                        </div>

                        {{-- 3 statistik --}}
                        <div>
                            <p class="mb-3 text-[12px] font-bold text-primary">3 Kartu Statistik</p>
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div class="rounded-[16px] bg-background border border-surface-alt p-4">
                                    <div class="flex items-center justify-between gap-2">
                                        <span class="text-[11px] font-semibold text-text-secondary">Kabar Prestasi</span>
                                        <select name="kabar_mode" class="rounded-full bg-white border border-surface-alt px-2 py-1 text-[11px] font-bold text-primary focus:outline-none">
                                            <option value="auto" {{ old('kabar_mode', $hero['kabar_mode']) === 'auto' ? 'selected' : '' }}>Auto-sync</option>
                                            <option value="manual" {{ old('kabar_mode', $hero['kabar_mode']) === 'manual' ? 'selected' : '' }}>Manual</option>
                                        </select>
                                    </div>
                                    <input name="kabar_manual" type="number" min="0" value="{{ old('kabar_manual', $hero['kabar_value']) }}" class="mt-3 w-full h-10 px-3 rounded-[12px] bg-white border border-surface-alt text-[18px] font-bold text-primary focus:outline-none">
                                    <p class="mt-1 text-[10px] text-primary-soft/70">{{ $totalPoster }} poster di arsip</p>
                                </div>
                                <div class="rounded-[16px] bg-background border border-surface-alt p-4">
                                    <span class="text-[11px] font-semibold text-text-secondary">Medali OSN</span>
                                    <input name="medali_osn" type="number" min="0" value="{{ old('medali_osn', $hero['medali_osn']) }}" class="mt-3 w-full h-10 px-3 rounded-[12px] bg-white border border-surface-alt text-[18px] font-bold text-accent-text focus:outline-none">
                                    <p class="mt-1 text-[10px] text-primary-soft/70">Manual</p>
                                </div>
                                <div class="rounded-[16px] bg-background border border-surface-alt p-4">
                                    <span class="text-[11px] font-semibold text-text-secondary">Bidang OSN</span>
                                    <input name="bidang_osn" type="number" min="0" value="{{ old('bidang_osn', $hero['bidang_osn']) }}" class="mt-3 w-full h-10 px-3 rounded-[12px] bg-white border border-surface-alt text-[18px] font-bold text-primary focus:outline-none">
                                    <p class="mt-1 text-[10px] text-primary-soft/70">Manual</p>
                                </div>
                            </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-3 rounded-[16px] bg-background px-4 py-3">
                            <span class="text-[12px] font-semibold text-text-secondary">Kolase Latar Hero:</span>
                            <select name="collage_mode" class="rounded-full bg-white border border-surface-alt px-3 py-1.5 text-[11px] font-bold text-primary focus:outline-none">
                                <option value="auto" {{ old('collage_mode', $hero['collage_mode']) === 'auto' ? 'selected' : '' }}>Otomatis dari poster terbaru</option>
                                <option value="manual" {{ old('collage_mode', $hero['collage_mode']) === 'manual' ? 'selected' : '' }}>Ganti Manual</option>
                            </select>
                            <input name="collage_image" type="text" maxlength="500" value="{{ old('collage_image', $hero['collage_image']) }}" placeholder="Path gambar manual" class="flex-1 min-w-[180px] h-9 px-3 rounded-full bg-white border border-surface-alt text-[11px] text-primary focus:outline-none">
                        </div>
                    </div>
                </section>

                {{-- Card 2: Sorotan --}}
                <section id="sorotan" class="scroll-mt-6 rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                    <div class="flex items-start justify-between gap-3 px-6 py-5 border-b border-surface-alt">
                        <div>
                            <p class="text-[11px] font-bold tracking-[0.6px] text-primary-soft">SECTION 2 — SOROTAN UTAMA OSN / KSM</p>
                            <h2 class="mt-1 font-bold text-[16px] text-primary">Kartu Showcase Prestasi</h2>
                        </div>
                        <button type="button" id="btn-tambah-band" class="rounded-full bg-accent px-4 py-2 text-[11px] font-bold text-text-main hover:bg-accent-hover transition-colors">+ Tambah Band</button>
                    </div>

                    <div class="px-6 py-6 space-y-5" id="daftar-band">
                        @forelse ($bands as $index => $band)
                            <div class="band-row rounded-[16px] bg-background border border-surface-alt p-4 space-y-4">
                                <div class="flex items-center justify-between gap-3">
                                    <span class="text-[11px] font-bold text-primary-soft">BAND {{ str_pad((string) ($index + 1), 2, '0', STR_PAD_LEFT) }}</span>
                                    <button type="button" class="hapus-band text-[11px] font-bold text-red-600 hover:underline">Hapus Band</button>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label class="block text-[11px] font-bold text-primary-soft mb-1.5">Judul</label>
                                        <input name="bands[{{ $index }}][judul]" type="text" maxlength="150" value="{{ $band['judul'] ?? '' }}" class="w-full h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none">
                                    </div>
                                    <div>
                                        <label class="block text-[11px] font-bold text-primary-soft mb-1.5">Bidang</label>
                                        <input name="bands[{{ $index }}][bidang]" type="text" maxlength="100" value="{{ $band['bidang'] ?? '' }}" class="w-full h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none">
                                    </div>
                                </div>
                                <div>
                                    <label class="block text-[11px] font-bold text-primary-soft mb-1.5">Poster (pilih satu atau dua)</label>
                                    <select name="bands[{{ $index }}][poster_ids][]" multiple size="3" class="w-full rounded-[12px] bg-white border border-surface-alt px-3 py-2 text-[12px] text-primary focus:outline-none">
                                        @foreach ($posterOptions as $option)
                                            <option value="{{ $option['id'] }}" {{ in_array($option['id'], $band['poster_ids'] ?? [], false) ? 'selected' : '' }}>{{ $option['label'] }}</option>
                                        @endforeach
                                    </select>
                                </div>
                                <div>
                                    <label class="block text-[11px] font-bold text-primary-soft mb-1.5">Keterangan</label>
                                    <textarea name="bands[{{ $index }}][keterangan]" rows="2" maxlength="500" class="w-full rounded-[12px] bg-white border border-surface-alt px-3 py-2 text-[12px] text-primary focus:outline-none">{{ $band['keterangan'] ?? '' }}</textarea>
                                </div>
                            </div>
                        @empty
                            <p class="rounded-[16px] bg-background px-4 py-4 text-[12px] text-text-secondary">Belum ada band sorotan. Klik <strong>+ Tambah Band</strong> untuk membuatnya.</p>
                        @endforelse
                    </div>

                    <template id="banda-template">
                        <div class="band-row rounded-[16px] bg-background border border-surface-alt p-4 space-y-4">
                            <div class="flex items-center justify-between gap-3">
                                <span class="text-[11px] font-bold text-primary-soft">BAND BARU</span>
                                <button type="button" class="hapus-band text-[11px] font-bold text-red-600 hover:underline">Hapus Band</button>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-[11px] font-bold text-primary-soft mb-1.5">Judul</label>
                                    <input name="bands[__INDEX__][judul]" type="text" maxlength="150" class="w-full h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none">
                                </div>
                                <div>
                                    <label class="block text-[11px] font-bold text-primary-soft mb-1.5">Bidang</label>
                                    <input name="bands[__INDEX__][bidang]" type="text" maxlength="100" class="w-full h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none">
                                </div>
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-primary-soft mb-1.5">Poster (pilih satu atau dua)</label>
                                <select name="bands[__INDEX__][poster_ids][]" multiple size="3" class="w-full rounded-[12px] bg-white border border-surface-alt px-3 py-2 text-[12px] text-primary focus:outline-none">
                                    @foreach ($posterOptions as $option)
                                        <option value="{{ $option['id'] }}">{{ $option['label'] }}</option>
                                    @endforeach
                                </select>
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-primary-soft mb-1.5">Keterangan</label>
                                <textarea name="bands[__INDEX__][keterangan]" rows="2" maxlength="500" class="w-full rounded-[12px] bg-white border border-surface-alt px-3 py-2 text-[12px] text-primary focus:outline-none"></textarea>
                            </div>
                        </div>
                    </template>
                </section>

                {{-- Card 3: Dinding --}}
                <section id="dinding" class="scroll-mt-6 rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                    <div class="flex items-start justify-between gap-3 px-6 py-5 border-b border-surface-alt">
                        <div>
                            <p class="text-[11px] font-bold tracking-[0.6px] text-primary-soft">SECTION 3 — DINDING PRESTASI (GALERI GRID)</p>
                            <h2 class="mt-1 font-bold text-[16px] text-primary">Wajah Dibalik Setiap Prestasi</h2>
                        </div>
                        <span class="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-bold text-accent-text">{{ $totalTampil }} Poster Aktif</span>
                    </div>

                    <div class="px-6 py-5">
                        <div class="flex flex-wrap items-center gap-3">
                            <input id="cari-poster" type="search" placeholder="Cari nama siswa / lomba..." class="h-10 w-full max-w-[280px] px-4 rounded-full bg-background border border-surface-alt text-[12px] text-primary focus:outline-none">
                            <select id="filter-bidang" class="h-10 px-4 rounded-full bg-white border border-surface-alt text-[12px] font-semibold text-primary focus:outline-none">
                                <option value="">Semua Bidang</option>
                                @foreach ($bidangs as $item)
                                    <option value="{{ $item }}">{{ $item }}</option>
                                @endforeach
                            </select>
                            <select id="filter-tingkat" class="h-10 px-4 rounded-full bg-white border border-surface-alt text-[12px] font-semibold text-primary focus:outline-none">
                                <option value="">Semua Tingkat</option>
                                @foreach ($tingkats as $item)
                                    <option value="{{ $item }}">{{ $item }}</option>
                                @endforeach
                            </select>
                        </div>

                        <div id="grid-poster" class="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
                            @forelse ($posters as $poster)
                                <div class="poster-card rounded-[16px] bg-background border border-surface-alt overflow-hidden" data-search="{{ strtolower($poster->student_name . ' ' . $poster->competition_name) }}" data-bidang="{{ $poster->field_category }}" data-tingkat="{{ $poster->level }}">
                                    <div class="h-28 bg-primary-deep flex items-center justify-center overflow-hidden">
                                        @if ($poster->photo_url)
                                            <img src="{{ asset($poster->photo_url) }}" alt="" class="w-full h-full object-cover">
                                        @else
                                            <span class="text-[11px] font-bold text-accent">{{ $poster->award_title }}</span>
                                        @endif
                                    </div>
                                    <div class="p-3">
                                        <p class="truncate text-[11px] font-bold text-primary">{{ $poster->student_name }}</p>
                                        <div class="mt-2 flex items-center justify-between gap-2">
                                            <button type="button" class="toggle-poster relative w-9 h-5 rounded-full transition-colors {{ $poster->is_visible ? 'bg-primary' : 'bg-switch-off' }}" data-url="{{ route('admin.publikasi.prestasi.poster.toggle', $poster->id) }}" data-active="{{ $poster->is_visible ? '1' : '0' }}" aria-label="Ubah tampilan poster">
                                                <span class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-accent transition-transform {{ $poster->is_visible ? 'translate-x-4' : '' }}"></span>
                                            </button>
                                            <span class="text-[10px] font-semibold text-text-secondary">Tampil</span>
                                            <button type="button" class="btn-edit-poster text-[10px] font-bold text-primary hover:underline" data-id="{{ $poster->id }}" data-student="{{ $poster->student_name }}" data-class="{{ $poster->student_class }}" data-competition="{{ $poster->competition_name }}" data-organizer="{{ $poster->organizer }}" data-field="{{ $poster->field_category }}" data-level="{{ $poster->level }}" data-award="{{ $poster->award_title }}" data-date="{{ $poster->achievement_date?->format('Y-m-d') }}" data-photo="{{ $poster->photo_url }}" data-featured="{{ $poster->is_featured ? '1' : '0' }}" data-visible="{{ $poster->is_visible ? '1' : '0' }}" data-order="{{ $poster->featured_order }}">Edit</button>
                                        </div>
                                    </div>
                                </div>
                            @empty
                                <p class="col-span-full rounded-[16px] bg-background px-4 py-6 text-center text-[12px] text-text-secondary">Belum ada poster prestasi.</p>
                            @endforelse
                        </div>

                        <div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-surface-alt pt-4">
                            <p class="text-[11px] text-text-secondary">Menampilkan {{ $posters->count() }} poster per halaman ({{ $publik['per_page'] }} di situs publik)</p>
                            <a href="{{ route('admin.publikasi.prestasi.arsip') }}" class="text-[11px] font-bold text-primary hover:underline">Kelola Semua {{ $totalPoster }} Poster →</a>
                        </div>
                    </div>
                </section>
            </div>

            {{-- KOLOM KANAN --}}
            <aside class="lg:col-span-5 space-y-6">
                <section class="rounded-[24px] bg-white border border-surface-alt overflow-hidden">
                    <div class="flex items-center justify-between gap-3 px-6 py-5 border-b border-surface-alt">
                        <h2 class="font-bold text-[16px] text-primary">Live Preview — /prestasi</h2>
                        <span class="rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold text-primary">Tersinkron</span>
                    </div>
                    <div class="p-4 bg-primary-sidebar">
                        <div class="mb-3 flex items-center gap-2 rounded-t-[10px] bg-preview-chrome px-3 py-2">
                            <span class="w-2 h-2 rounded-full bg-accent"></span>
                            <span class="text-[10px] text-background/70">mtsru.sch.id/prestasi</span>
                            <span class="ml-auto text-[9px] text-background/50">1440px</span>
                        </div>
                        <div class="rounded-[12px] bg-primary-deep p-4">
                            <p class="text-[9px] font-bold text-accent" data-preview="eyebrow">{{ $hero['eyebrow'] }}</p>
                            <p class="mt-1 text-[15px] font-bold leading-5 text-background"><span data-preview="line1" class="text-accent">{{ $hero['line1'] }}</span> <br><span data-preview="line2">{{ $hero['line2'] }}</span></p>
                            <p class="mt-1 text-[9px] text-background/60" data-preview="subtitle">{{ $hero['subtitle'] }}</p>
                            <div class="mt-3 flex gap-2">
                                <div class="flex-1 rounded-[8px] bg-background/10 p-2 text-center"><span class="block text-[14px] font-bold text-accent">{{ $hero['kabar_value'] }}</span><span class="text-[8px] text-background/60">Kabar</span></div>
                                <div class="flex-1 rounded-[8px] bg-background/10 p-2 text-center"><span class="block text-[14px] font-bold text-background">{{ $hero['medali_osn'] }}</span><span class="text-[8px] text-background/60">Medali</span></div>
                                <div class="flex-1 rounded-[8px] bg-background/10 p-2 text-center"><span class="block text-[14px] font-bold text-background">{{ $hero['bidang_osn'] }}</span><span class="text-[8px] text-background/60">Bidang</span></div>
                            </div>
                            <div class="mt-4 grid grid-cols-4 gap-2">
                                @foreach ($posters->take(4) as $poster)
                                    <div class="aspect-[3/4] rounded-[6px] bg-surface-alt/20"></div>
                                @endforeach
                            </div>
                        </div>
                    </div>
                </section>

                <section class="rounded-[24px] bg-white border border-surface-alt p-6">
                    <h2 class="font-bold text-[16px] text-primary">Opsi Tampilan Publik</h2>
                    <div class="mt-5 space-y-5">
                        <div class="flex items-center justify-between gap-3">
                            <label class="text-[12px] font-semibold text-text-secondary" for="per_page">Jumlah Poster per Halaman</label>
                            <select id="per_page" name="per_page" class="h-9 rounded-full bg-background border border-surface-alt px-3 text-[12px] font-bold text-primary focus:outline-none">
                                @foreach ([12, 24, 36] as $jumlah)
                                    <option value="{{ $jumlah }}" {{ (int) old('per_page', $publik['per_page']) === $jumlah ? 'selected' : '' }}>{{ $jumlah }} Poster</option>
                                @endforeach
                            </select>
                        </div>
                        <label class="flex items-center justify-between gap-3 text-[12px] font-semibold text-text-secondary">
                            Aktifkan Fitur Perbesar Poster (Lightbox)
                            <input type="checkbox" name="lightbox" value="1" class="w-4 h-4 accent-primary" {{ old('lightbox', $publik['lightbox']) ? 'checked' : '' }}>
                        </label>
                        <label class="flex items-center justify-between gap-3 text-[12px] font-semibold text-text-secondary">
                            Tampilkan Hashtag #MTsRUBerprestasi
                            <input type="checkbox" name="hashtag" value="1" class="w-4 h-4 accent-primary" {{ old('hashtag', $publik['hashtag']) ? 'checked' : '' }}>
                        </label>
                    </div>
                </section>
            </aside>
        </div>
    </form>

    @include('admin.publikasi.prestasi.form-poster', [
        'bidangPilihan' => $bidangPilihan,
        'tingkatPilihan' => $tingkatPilihan,
    ])
@endsection

@push('scripts')
<script>
(function () {
    const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

    for (const id of ['eyebrow', 'line1', 'line2', 'subtitle']) {
        const input = document.getElementById(id);
        const target = document.querySelector('[data-preview="' + id + '"]');
        if (input && target) input.addEventListener('input', function () { target.textContent = input.value; });
    }

    const daftarBand = document.getElementById('daftar-band');
    const template = document.getElementById('banda-template');
    const tombolBand = document.getElementById('btn-tambah-band');
    if (daftarBand && template && tombolBand) {
        tombolBand.addEventListener('click', function () {
            const index = daftarBand.querySelectorAll('.band-row').length;
            const html = template.innerHTML.replace(/__INDEX__/g, String(index));
            daftarBand.insertAdjacentHTML('beforeend', html);
        });
        daftarBand.addEventListener('click', function (event) {
            if (event.target.classList.contains('hapus-band')) {
                event.target.closest('.band-row').remove();
            }
        });
    }

    const cari = document.getElementById('cari-poster');
    const filterBidang = document.getElementById('filter-bidang');
    const filterTingkat = document.getElementById('filter-tingkat');
    function filterPoster() {
        const q = (cari?.value || '').trim().toLowerCase();
        const bidang = filterBidang?.value || '';
        const tingkat = filterTingkat?.value || '';
        document.querySelectorAll('#grid-poster .poster-card').forEach(function (card) {
            const cocok = (card.dataset.search || '').includes(q)
                && (bidang === '' || card.dataset.bidang === bidang)
                && (tingkat === '' || card.dataset.tingkat === tingkat);
            card.style.display = cocok ? '' : 'none';
        });
    }
    [cari, filterBidang, filterTingkat].forEach(function (el) {
        if (el) el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', filterPoster);
    });

    const modal = document.getElementById('modal-poster');
    const form = document.getElementById('form-poster');
    const methodInput = document.getElementById('form-poster-method');
    const judul = document.getElementById('judul-form-poster');
    const tombolSimpan = document.getElementById('tombol-simpan-poster');
    const updateUrl = '{{ route('admin.publikasi.prestasi.poster.update', ['poster' => '__ID__']) }}';

    function tutup() { modal?.classList.add('hidden'); modal?.classList.remove('flex'); }
    function buka() { modal?.classList.remove('hidden'); modal?.classList.add('flex'); }

    document.getElementById('btn-tambah-poster')?.addEventListener('click', function () {
        form.reset();
        if (posterFile) posterFile.value = '';
        if (posterFileLabel) posterFileLabel.textContent = 'Belum ada file dipilih';
        form.action = '{{ route('admin.publikasi.prestasi.poster.store') }}';
        methodInput.value = 'POST';
        judul.textContent = 'Tambah Poster Prestasi';
        tombolSimpan.textContent = 'Simpan Poster';
        buka();
    });
    modal?.querySelectorAll('[data-close-modal]').forEach(function (el) { el.addEventListener('click', tutup); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape') tutup(); });

    const posterFile = document.getElementById('poster-file');
    const posterFileLabel = document.getElementById('nama-poster-file');
    posterFile?.addEventListener('change', function () {
        posterFileLabel.textContent = posterFile.files && posterFile.files.length
            ? posterFile.files[0].name
            : 'Belum ada file dipilih';
    });

    document.querySelectorAll('.btn-edit-poster').forEach(function (button) {
        button.addEventListener('click', function () {
            const d = button.dataset;
            form.action = updateUrl.replace('__ID__', d.id);
            methodInput.value = 'PUT';
            judul.textContent = 'Edit Poster Prestasi';
            tombolSimpan.textContent = 'Simpan Perubahan';
            if (posterFile) posterFile.value = '';
            if (posterFileLabel) posterFileLabel.textContent = 'Belum ada file dipilih';
            ['student_name:student', 'student_class:class', 'competition_name:competition', 'organizer:organizer', 'photo_url:photo', 'award_title:award', 'achievement_date:date', 'featured_order:order'].forEach(function (pair) {
                const parts = pair.split(':');
                const field = form.querySelector('[name="' + parts[0] + '"]');
                if (field) field.value = d[parts[1]] || '';
            });
            const fieldSelect = form.querySelector('[name="field_category"]');
            if (fieldSelect) fieldSelect.value = d.field || '';
            const levelSelect = form.querySelector('[name="level"]');
            if (levelSelect) levelSelect.value = d.level || '';
            const featured = form.querySelector('[name="is_featured"]');
            if (featured) featured.checked = d.featured === '1';
            const visible = form.querySelector('[name="is_visible"]');
            if (visible) visible.checked = d.visible === '1';
            buka();
        });
    });

    document.querySelectorAll('.toggle-poster').forEach(function (button) {
        button.addEventListener('click', function () {
            fetch(button.dataset.url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrf, 'Accept': 'application/json' },
                body: '{}'
            }).then(function (r) { return r.json(); }).then(function (data) {
                if (!data.success) return;
                button.dataset.active = data.is_visible ? '1' : '0';
                button.classList.toggle('bg-primary', data.is_visible);
                button.classList.toggle('bg-switch-off', !data.is_visible);
                const dot = button.querySelector('span');
                if (dot) dot.classList.toggle('translate-x-4', data.is_visible);
            }).catch(function () {});
        });
    });
})();
</script>
@endpush
