{{-- resources/views/admin/publikasi/ekstrakurikuler/index.blade.php --}}
@extends('layouts.admin')

@section('title', 'Manajemen Kategori Ekstrakurikuler — Admin CMS')
@section('breadcrumb', 'Admin Panel / Publikasi & Kesiswaan / Ekstrakurikuler / Kategori Ekstrakurikuler')
@section('page-title', 'Manajemen Kategori Ekstrakurikuler')

@section('topbar-actions')
    <a
        href="{{ \Illuminate\Support\Facades\Route::has('admin.publikasi.ekstrakurikuler.data') ? route('admin.publikasi.ekstrakurikuler.data') : '#' }}"
        class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white border border-surface-alt text-primary hover:border-primary transition-colors"
    >
        <span class="font-semibold text-[13px] whitespace-nowrap">Kelola Data Ekskul ({{ $totalEkskul }})</span>
    </a>
    <a
        href="{{ route('admin.publikasi.ekstrakurikuler.index') }}"
        class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-primary text-background shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
    >
        <span class="font-bold text-[13px] tracking-[0.5px] whitespace-nowrap">Kelola Kategori ({{ $totalKategori }})</span>
    </a>
    <button
        type="button"
        id="btn-tambah-kategori"
        class="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-accent hover:bg-accent-hover transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
    >
        <span class="font-bold text-[13px] text-text-main whitespace-nowrap">+ Tambah Kategori</span>
    </button>
@endsection

@section('content')
    @php
        $iconSvgs = [
            'book' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M12 6.5C10.5 5 8.5 4.5 5 4.5v13c3.5 0 5.5.5 7 2 1.5-1.5 3.5-2 7-2v-13c-3.5 0-5.5.5-7 2Z"/><path d="M12 6.5v13"/></svg>',
            'dumbbell' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M3 9v6M6.5 6.5v11M17.5 6.5v11M21 9v6M6.5 12h11"/></svg>',
            'music' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M9 17V5l11-2v12"/><circle cx="6" cy="17" r="3"/><circle cx="17" cy="15" r="3"/></svg>',
            'camera' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/></svg>',
            'heart' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M20.5 5.5a5.2 5.2 0 0 0-7.4 0L12 6.6l-1.1-1.1a5.2 5.2 0 0 0-7.4 7.4L12 21l8.5-8.1a5.2 5.2 0 0 0 0-7.4Z"/></svg>',
        ];
    @endphp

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
    <section class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div class="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-6 py-5">
            <div>
                <p class="text-[13px] font-semibold text-primary-soft">Total Kategori</p>
                <p class="mt-1 font-bold text-[26px] leading-8 text-primary">{{ $totalKategori }}</p>
            </div>
            <span class="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-5 h-5"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            </span>
        </div>
        <div class="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-6 py-5">
            <div>
                <p class="text-[13px] font-semibold text-primary-soft">Total Unit Ekskul</p>
                <p class="mt-1 font-bold text-[26px] leading-8 text-primary">{{ $totalEkskul }}</p>
            </div>
            <span class="w-11 h-11 rounded-full bg-accent/15 text-accent-text flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-5 h-5"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/></svg>
            </span>
        </div>
        <div class="flex items-center justify-between rounded-[24px] bg-white border border-surface-alt px-6 py-5">
            <div>
                <p class="text-[13px] font-semibold text-primary-soft">Total Peserta Aktif</p>
                <p class="mt-1 font-bold text-[26px] leading-8 text-primary">{{ number_format($totalPeserta, 0, ',', '.') }}+</p>
            </div>
            <span class="w-11 h-11 rounded-full bg-surface-alt text-primary flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-5 h-5"><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2"/><path d="M16 5.5a3 3 0 0 1 0 5.5M18 14a6 6 0 0 1 3 5v1"/></svg>
            </span>
        </div>
    </section>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {{-- Daftar kategori --}}
        <section class="xl:col-span-2 rounded-[24px] bg-white border border-surface-alt overflow-hidden">
            <div class="flex flex-wrap items-center justify-between gap-4 px-6 pt-6 pb-5">
                <div>
                    <h2 class="font-bold text-[16px] text-primary">Daftar Kategori Ekstrakurikuler ({{ $totalKategori }} Kategori)</h2>
                    <p class="mt-1 text-[12px] text-text-secondary">Seret baris untuk mengubah urutan tombol filter pada halaman Aktivitas.</p>
                </div>
                <label class="flex items-center gap-2 h-10 w-[240px] px-4 rounded-full bg-background border border-surface-alt focus-within:border-primary transition-colors">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-4 h-4 text-primary-soft shrink-0"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                    <input
                        id="cari-kategori"
                        type="search"
                        value="{{ $search }}"
                        placeholder="Cari kategori..."
                        class="w-full bg-transparent text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                    >
                </label>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left min-w-[680px]">
                    <thead>
                        <tr class="bg-surface-alt/50 text-[11px] font-bold tracking-[0.6px] text-text-secondary">
                            <th class="px-6 py-3.5">URUTAN &amp; IKON</th>
                            <th class="px-4 py-3.5">NAMA &amp; DESKRIPSI KATEGORI</th>
                            <th class="px-4 py-3.5">JUMLAH EKSKUL</th>
                            <th class="px-4 py-3.5">STATUS</th>
                            <th class="px-6 py-3.5">AKSI</th>
                        </tr>
                    </thead>
                    <tbody id="daftar-kategori" class="divide-y divide-surface-alt">
                        @forelse ($kategoris as $index => $kategori)
                            <tr
                                class="kategori-row group hover:bg-background/70 transition-colors cursor-grab"
                                draggable="true"
                                data-id="{{ $kategori['id'] }}"
                                data-search="{{ strtolower($kategori['name'] . ' ' . $kategori['description']) }}"
                            >
                                <td class="px-6 py-4">
                                    <div class="flex items-center gap-3">
                                        <span class="drag-handle text-primary-soft/60" title="Seret untuk mengurutkan">
                                            <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><circle cx="9" cy="6" r="1.5"/><circle cx="15" cy="6" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="18" r="1.5"/><circle cx="15" cy="18" r="1.5"/></svg>
                                        </span>
                                        <span class="w-10 h-10 rounded-full bg-primary text-accent flex items-center justify-center shrink-0">
                                            {!! $iconSvgs[$kategori['icon_name']] ?? $iconSvgs['book'] !!}
                                        </span>
                                    </div>
                                </td>
                                <td class="px-4 py-4">
                                    <p class="font-bold text-[14px] text-primary">{{ $kategori['name'] }}</p>
                                    <p class="mt-1 text-[12px] leading-[18px] text-text-secondary max-w-[340px]">{{ $kategori['description'] }}</p>
                                </td>
                                <td class="px-4 py-4">
                                    <span class="inline-flex items-center rounded-full bg-surface-alt px-3 py-1.5 text-[12px] font-semibold text-primary">
                                        {{ $kategori['ekskul_count'] }} ekskul
                                    </span>
                                </td>
                                <td class="px-4 py-4">
                                    <button
                                        type="button"
                                        class="toggle-status relative w-11 h-6 rounded-full transition-colors {{ $kategori['is_active'] ? 'bg-primary' : 'bg-switch-off' }}"
                                        data-url="{{ route('admin.publikasi.ekstrakurikuler.kategori.toggle-status', $kategori['id']) }}"
                                        data-active="{{ $kategori['is_active'] ? '1' : '0' }}"
                                        aria-label="Ubah status kategori"
                                    >
                                        <span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-accent transition-transform {{ $kategori['is_active'] ? 'translate-x-5' : '' }}"></span>
                                    </button>
                                </td>
                                <td class="px-6 py-4">
                                    <div class="flex items-center gap-2">
                                        <a
                                            href="{{ route('admin.publikasi.ekstrakurikuler.index', ['edit' => $kategori['id']]) }}"
                                            class="w-8 h-8 rounded-full flex items-center justify-center text-primary hover:bg-surface-alt transition-colors"
                                            title="Edit kategori"
                                        >
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-4 h-4"><path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z"/><path d="m14 6 3 3"/></svg>
                                        </a>
                                        <form method="POST" action="{{ route('admin.publikasi.ekstrakurikuler.kategori.destroy', $kategori['id']) }}" class="form-hapus">
                                            @csrf
                                            @method('DELETE')
                                            <button type="submit" class="w-8 h-8 rounded-full flex items-center justify-center text-red-600 hover:bg-red-50 transition-colors" title="Hapus kategori">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="w-4 h-4"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg>
                                            </button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        @empty
                            <tr>
                                <td colspan="5" class="px-6 py-10 text-center text-[13px] text-text-secondary">Belum ada kategori.</td>
                            </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>

        {{-- Kolom kanan --}}
        <aside class="space-y-6">
            <section class="rounded-[24px] bg-white border border-surface-alt p-6">
                <div class="flex items-start justify-between gap-3">
                    <h2 class="font-bold text-[16px] text-primary">Edit Kategori Terpilih</h2>
                    @if ($kategoriEdit)
                        <span class="rounded-full bg-surface-alt px-3 py-1 text-[11px] font-bold text-primary">{{ $kategoriEdit['name'] }}</span>
                    @endif
                </div>

                @if ($kategoriEdit)
                    <form
                        method="POST"
                        action="{{ route('admin.publikasi.ekstrakurikuler.kategori.update', $kategoriEdit['id']) }}"
                        class="mt-5 space-y-4"
                    >
                        @csrf
                        @method('PUT')
                        <div>
                            <label class="block text-[12px] font-bold text-primary-soft mb-2" for="edit-nama">Nama Kategori</label>
                            <input
                                id="edit-nama"
                                name="name"
                                type="text"
                                maxlength="100"
                                required
                                value="{{ old('name', $kategoriEdit['name']) }}"
                                class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                            >
                        </div>

                        <div>
                            <span class="block text-[12px] font-bold text-primary-soft mb-2">Pilih Ikon Kategori</span>
                            <div class="flex flex-wrap gap-2">
                                @foreach ($icons as $key => $label)
                                    <label class="icon-pilihan relative cursor-pointer">
                                        <input type="radio" name="icon_name" value="{{ $key }}" class="peer sr-only" {{ old('icon_name', $kategoriEdit['icon_name']) === $key ? 'checked' : '' }}>
                                        <span class="w-10 h-10 rounded-full border border-surface-alt bg-background/60 text-primary-soft flex items-center justify-center peer-checked:bg-primary peer-checked:text-accent peer-checked:border-primary transition-colors">
                                            {!! $iconSvgs[$key] !!}
                                        </span>
                                    </label>
                                @endforeach
                            </div>
                        </div>

                        <div>
                            <label class="block text-[12px] font-bold text-primary-soft mb-2" for="edit-deskripsi">Deskripsi Singkat</label>
                            <textarea
                                id="edit-deskripsi"
                                name="description"
                                rows="3"
                                maxlength="255"
                                class="w-full rounded-[16px] bg-background/60 border border-surface-alt px-4 py-3 text-[13px] leading-5 text-primary focus:border-primary focus:outline-none"
                            >{{ old('description', $kategoriEdit['description']) }}</textarea>
                        </div>

                        <input type="hidden" name="sort_order" value="{{ $kategoriEdit['sort_order'] }}">

                        <label class="flex items-center gap-3 text-[12px] font-semibold text-text-secondary">
                            <input type="checkbox" name="is_active" value="1" class="w-4 h-4 accent-primary" {{ old('is_active', $kategoriEdit['is_active']) ? 'checked' : '' }}>
                            Kategori aktif ditampilkan pada filter publik
                        </label>

                        <button type="submit" class="w-full h-11 rounded-full bg-primary hover:bg-primary-hover transition-colors text-[13px] font-bold text-background">
                            Simpan Kategori
                        </button>
                    </form>
                @else
                    <p class="mt-5 rounded-[16px] bg-background px-4 py-4 text-[12px] leading-5 text-text-secondary">
                        Belum ada kategori. Tambahkan kategori baru melalui tombol <strong>Tambah Kategori</strong> untuk mulai mengeditnya di panel ini.
                    </p>
                @endif
            </section>

            <section class="rounded-[24px] bg-white border border-surface-alt p-6">
                <div class="flex items-start justify-between gap-3">
                    <div>
                        <h2 class="font-bold text-[16px] text-primary">Pratinjau Filter Aktivitas</h2>
                        <p class="mt-1 text-[12px] text-text-secondary">Section 01 · Aktivitas</p>
                    </div>
                    <span class="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-bold text-accent-text">Live Preview</span>
                </div>

                <div class="mt-5 rounded-[16px] bg-background border border-surface-alt p-4">
                    <p class="text-[11px] font-bold text-primary-soft">01 — Pilih Ekskul</p>
                    <h3 class="mt-1 font-bold text-[14px] text-primary">Kategori Ekstrakurikuler</h3>
                    <div class="mt-4 flex flex-wrap gap-2">
                        <span class="rounded-full bg-primary px-3 py-2 text-[11px] font-bold text-background">
                            Semua Kategori {{ $totalEkskul }}
                        </span>
                        @foreach ($filterPreview as $item)
                            <span class="rounded-full bg-white border border-surface-alt px-3 py-2 text-[11px] font-semibold text-primary">
                                {{ $item['name'] }} {{ $item['ekskul_count'] }}
                            </span>
                        @endforeach
                    </div>
                </div>
            </section>
        </aside>
    </div>

    @include('admin.publikasi.ekstrakurikuler.form', [
        'icons' => $icons,
        'iconSvgs' => $iconSvgs,
    ])
@endsection

@push('scripts')
<script>
(function () {
    const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
    const modal = document.getElementById('modal-tambah-kategori');
    const btnBuka = document.getElementById('btn-tambah-kategori');

    if (btnBuka && modal) {
        btnBuka.addEventListener('click', function () {
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            modal.querySelector('input[name="name"]')?.focus();
        });
        modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
            el.addEventListener('click', function () {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            });
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        });
    }

    const cari = document.getElementById('cari-kategori');
    if (cari) {
        cari.addEventListener('input', function () {
            const query = cari.value.trim().toLowerCase();
            document.querySelectorAll('#daftar-kategori .kategori-row').forEach(function (row) {
                row.style.display = (row.dataset.search || '').includes(query) ? '' : 'none';
            });
        });
    }

    document.querySelectorAll('.form-hapus').forEach(function (form) {
        form.addEventListener('submit', function (event) {
            if (!window.confirm('Hapus kategori ini?')) {
                event.preventDefault();
            }
        });
    });

    let dragged = null;
    const tbody = document.getElementById('daftar-kategori');
    if (tbody) {
        tbody.querySelectorAll('.kategori-row[draggable="true"]').forEach(function (row) {
            row.addEventListener('dragstart', function () {
                dragged = row;
                row.style.opacity = '0.4';
            });
            row.addEventListener('dragend', function () {
                row.style.opacity = '';
                dragged = null;
            });
            row.addEventListener('dragover', function (event) {
                if (!dragged || dragged === row) return;
                event.preventDefault();
                const box = row.getBoundingClientRect();
                const after = event.clientY > box.top + box.height / 2;
                tbody.insertBefore(dragged, after ? row.nextSibling : row);
            });
            row.addEventListener('drop', function (event) {
                event.preventDefault();
                const urutan = Array.from(tbody.querySelectorAll('.kategori-row[data-id]'))
                    .map(function (item) { return Number(item.dataset.id); });
                if (!urutan.length) return;
                fetch('{{ route('admin.publikasi.ekstrakurikuler.kategori.reorder') }}', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': csrf,
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({ urutan: urutan })
                }).then(function (response) { return response.json(); }).catch(function () {});
            });
        });
    }

    document.querySelectorAll('.toggle-status').forEach(function (button) {
        button.addEventListener('click', function () {
            const active = button.dataset.active === '1';
            fetch(button.dataset.url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrf,
                    'Accept': 'application/json'
                },
                body: '{}'
            })
            .then(function (response) { return response.json(); })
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
