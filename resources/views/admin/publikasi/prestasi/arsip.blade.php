{{-- resources/views/admin/publikasi/prestasi/arsip.blade.php --}}
@extends('layouts.admin')

@section('title', 'Arsip Prestasi Siswa — Admin CMS')
@section('breadcrumb', 'Admin Panel / Publikasi & Kesiswaan / Prestasi Siswa / Arsip Tabel Prestasi')
@section('page-title', 'Arsip Data Prestasi')

@section('topbar-actions')
    <button type="button" id="btn-tambah-poster" class="inline-flex items-center h-10 px-4 rounded-full bg-accent hover:bg-accent-hover transition-colors">
        <span class="font-bold text-[13px] text-text-main whitespace-nowrap">+ Tambah Poster Prestasi</span>
    </button>
    <a href="{{ route('admin.publikasi.prestasi.arsip') }}" class="inline-flex items-center h-10 px-4 rounded-full bg-primary text-background font-bold text-[13px] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        <span class="whitespace-nowrap">Arsip Tabel Prestasi</span>
    </a>
    <a href="{{ route('admin.publikasi.prestasi.index') }}" class="inline-flex items-center h-10 px-4 rounded-full bg-white border border-surface-alt text-[13px] font-semibold text-primary hover:border-primary transition-colors">
        <span class="whitespace-nowrap">Halaman Prestasi Siswa</span>
    </a>
@endsection

@section('content')
    @if (session('success'))
        <div class="mb-6 rounded-2xl border border-primary/20 bg-primary/10 px-5 py-3 text-[13px] font-semibold text-primary">{{ session('success') }}</div>
    @endif
    @if (session('error') || ($errors ?? null)?->any())
        <div class="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-[13px] font-semibold text-red-700">{{ session('error') ?? ($errors ?? null)?->first() }}</div>
    @endif

    <section class="rounded-[24px] bg-white border border-surface-alt overflow-hidden">
        <div class="flex flex-wrap items-center justify-between gap-3 px-6 py-5 border-b border-surface-alt">
            <div>
                <h2 class="font-bold text-[16px] text-primary">Arsip Data Prestasi ({{ $totalPoster }})</h2>
                <p class="mt-1 text-[12px] text-text-secondary">Kelola seluruh poster prestasi siswa.</p>
            </div>
            <form method="GET" action="{{ route('admin.publikasi.prestasi.arsip') }}" class="flex flex-wrap items-center gap-2">
                <input type="search" name="q" value="{{ $search }}" placeholder="Cari siswa / lomba..." class="h-10 w-[220px] px-4 rounded-full bg-background border border-surface-alt text-[12px] text-primary focus:outline-none">
                <select name="bidang" class="h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none">
                    <option value="">Semua Bidang</option>
                    @foreach ($bidangs as $item)
                        <option value="{{ $item }}" {{ $bidangFilter === $item ? 'selected' : '' }}>{{ $item }}</option>
                    @endforeach
                </select>
                <select name="tingkat" class="h-10 px-3 rounded-full bg-white border border-surface-alt text-[12px] text-primary focus:outline-none">
                    <option value="">Semua Tingkat</option>
                    @foreach ($tingkats as $item)
                        <option value="{{ $item }}" {{ $tingkatFilter === $item ? 'selected' : '' }}>{{ $item }}</option>
                    @endforeach
                </select>
                <button type="submit" class="h-10 px-4 rounded-full border border-surface-alt text-[12px] font-bold text-primary hover:border-primary transition-colors">Cari</button>
            </form>
        </div>

        <div class="overflow-x-auto">
            <table class="w-full text-left min-w-[900px]">
                <thead>
                    <tr class="bg-surface-alt/50 text-[11px] font-bold tracking-[0.6px] text-text-secondary">
                        <th class="px-6 py-3.5">SISWA / TIM</th>
                        <th class="px-4 py-3.5">KOMPETISI</th>
                        <th class="px-4 py-3.5">BIDANG</th>
                        <th class="px-4 py-3.5">TINGKAT</th>
                        <th class="px-4 py-3.5">PENGHARGAAN</th>
                        <th class="px-4 py-3.5">TANGGAL</th>
                        <th class="px-6 py-3.5">TAMPIL &amp; AKSI</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-surface-alt">
                    @forelse ($posters as $poster)
                        <tr class="hover:bg-background/70 transition-colors">
                            <td class="px-6 py-4">
                                <p class="text-[13px] font-bold text-primary">{{ $poster->student_name }}</p>
                                <p class="text-[11px] text-text-secondary">{{ $poster->student_class }}</p>
                            </td>
                            <td class="px-4 py-4">
                                <p class="text-[12px] text-primary">{{ $poster->competition_name }}</p>
                                <p class="text-[11px] text-text-secondary">{{ $poster->organizer }}</p>
                            </td>
                            <td class="px-4 py-4"><span class="rounded-full bg-surface-alt px-3 py-1 text-[11px] font-semibold text-primary">{{ $poster->field_category }}</span></td>
                            <td class="px-4 py-4 text-[12px] text-primary">{{ $poster->level }}</td>
                            <td class="px-4 py-4 text-[12px] text-primary">{{ $poster->award_title }}</td>
                            <td class="px-4 py-4 text-[12px] text-primary">{{ $poster->achievement_date?->format('d M Y') }}</td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-2">
                                    <button type="button" class="toggle-poster relative w-11 h-6 rounded-full transition-colors shrink-0 {{ $poster->is_visible ? 'bg-primary' : 'bg-switch-off' }}" data-url="{{ route('admin.publikasi.prestasi.poster.toggle', $poster->id) }}" data-active="{{ $poster->is_visible ? '1' : '0' }}" aria-label="Ubah tampilan poster">
                                        <span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-accent transition-transform {{ $poster->is_visible ? 'translate-x-5' : '' }}"></span>
                                    </button>
                                    <button type="button" class="btn-edit-poster w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt transition-colors" data-id="{{ $poster->id }}" data-student="{{ $poster->student_name }}" data-class="{{ $poster->student_class }}" data-competition="{{ $poster->competition_name }}" data-organizer="{{ $poster->organizer }}" data-field="{{ $poster->field_category }}" data-level="{{ $poster->level }}" data-award="{{ $poster->award_title }}" data-date="{{ $poster->achievement_date?->format('Y-m-d') }}" data-photo="{{ $poster->photo_url }}" data-featured="{{ $poster->is_featured ? '1' : '0' }}" data-visible="{{ $poster->is_visible ? '1' : '0' }}" data-order="{{ $poster->featured_order }}">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-4 h-4"><path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z"/><path d="m14 6 3 3"/></svg>
                                    </button>
                                    <form method="POST" action="{{ route('admin.publikasi.prestasi.poster.destroy', $poster->id) }}" class="form-hapus-poster">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="w-8 h-8 rounded-full flex items-center justify-center text-red-600 hover:bg-red-50 transition-colors">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-4 h-4"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="7" class="px-6 py-10 text-center text-[13px] text-text-secondary">Belum ada data prestasi.</td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 px-6 py-5 border-t border-surface-alt">
            <p class="text-[12px] text-text-secondary">Menampilkan {{ $posters->count() }} dari {{ $posters->total() }} prestasi</p>
            <nav class="flex items-center gap-1.5">
                @if ($posters->onFirstPage())
                    <span class="w-8 h-8 rounded-full flex items-center justify-center text-primary-soft/40">‹</span>
                @else
                    <a href="{{ $posters->previousPageUrl() }}" class="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt">‹</a>
                @endif
                @for ($hal = 1; $hal <= $posters->lastPage(); $hal++)
                    <a href="{{ $posters->url($hal) }}" class="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold {{ $hal === $posters->currentPage() ? 'bg-primary text-background' : 'text-primary hover:bg-surface-alt' }}">{{ $hal }}</a>
                @endfor
                @if ($posters->hasMorePages())
                    <a href="{{ $posters->nextPageUrl() }}" class="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt">›</a>
                @else
                    <span class="w-8 h-8 rounded-full flex items-center justify-center text-primary-soft/40">›</span>
                @endif
            </nav>
        </div>
    </section>

    @include('admin.publikasi.prestasi.form-poster', ['bidangPilihan' => $bidangPilihan, 'tingkatPilihan' => $tingkatPilihan])
@endsection

@push('scripts')
<script>
(function () {
    const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
    const modal = document.getElementById('modal-poster');
    const form = document.getElementById('form-poster');
    const methodInput = document.getElementById('form-poster-method');
    const judul = document.getElementById('judul-form-poster');
    const tombolSimpan = document.getElementById('tombol-simpan-poster');
    const posterFile = document.getElementById('poster-file');
    const posterFileLabel = document.getElementById('nama-poster-file');
    const updateUrl = '{{ route('admin.publikasi.prestasi.poster.update', ['poster' => '__ID__']) }}';

    function tutup() { modal?.classList.add('hidden'); modal?.classList.remove('flex'); }
    function buka() { modal?.classList.remove('hidden'); modal?.classList.add('flex'); }

    posterFile?.addEventListener('change', function () {
        posterFileLabel.textContent = posterFile.files && posterFile.files.length ? posterFile.files[0].name : 'Belum ada file dipilih';
    });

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

    document.querySelectorAll('.btn-edit-poster').forEach(function (button) {
        button.addEventListener('click', function () {
            const d = button.dataset;
            form.action = updateUrl.replace('__ID__', d.id);
            methodInput.value = 'PUT';
            judul.textContent = 'Edit Poster Prestasi';
            tombolSimpan.textContent = 'Simpan Perubahan';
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
            if (posterFile) posterFile.value = '';
            if (posterFileLabel) posterFileLabel.textContent = 'Belum ada file dipilih';
            buka();
        });
    });

    document.querySelectorAll('.form-hapus-poster').forEach(function (f) {
        f.addEventListener('submit', function (event) {
            if (!window.confirm('Hapus poster prestasi ini?')) event.preventDefault();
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
                if (dot) dot.classList.toggle('translate-x-5', data.is_visible);
            }).catch(function () {});
        });
    });
})();
</script>
@endpush
