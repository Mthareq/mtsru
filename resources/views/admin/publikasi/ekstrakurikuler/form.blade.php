{{-- resources/views/admin/publikasi/ekstrakurikuler/form.blade.php --}}
{{-- Form pop-up untuk menambah kategori ekstrakurikuler --}}
@php
    $icons = $icons ?? [];
    $iconSvgs = $iconSvgs ?? [];
@endphp

<div
    id="modal-tambah-kategori"
    class="hidden fixed inset-0 z-50 items-center justify-center p-4"
    role="dialog"
    aria-modal="true"
    aria-labelledby="judul-tambah-kategori"
>
    <div class="absolute inset-0 bg-text-main/50" data-close-modal></div>

    <div class="relative w-full max-w-lg rounded-[24px] bg-white border border-surface-alt shadow-xl overflow-hidden">
        <div class="flex items-center justify-between px-6 py-5 border-b border-surface-alt">
            <div>
                <h2 id="judul-tambah-kategori" class="font-bold text-[16px] text-primary">Tambah Kategori</h2>
                <p class="mt-1 text-[12px] text-text-secondary">Kategori baru akan muncul sebagai tombol filter pada halaman Aktivitas.</p>
            </div>
            <button type="button" data-close-modal class="w-9 h-9 rounded-full flex items-center justify-center text-primary-soft hover:bg-surface-alt transition-colors" aria-label="Tutup">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path d="m6 6 12 12M18 6 6 18"/></svg>
            </button>
        </div>

        <form method="POST" action="{{ route('admin.publikasi.ekstrakurikuler.kategori.store') }}" class="px-6 py-6 space-y-5">
            @csrf

            <div>
                <label class="block text-[12px] font-bold text-primary-soft mb-2" for="tambah-nama">Nama Kategori</label>
                <input
                    id="tambah-nama"
                    name="name"
                    type="text"
                    maxlength="100"
                    required
                    value="{{ old('name') }}"
                    placeholder="Contoh: Olahraga"
                    class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                >
            </div>

            <div>
                <span class="block text-[12px] font-bold text-primary-soft mb-2">Pilih Ikon Kategori</span>
                <div class="flex flex-wrap gap-2">
                    @foreach ($icons as $key => $label)
                        <label class="relative cursor-pointer" title="{{ $label }}">
                            <input type="radio" name="icon_name" value="{{ $key }}" class="peer sr-only" {{ old('icon_name', 'book') === $key ? 'checked' : '' }} required>
                            <span class="w-10 h-10 rounded-full border border-surface-alt bg-background/60 text-primary-soft flex items-center justify-center peer-checked:bg-primary peer-checked:text-accent peer-checked:border-primary transition-colors">
                                {!! $iconSvgs[$key] ?? '' !!}
                            </span>
                        </label>
                    @endforeach
                </div>
            </div>

            <div>
                <label class="block text-[12px] font-bold text-primary-soft mb-2" for="tambah-deskripsi">Deskripsi Singkat</label>
                <textarea
                    id="tambah-deskripsi"
                    name="description"
                    rows="3"
                    maxlength="255"
                    placeholder="Tulis deskripsi singkat kategori..."
                    class="w-full rounded-[16px] bg-background/60 border border-surface-alt px-4 py-3 text-[13px] leading-5 text-primary placeholder:text-primary-soft/60 focus:border-primary focus:outline-none"
                >{{ old('description') }}</textarea>
            </div>

            <label class="flex items-center gap-3 text-[12px] font-semibold text-text-secondary">
                <input type="checkbox" name="is_active" value="1" class="w-4 h-4 accent-primary" {{ old('is_active', '1') ? 'checked' : '' }}>
                Aktifkan kategori pada filter publik
            </label>

            <div class="flex items-center justify-end gap-3 pt-2">
                <button type="button" data-close-modal class="h-10 px-5 rounded-full border border-surface-alt text-[13px] font-bold text-text-secondary hover:bg-background transition-colors">
                    Batal
                </button>
                <button type="submit" class="h-10 px-6 rounded-full bg-primary hover:bg-primary-hover transition-colors text-[13px] font-bold text-background">
                    Simpan Kategori
                </button>
            </div>
        </form>
    </div>
</div>
