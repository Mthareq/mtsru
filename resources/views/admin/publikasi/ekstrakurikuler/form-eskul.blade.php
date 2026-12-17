{{-- resources/views/admin/publikasi/ekstrakurikuler/form-eskul.blade.php --}}
{{-- Form pop-up untuk menambah / mengedit unit ekstrakurikuler --}}
@php
    $kategoris = $kategoris ?? [];
@endphp

<div
    id="modal-ekskul"
    class="hidden fixed inset-0 z-50 items-center justify-center p-4"
    role="dialog"
    aria-modal="true"
    aria-labelledby="judul-form-ekskul"
>
    <div class="absolute inset-0 bg-text-main/50" data-close-modal></div>

    <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-white border border-surface-alt shadow-xl">
        <div class="sticky top-0 z-10 flex items-center justify-between gap-3 px-6 py-5 bg-white border-b border-surface-alt">
            <div>
                <h2 id="judul-form-ekskul" class="font-bold text-[16px] text-primary">Tambah Ekskul Baru</h2>
                <p class="mt-1 text-[12px] text-text-secondary">Data unit ekstrakurikuler akan tampil pada direktori admin dan filter publik.</p>
            </div>
            <button type="button" data-close-modal class="w-9 h-9 rounded-full flex items-center justify-center text-primary-soft hover:bg-surface-alt transition-colors" aria-label="Tutup">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path d="m6 6 12 12M18 6 6 18"/></svg>
            </button>
        </div>

        <form
            id="form-ekskul"
            method="POST"
            action="{{ route('admin.publikasi.ekstrakurikuler.data.store') }}"
            enctype="multipart/form-data"
            class="px-6 py-6"
        >
            @csrf
            <input type="hidden" name="_method" id="form-ekskul-method" value="POST">

            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div class="md:col-span-2">
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="ekskul-nama">Nama Ekstrakurikuler</label>
                    <input
                        id="ekskul-nama"
                        name="name"
                        type="text"
                        maxlength="150"
                        required
                        value="{{ old('name') }}"
                        placeholder="Contoh: Paskibra"
                        class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                    >
                </div>

                <div class="md:col-span-2">
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="ekskul-tagline">Tagline / Deskripsi Singkat</label>
                    <input
                        id="ekskul-tagline"
                        name="tagline"
                        type="text"
                        maxlength="180"
                        value="{{ old('tagline') }}"
                        placeholder="Contoh: Pasukan Pengibar Bendera"
                        class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                    >
                </div>

                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="ekskul-kategori">Kategori</label>
                    <select
                        id="ekskul-kategori"
                        name="category_id"
                        required
                        class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                    >
                        @forelse ($kategoris as $kategori)
                            <option value="{{ $kategori['id'] }}" {{ old('category_id') == $kategori['id'] ? 'selected' : '' }}>
                                {{ $kategori['name'] }}
                            </option>
                        @empty
                            <option value="" disabled>Silakan tambah kategori terlebih dahulu</option>
                        @endforelse
                    </select>
                </div>

                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="ekskul-pembina">Pembina</label>
                    <input
                        id="ekskul-pembina"
                        name="advisor_name"
                        type="text"
                        maxlength="150"
                        required
                        value="{{ old('advisor_name') }}"
                        placeholder="Nama pembina"
                        class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                    >
                </div>

                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="ekskul-jadwal">Jadwal</label>
                    <input
                        id="ekskul-jadwal"
                        name="schedule_time"
                        type="text"
                        maxlength="120"
                        required
                        value="{{ old('schedule_time') }}"
                        placeholder="Contoh: Jumat, 14.00 - 16.00 WIB"
                        class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                    >
                </div>

                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="ekskul-tempat">Tempat</label>
                    <input
                        id="ekskul-tempat"
                        name="venue"
                        type="text"
                        maxlength="120"
                        required
                        value="{{ old('venue') }}"
                        placeholder="Contoh: Lapangan Utama"
                        class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                    >
                </div>

                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="ekskul-anggota">Jumlah Anggota</label>
                    <input
                        id="ekskul-anggota"
                        name="member_count"
                        type="number"
                        min="0"
                        required
                        value="{{ old('member_count', 0) }}"
                        class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary focus:outline-none"
                    >
                </div>

                <div class="md:col-span-2">
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="ekskul-thumbnail">Foto / Thumbnail</label>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                            id="ekskul-thumbnail"
                            name="thumbnail_url"
                            type="text"
                            maxlength="500"
                            value="{{ old('thumbnail_url') }}"
                            placeholder="Atau isi path gambar, mis. images/admin/ekskul/foto.png"
                            class="w-full h-[46px] px-4 rounded-[24px] bg-background/60 border border-surface-alt focus:border-primary text-[13px] text-primary placeholder:text-primary-soft/60 focus:outline-none"
                        >
                        <div class="w-full h-[46px] px-2 rounded-[24px] bg-background/60 border border-surface-alt flex items-center gap-3">
                            <label
                                for="ekskul-thumbnail-file"
                                class="shrink-0 h-8 px-4 rounded-full bg-primary hover:bg-primary-hover transition-colors text-[12px] font-bold text-background flex items-center cursor-pointer"
                            >
                                Pilih File
                            </label>
                            <input
                                id="ekskul-thumbnail-file"
                                name="thumbnail_file"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                class="sr-only"
                            >
                            <span id="nama-file-ekskul" class="min-w-0 truncate text-[12px] text-text-secondary">Belum ada file dipilih</span>
                        </div>
                    </div>
                    <p class="mt-2 text-[11px] text-text-secondary">Unggah file atau isi path. File yang diunggah menggantikan path yang diisi.</p>
                </div>
            </div>

            <label class="mt-5 flex items-center gap-3 text-[12px] font-semibold text-text-secondary">
                <input type="checkbox" name="is_active" value="1" class="w-4 h-4 accent-primary" {{ old('is_active', '1') ? 'checked' : '' }}>
                Aktifkan unit ekstrakurikuler ini
            </label>

            <div class="mt-6 flex items-center justify-end gap-3">
                <button type="button" data-close-modal class="h-10 px-5 rounded-full border border-surface-alt text-[13px] font-bold text-text-secondary hover:bg-background transition-colors">
                    Batal
                </button>
                <button id="tombol-simpan-ekskul" type="submit" class="h-10 px-6 rounded-full bg-primary hover:bg-primary-hover transition-colors text-[13px] font-bold text-background">
                    Simpan Ekskul
                </button>
            </div>
        </form>
    </div>
</div>
