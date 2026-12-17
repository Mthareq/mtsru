{{-- resources/views/admin/publikasi/prestasi/form-poster.blade.php --}}
@php
    $bidangPilihan = $bidangPilihan ?? [];
    $tingkatPilihan = $tingkatPilihan ?? [];
@endphp

<div id="modal-poster" class="hidden fixed inset-0 z-50 items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="judul-form-poster">
    <div class="absolute inset-0 bg-text-main/50" data-close-modal></div>

    <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-white border border-surface-alt shadow-xl">
        <div class="sticky top-0 z-10 flex items-center justify-between gap-3 px-6 py-5 bg-white border-b border-surface-alt">
            <div>
                <h2 id="judul-form-poster" class="font-bold text-[16px] text-primary">Tambah Poster Prestasi</h2>
                <p class="mt-1 text-[12px] text-text-secondary">Poster akan muncul pada dinding prestasi halaman publik.</p>
            </div>
            <button type="button" data-close-modal class="w-9 h-9 rounded-full flex items-center justify-center text-primary-soft hover:bg-surface-alt transition-colors" aria-label="Tutup">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="w-5 h-5"><path d="m6 6 12 12M18 6 6 18"/></svg>
            </button>
        </div>

        <form id="form-poster" method="POST" action="{{ route('admin.publikasi.prestasi.poster.store') }}" enctype="multipart/form-data" class="px-6 py-6">
            @csrf
            <input type="hidden" name="_method" id="form-poster-method" value="POST">

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-nama">Nama Siswa / Tim</label>
                    <input id="poster-nama" name="student_name" type="text" maxlength="180" required class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                </div>
                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-kelas">Kelas</label>
                    <input id="poster-kelas" name="student_class" type="text" maxlength="60" required class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                </div>
                <div class="sm:col-span-2">
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-lomba">Nama Kompetisi</label>
                    <input id="poster-lomba" name="competition_name" type="text" maxlength="255" required class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                </div>
                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-penyelenggara">Penyelenggara</label>
                    <input id="poster-penyelenggara" name="organizer" type="text" maxlength="200" required class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                </div>
                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-bidang">Bidang</label>
                    <select id="poster-bidang" name="field_category" required class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                        @foreach ($bidangPilihan as $item)
                            <option value="{{ $item }}">{{ $item }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-tingkat">Tingkat</label>
                    <select id="poster-tingkat" name="level" required class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                        @foreach ($tingkatPilihan as $item)
                            <option value="{{ $item }}">{{ $item }}</option>
                        @endforeach
                    </select>
                </div>
                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-penghargaan">Penghargaan</label>
                    <input id="poster-penghargaan" name="award_title" type="text" maxlength="120" required class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                </div>
                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-tanggal">Tanggal Diraih</label>
                    <input id="poster-tanggal" name="achievement_date" type="date" required class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                </div>
                <div>
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-urutan">Urutan Sorotan</label>
                    <input id="poster-urutan" name="featured_order" type="number" min="0" value="0" class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                </div>
                <div class="sm:col-span-2">
                    <label class="block text-[12px] font-bold text-primary-soft mb-2" for="poster-foto">Foto Poster</label>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input id="poster-foto" name="photo_url" type="text" maxlength="500" placeholder="Path gambar" class="w-full h-[44px] px-4 rounded-[22px] bg-background/60 border border-surface-alt text-[13px] text-primary focus:border-primary focus:outline-none">
                        <div class="w-full h-[44px] px-2 rounded-[22px] bg-background/60 border border-surface-alt flex items-center gap-3">
                            <label for="poster-file" class="shrink-0 h-8 px-4 rounded-full bg-primary text-[12px] font-bold text-background flex items-center cursor-pointer">Pilih File</label>
                            <input id="poster-file" name="photo_file" type="file" accept="image/jpeg,image/png,image/webp" class="sr-only">
                            <span id="nama-poster-file" class="text-[12px] text-text-secondary truncate">Belum ada file dipilih</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="mt-5 flex flex-wrap gap-6">
                <label class="flex items-center gap-2 text-[12px] font-semibold text-text-secondary">
                    <input type="checkbox" name="is_featured" value="1" class="w-4 h-4 accent-primary"> Masuk sorotan utama
                </label>
                <label class="flex items-center gap-2 text-[12px] font-semibold text-text-secondary">
                    <input type="checkbox" name="is_visible" value="1" class="w-4 h-4 accent-primary"> Tampil di dinding publik
                </label>
            </div>

            <div class="mt-6 flex items-center justify-end gap-3">
                <button type="button" data-close-modal class="h-10 px-5 rounded-full border border-surface-alt text-[13px] font-bold text-text-secondary hover:bg-background transition-colors">Batal</button>
                <button id="tombol-simpan-poster" type="submit" class="h-10 px-6 rounded-full bg-primary hover:bg-primary-hover transition-colors text-[13px] font-bold text-background">Simpan Poster</button>
            </div>
        </form>
    </div>
</div>
