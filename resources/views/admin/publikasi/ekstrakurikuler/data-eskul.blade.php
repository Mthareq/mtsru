{{-- resources/views/admin/publikasi/ekstrakurikuler/data-eskul.blade.php --}}
@extends('layouts.admin')

@section('title', 'Manajemen Data Ekstrakurikuler — Admin CMS')
@section('breadcrumb', 'Admin Panel / Publikasi & Kesiswaan / Ekstrakurikuler / Data Ekstrakurikuler')
@section('page-title', 'Manajemen Data Ekstrakurikuler')

@section('topbar-actions')
    <a
        href="{{ route('admin.publikasi.ekstrakurikuler.data') }}"
        class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-primary text-background shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
    >
        <span class="font-bold text-[13px] tracking-[0.5px] whitespace-nowrap">Kelola Data Ekskul ({{ $totalUnit }})</span>
    </a>
    <a
        href="{{ route('admin.publikasi.ekstrakurikuler.index') }}"
        class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-surface-alt text-primary hover:border-primary transition-colors"
    >
        <span class="font-semibold text-[13px] whitespace-nowrap">Kelola Kategori ({{ $totalKategori }})</span>
    </a>
    <button
        type="button"
        id="btn-tambah-ekskul"
        class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-accent hover:bg-accent-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
    >
        <span class="font-bold text-[13px] text-text-main whitespace-nowrap">+ Tambah Ekskul Baru</span>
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

    {{-- Ringkasan --}}
    <section class="grid grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
        <div class="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-5 py-5">
            <div>
                <p class="text-[12px] font-semibold text-primary-soft">Total Unit Ekskul</p>
                <p class="mt-1 font-bold text-[24px] leading-8 text-primary">{{ $totalUnit }}</p>
            </div>
            <span class="w-10 h-10 rounded-full bg-primary text-accent flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-5 h-5"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/></svg>
            </span>
        </div>
        <div class="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-5 py-5">
            <div>
                <p class="text-[12px] font-semibold text-primary-soft">Total Siswa Terdaftar</p>
                <p class="mt-1 font-bold text-[24px] leading-8 text-primary">{{ number_format($totalSiswa, 0, ',', '.') }}+</p>
            </div>
            <span class="w-10 h-10 rounded-full bg-surface-alt text-primary flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-5 h-5"><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5.5a3 3 0 0 1 0 5.5M18 14a6 6 0 0 1 3 5v1"/></svg>
            </span>
        </div>
        <div class="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-5 py-5">
            <div>
                <p class="text-[12px] font-semibold text-primary-soft">Ekskul Wajib &amp; Pilihan</p>
                <p class="mt-1 font-bold text-[20px] leading-8 text-accent-text">{{ $totalAktif }} Aktif</p>
            </div>
            <span class="w-10 h-10 rounded-full bg-accent/15 text-accent-text flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-5 h-5"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>
            </span>
        </div>
        <div class="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-5 py-5">
            <div>
                <p class="text-[12px] font-semibold text-primary-soft">Kategori Ekskul</p>
                <p class="mt-1 font-bold text-[20px] leading-8 text-primary">{{ $totalKategori }} Kategori</p>
            </div>
            <span class="w-10 h-10 rounded-full bg-surface-alt text-primary flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-5 h-5"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/></svg>
            </span>
        </div>
    </section>

    <section class="rounded-[24px] bg-white border border-surface-alt overflow-hidden">
        {{-- Toolbar: filter kategori + pencarian --}}
        <div class="px-6 pt-6 pb-5">
            <div class="flex flex-wrap items-center gap-2">
                <a
                    href="{{ route('admin.publikasi.ekstrakurikuler.data', array_filter(['q' => $search ?: null])) }}"
                    class="rounded-full px-4 py-2 text-[12px] font-bold transition-colors {{ $kategoriFilter === '' ? 'bg-primary text-background' : 'bg-background border border-surface-alt text-text-secondary hover:border-primary' }}"
                >
                    Semua ({{ $totalUnit }})
                </a>
                @foreach ($kategoris as $kategori)
                    <a
                        href="{{ route('admin.publikasi.ekstrakurikuler.data', array_filter(['kategori' => $kategori['slug'] ?? null, 'q' => $search ?: null])) }}"
                        class="rounded-full px-4 py-2 text-[12px] font-semibold transition-colors {{ $kategoriFilter === ($kategori['slug'] ?? '') ? 'bg-primary text-background' : 'bg-background border border-surface-alt text-text-secondary hover:border-primary' }}"
                    >
                        {{ $kategori['name'] }} ({{ $kategori['ekskul_count'] }})
                    </a>
                @endforeach
            </div>

            <form method="GET" action="{{ route('admin.publikasi.ekstrakurikuler.data') }}" class="mt-4 flex flex-wrap items-center gap-3">
                @if ($kategoriFilter !== '')
                    <input type="hidden" name="kategori" value="{{ $kategoriFilter }}">
                @endif
                <label class="flex items-center gap-2 h-10 w-full max-w-[360px] px-4 rounded-full bg-background border border-surface-alt focus-within:border-primary transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-4 h-4 text-primary-soft shrink-0"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                    <input
                        type="search"
                        name="q"
                        value="{{ $search }}"
                        placeholder="Cari nama ekskul / pembina..."
                        class="w-full bg-transparent text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                    >
                </label>
                <button type="submit" class="h-10 px-5 rounded-full border border-surface-alt text-[12px] font-bold text-primary hover:border-primary transition-colors">Cari</button>
            </form>
        </div>

        {{-- Tabel --}}
        <div class="overflow-x-auto">
            <table class="w-full text-left min-w-[900px]">
                <thead>
                    <tr class="bg-surface-alt/50 text-[11px] font-bold tracking-[0.6px] text-text-secondary">
                        <th class="px-6 py-3.5">UNIT EKSTRAKURIKULER</th>
                        <th class="px-4 py-3.5">KATEGORI</th>
                        <th class="px-4 py-3.5">PEMBINA</th>
                        <th class="px-4 py-3.5">JADWAL &amp; TEMPAT</th>
                        <th class="px-4 py-3.5">ANGGOTA</th>
                        <th class="px-6 py-3.5">STATUS &amp; AKSI</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-surface-alt">
                    @forelse ($ekskuls as $ekskul)
                        <tr class="hover:bg-background/70 transition-colors">
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3">
                                    <span class="w-11 h-11 rounded-[10px] border border-surface-alt bg-background flex items-center justify-center overflow-hidden shrink-0 text-primary-soft">
                                        @if ($ekskul->thumbnail_url)
                                            <img src="{{ asset($ekskul->thumbnail_url) }}" alt="" class="w-full h-full object-cover">
                                        @else
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="w-5 h-5"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="m5 17 5-5 4 4 2-2 3 3"/></svg>
                                        @endif
                                    </span>
                                    <span class="min-w-0">
                                        <span class="block font-bold text-[13px] leading-5 text-primary">{{ $ekskul->name }}</span>
                                        <span class="block text-[11px] leading-4 text-text-secondary">{{ $ekskul->tagline }}</span>
                                    </span>
                                </div>
                            </td>
                            <td class="px-4 py-4">
                                <span class="inline-flex rounded-full bg-surface-alt px-3 py-1.5 text-[11px] font-semibold text-primary whitespace-nowrap">
                                    {{ $ekskul->kategori?->name ?? '-' }}
                                </span>
                            </td>
                            <td class="px-4 py-4 text-[12px] leading-5 text-primary">{{ $ekskul->advisor_name }}</td>
                            <td class="px-4 py-4">
                                <span class="flex items-start gap-1.5 text-[12px] leading-5 text-primary">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-4 h-4 mt-0.5 text-accent-text shrink-0"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                                    <span>{{ $ekskul->schedule_time }}<br><span class="text-text-secondary">{{ $ekskul->venue }}</span></span>
                                </span>
                            </td>
                            <td class="px-4 py-4">
                                <span class="inline-flex rounded-full bg-surface-alt px-3 py-1.5 text-[11px] font-semibold text-primary whitespace-nowrap">
                                    {{ number_format((int) $ekskul->member_count, 0, ',', '.') }} siswa
                                </span>
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-2">
                                    <button
                                        type="button"
                                        class="toggle-ekskul relative w-11 h-6 rounded-full transition-colors shrink-0 {{ $ekskul->is_active ? 'bg-primary' : 'bg-switch-off' }}"
                                        data-url="{{ route('admin.publikasi.ekstrakurikuler.data.toggle-status', $ekskul->id) }}"
                                        data-active="{{ $ekskul->is_active ? '1' : '0' }}"
                                        aria-label="Ubah status ekskul"
                                    >
                                        <span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-accent transition-transform {{ $ekskul->is_active ? 'translate-x-5' : '' }}"></span>
                                    </button>
                                    <button
                                        type="button"
                                        class="btn-edit-ekskul w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt transition-colors"
                                        title="Edit ekskul"
                                        data-id="{{ $ekskul->id }}"
                                        data-name="{{ $ekskul->name }}"
                                        data-tagline="{{ $ekskul->tagline }}"
                                        data-category="{{ $ekskul->category_id }}"
                                        data-advisor="{{ $ekskul->advisor_name }}"
                                        data-schedule="{{ $ekskul->schedule_time }}"
                                        data-venue="{{ $ekskul->venue }}"
                                        data-member="{{ $ekskul->member_count }}"
                                        data-thumbnail="{{ $ekskul->thumbnail_url }}"
                                        data-active="{{ $ekskul->is_active ? '1' : '0' }}"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-4 h-4"><path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z"/><path d="m14 6 3 3"/></svg>
                                    </button>
                                    <form method="POST" action="{{ route('admin.publikasi.ekstrakurikuler.data.destroy', $ekskul->id) }}" class="form-hapus-ekskul">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="w-8 h-8 rounded-full flex items-center justify-center text-red-600 hover:bg-red-50 transition-colors" title="Hapus ekskul">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-4 h-4"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="6" class="px-6 py-10 text-center text-[13px] text-text-secondary">Belum ada unit ekstrakurikuler.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        {{-- Pagination --}}
        @php
            $mulai = $ekskuls->total() > 0 ? (($ekskuls->currentPage() - 1) * $ekskuls->perPage()) + 1 : 0;
            $selesai = min($ekskuls->currentPage() * $ekskuls->perPage(), $ekskuls->total());
        @endphp
        <div class="flex flex-wrap items-center justify-between gap-4 px-6 py-5 border-t border-surface-alt">
            <p class="text-[12px] text-text-secondary">
                Menampilkan {{ $mulai }}–{{ $selesai }} dari {{ $ekskuls->total() }} unit ekstrakurikuler
            </p>
            <nav class="flex items-center gap-1.5">
                @if ($ekskuls->onFirstPage())
                    <span class="w-8 h-8 rounded-full flex items-center justify-center text-primary-soft/40"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-4 h-4"><path d="m15 18-6-6 6-6"/></svg></span>
                @else
                    <a href="{{ $ekskuls->previousPageUrl() }}" class="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-4 h-4"><path d="m15 18-6-6 6-6"/></svg></a>
                @endif

                @for ($hal = 1; $hal <= $ekskuls->lastPage(); $hal++)
                    <a
                        href="{{ $ekskuls->url($hal) }}"
                        class="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold {{ $hal === $ekskuls->currentPage() ? 'bg-primary text-background' : 'text-primary hover:bg-surface-alt' }}"
                    >{{ $hal }}</a>
                @endfor

                @if ($ekskuls->hasMorePages())
                    <a href="{{ $ekskuls->nextPageUrl() }}" class="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-4 h-4"><path d="m9 18 6-6-6-6"/></svg></a>
                @else
                    <span class="w-8 h-8 rounded-full flex items-center justify-center text-primary-soft/40"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-4 h-4"><path d="m9 18 6-6-6-6"/></svg></span>
                @endif
            </nav>
        </div>
    </section>

    @include('admin.publikasi.ekstrakurikuler.form-eskul', ['kategoris' => $kategoris])
@endsection

@push('scripts')
<script>
(function () {
    const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
    const modal = document.getElementById('modal-ekskul');
    const form = document.getElementById('form-ekskul');
    const btnTambah = document.getElementById('btn-tambah-ekskul');
    const methodInput = document.getElementById('form-ekskul-method');
    const judul = document.getElementById('judul-form-ekskul');
    const tombolSimpan = document.getElementById('tombol-simpan-ekskul');
    const updateUrl = '{{ route('admin.publikasi.ekstrakurikuler.data.update', ['ekskul' => '__ID__']) }}';

    function tutup() {
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    function buka() {
        if (!modal) return;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }

    if (btnTambah && form && modal) {
        btnTambah.addEventListener('click', function () {
            form.reset();
            const fileInput = document.getElementById('ekskul-thumbnail-file');
            const fileLabel = document.getElementById('nama-file-ekskul');
            if (fileInput) fileInput.value = '';
            if (fileLabel) fileLabel.textContent = 'Belum ada file dipilih';
            form.action = '{{ route('admin.publikasi.ekstrakurikuler.data.store') }}';
            methodInput.value = 'POST';
            judul.textContent = 'Tambah Ekskul Baru';
            tombolSimpan.textContent = 'Simpan Ekskul';
            const kategori = form.querySelector('[name="category_id"]');
            if (kategori && kategori.options.length) kategori.selectedIndex = 0;
            const aktif = form.querySelector('[name="is_active"]');
            if (aktif) aktif.checked = true;
            buka();
        });

        modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
            el.addEventListener('click', tutup);
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !modal.classList.contains('hidden')) tutup();
        });
    }

    const fileInput = document.getElementById('ekskul-thumbnail-file');
    const fileLabel = document.getElementById('nama-file-ekskul');
    if (fileInput && fileLabel) {
        fileInput.addEventListener('change', function () {
            fileLabel.textContent = fileInput.files && fileInput.files.length
                ? fileInput.files[0].name
                : 'Belum ada file dipilih';
        });
    }

    document.querySelectorAll('.btn-edit-ekskul').forEach(function (button) {
        button.addEventListener('click', function () {
            if (!form) return;
            const d = button.dataset;
            form.action = updateUrl.replace('__ID__', d.id);
            methodInput.value = 'PUT';
            judul.textContent = 'Edit Ekskul';
            tombolSimpan.textContent = 'Simpan Perubahan';
            if (fileInput) fileInput.value = '';
            if (fileLabel) fileLabel.textContent = 'Belum ada file dipilih';

            const isi = {
                name: d.name || '', tagline: d.tagline || '', category_id: d.category || '',
                advisor_name: d.advisor || '', schedule_time: d.schedule || '', venue: d.venue || '',
                member_count: d.member || 0, thumbnail_url: d.thumbnail || ''
            };
            Object.keys(isi).forEach(function (key) {
                const field = form.querySelector('[name="' + key + '"]');
                if (field) field.value = isi[key];
            });
            const aktif = form.querySelector('[name="is_active"]');
            if (aktif) aktif.checked = d.active === '1';
            buka();
        });
    });

    document.querySelectorAll('.form-hapus-ekskul').forEach(function (f) {
        f.addEventListener('submit', function (event) {
            if (!window.confirm('Hapus unit ekstrakurikuler ini?')) event.preventDefault();
        });
    });

    document.querySelectorAll('.toggle-ekskul').forEach(function (button) {
        button.addEventListener('click', function () {
            fetch(button.dataset.url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrf, 'Accept': 'application/json' },
                body: '{}'
            })
            .then(function (r) { return r.json(); })
            .then(function (data) {
                if (!data.success) return;
                button.dataset.active = data.is_active ? '1' : '0';
                button.classList.toggle('bg-primary', data.is_active);
                button.classList.toggle('bg-switch-off', !data.is_active);
                const dot = button.querySelector('span');
                if (dot) dot.classList.toggle('translate-x-5', data.is_active);
            })
            .catch(function () {});
        });
    });
})();
</script>
@endpush
