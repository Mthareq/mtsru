# Product Requirements Document (PRD)
## Portal Website Publik & Sistem Manajemen Konten (Admin CMS) — MTs RU

| Atribut Dokumen | Detail |
| :--- | :--- |
| **Nama Produk** | Portal Web & Admin CMS MTs RU (Madrasah Tsanawiyah RU) |
| **Versi Dokumen** | 1.0 (Final Baseline) |
| **Tanggal** | Desember 2026 |
| **Stack Teknologi** | Laravel 11, Blade Template, Tailwind CSS, Alpine.js, MySQL 8.0+ |
| **Referensi Desain** | `DESIGN.md` (Warm Off-White `#F9F5F0`, Deep Forest Green `#1A290F` / `#344F1F`, Warm Amber `#F4991A`, Font: `Nunito Sans`) |

---

## 1. Ringkasan Eksekutif & Tujuan Produk
**Portal Web & Admin CMS MTs RU** adalah platform informasi digital terpadu yang berfungsi sebagai wajah resmi madrasah bagi calon peserta didik, orang tua/wali, alumni, dan masyarakat umum, sekaligus menyediakan panel kendali mandiri (*Content Management System*) bagi staf dan pengelola internal madrasah.

### Tujuan Utama
1. **Kemudahan Pengelolaan Mandiri:** Memungkinkan tata usaha, humas, pembina kesiswaan, dan panitia PPDB memperbarui informasi (berita, galeri, prestasi, jadwal & biaya PPDB) tanpa bantuan tim pengembang.
2. **Transparansi & Kredibilitas Institusi:** Menampilkan rekam jejak prestasi siswa, sebaran lulusan ke jenjang MA/SMA/SMK unggulan, serta informasi PPDB secara terstruktur dan mudah diakses.
3. **Kontrol Hak Akses Terukur:** Membagi wewenang pengelola berdasarkan peran (*Role-Based Access Control*) dan mengamankan akses portal menggunakan autentikasi dua langkah (2FA).

---

## 2. Pengguna & Matriks Hak Akses (RBAC)

| Peran (`role`) | Deskripsi Tugas | Hak Akses Modul CMS |
| :--- | :--- | :--- |
| **Super Admin** (`super_admin`) | Admin Utama / Kepala Tata Usaha / Wakil Kepala | Akses penuh ke seluruh 6 grup menu, manajemen akun admin, pengaturan identitas, footer, dan kebijakan keamanan. |
| **Editor Publikasi** (`editor_publikasi`) | Tim Humas & Publikasi Madrasah | Mengelola Artikel Berita, Album & Foto Galeri, serta kurasi Widget Media Sosial (Instagram) di Beranda. |
| **Operator PPDB** (`operator_ppdb`) | Panitia Penerimaan Peserta Didik Baru | Mengelola Panduan & Jalur PPDB (Jalur Tes & Prestasi), jadwal seleksi, syarat pendaftaran, materi tes, dan rincian biaya. |
| **Operator Kesiswaan** (`operator_kesiswaan`) | Staf Pembina Kesiswaan & Ekskul | Mengelola unit Ekstrakurikuler, kategori ekskul, arsip Prestasi Siswa, dan kurasi kartu *Hall of Fame*. |

---

## 3. Ruang Lingkup Fungsional — Portal Publik (`publik.*`)

### 3.1. Halaman Beranda (`/`)
* **Navigasi Atas (*Sticky Navbar*):** Logo MTs RU, menu utama (`Beranda`, `Tentang Kami`, `Berita & Galeri`, `Aktivitas & Prestasi`, `Panduan PPDB`), dropdown `Portal` (LMS / Sistem Akademik), dan tombol CTA utama `Info PPDB`.
* **Hero Banner & Running Text:** Judul utama dengan kata sorotan emas (`#F4991A`), deskripsi madrasah, tombol CTA ganda, 3 angka ringkasan cepat, dan bilah teks berjalan (*ticker*) pengumuman terkini.
* **Section 01 — Pilar Keunggulan:** 4 kartu keunggulan pendidikan dan karakter islami di MTs RU.
* **Section 02 — Sambutan Kepala Madrasah:** Foto profil, nama, jabatan, dan kutipan sambutan Kepala MTs RU (tersinkronisasi otomatis dari data pimpinan).
* **Section 03 — Madrasah dalam Angka:** 4 kartu statistik utama (Total Prestasi, Unit Ekstrakurikuler, Tingkat Kelulusan, Tahun Pengabdian) dengan dukungan hitung otomatis dari database.
* **Section 04 — Widget Media Sosial:** Grid 6 unggahan pilihan dari akun Instagram resmi MTs RU.

### 3.2. Halaman Tentang Kami (`/tentang-kami`)
* **Sticky Public Sidebar:** Navigasi loncatan seksi halaman dan tautan eksplorasi antarhalaman.
* **Visi & 8 Poin Misi Madrasah:** Tampilan terstruktur visi utama dan langkah-langkah misi MTs RU.
* **Sejarah & Linimasa:** Garis waktu perjalanan dan fase perkembangan madrasah dari tahun berdiri hingga sekarang.
* **Data Sebaran Lulusan:** Pemilih angkatan tahun ajaran, visualisasi distribusi tujuan kelulusan (`Negeri`, `Swasta`, `Luar Negeri`, `Lainnya`), serta daftar sekolah/madrasah aliyah tujuan terbanyak.
* **Tim Kepemimpinan:** Kartu profil Kepala Madrasah dan jajaran Wakil Kepala Madrasah.

### 3.3. Halaman Berita & Galeri (`/berita` & `/berita/{slug}`)
* **Daftar Artikel Berita:** Kartu berita dengan pencarian judul, filter kategori, dan paginasi.
* **Halaman Detail Berita:** Konten artikel lengkap, metadata penulis & tanggal terbit, serta galeri foto dokumentasi yang tertaut langsung ke berita tersebut.
* **Galeri Kegiatan:** Kumpulan album foto kegiatan madrasah dengan fitur *lightbox* pratinjau foto.

### 3.4. Halaman Aktivitas & Prestasi (`/aktivitas-prestasi` & `/aktivitas-prestasi/prestasi`)
* **Direktori Ekstrakurikuler:** Pengelompokan 28+ unit ekstrakurikuler ke dalam 5 kategori lengkap dengan jadwal latihan, lokasi, dan pembina.
* **Halaman Khusus Prestasi Siswa (`/aktivitas-prestasi/prestasi`):**
  * **Banner Rekap Medali:** Ringkasan total prestasi (`1.741+`), tingkat Internasional, Nasional, dan Provinsi/Kota.
  * **Hall of Fame (`3×2` Grid):** 6 kartu visual siswa berprestasi pilihan dengan foto dokumentasi, lencana medali emas (`#F4991A`), tingkat kejuaraan (`#344F1F`), bidang lomba, dan nama penyelenggara.
  * **Direktori Lengkap Arsip Prestasi:** Tabel interaktif yang dapat dicari berdasarkan nama siswa/lomba serta disaring berdasarkan tingkat (`Internasional`, `Nasional`, `Provinsi`, `Kota`) dan bidang (`Akademik`, `Olahraga`, `Seni & Budaya`, `Teknologi`, `Keagamaan`).

### 3.5. Halaman Panduan PPDB (`/ppdb`)
* **Pemilih Jalur Pendaftaran:** Tab interaktif untuk berpindah antara **Jalur Tes** dan **Jalur Prestasi** pada Tahun Pelajaran aktif.
* **4 Kartu Ringkasan Utama:** Periode pendaftaran, jadwal tes seleksi, tanggal pengumuman, dan biaya pendaftaran.
* **Dokumen Panduan:** Tombol unduh brosur PDF resmi, pratinjau *Flipbook*, dan tautan langsung menuju portal pendaftaran online (`https://ppdb.mtsru.sch.id`).
* **Rincian Informasi:** Linimasa 7 tahap jadwal seleksi, daftar syarat pendaftaran, 6 langkah alur pendaftaran, tabel kisi-kisi materi tes, serta rincian komponen biaya pendidikan & aturan daftar ulang.

---

## 4. Ruang Lingkup Fungsional — Admin CMS Dashboard (`/admin/*`)

Setiap halaman editor CMS menggunakan tata letak **2-Column App Shell** (*Fixed Sidebar* `270px` di kiri + *Fluid Workspace* di kanan) dan pola **Asymmetric Split (62% Form Editor : 38% Live Preview & Opsi Pengaturan)**.

### 4.1. Grup 1 — Dashboard & Ringkasan (`/admin`)
* 4 kartu KPI ringkasan konten aktif (Berita Terbit, Album Galeri, Unit Ekstrakurikuler, Total Prestasi), pintasan aksi cepat, dan log pembaruan terakhir.

### 4.2. Grup 2 — Halaman Beranda (`/admin/beranda/*`)
1. **Hero & Running Text:** Editor judul utama, sorotan kata berwarna emas, gambar latar hero, CTA, dan pengelola daftar *running text* (tambah, urutkan, aktif/nonaktif) dengan *Live Preview*.
2. **Statistik & Dalam Angka:** Pengelola 4 kartu statistik utama dan 3 angka cepat Hero, dilengkapi sakelar sinkronisasi otomatis dari tabel `prestasi_siswa` dan `ekstrakurikuler`.
3. **Pilar & Sambutan:** Editor 4 kartu pilar keunggulan (ikon, judul, deskripsi) dan pratinjau kartu sambutan Kepala Madrasah.
4. **Widget Media Sosial:** Kurasi 6 slot unggahan Instagram (unggah *thumbnail*, *caption*, dan tautan URL postingan).

### 4.3. Grup 3 — Profil & Kelembagaan (`/admin/kelembagaan/*`)
1. **Visi & Misi Madrasah:** Editor teks visi utama dan daftar 8 poin misi dengan fitur *drag-and-drop* pengurutan.
2. **Sejarah & Linimasa:** Pengelola titik tahun dan fase perkembangan sejarah MTs RU.
3. **Data Sebaran Lulusan:** Pengelola data per angkatan tahun ajaran dan daftar MA/SMA/SMK tujuan beserta jumlah siswa diterima.
4. **Tim Kepemimpinan:** Pengelola profil pimpinan madrasah; menandai `is_principal = 1` otomatis menyinkronkan profil Kepala Madrasah ke halaman Beranda.

### 4.4. Grup 4 — Publikasi & Kesiswaan (`/admin/publikasi/*`)
1. **Berita & Galeri:**
   * Manajemen artikel berita (status: `published`, `draft`, `scheduled`).
   * Manajemen album galeri & **Form Unggah Banyak Foto (`/admin/publikasi/galeri/unggah-foto`)**: *Dropzone* seret-lepas hingga 30 foto sekaligus (`JPG`, `PNG`, `WEBP`), pengurutan kartu antrean, pemilih sampul utama (`★ Sampul Album`), editor *caption* per foto, pemilih/pembuat album tujuan, penautan opsional ke artikel berita (`news_id`), serta sakelar kompresi otomatis ke format WebP.
2. **Ekstrakurikuler:** Pengelola 5 kategori ekskul dan 28+ unit ekstrakurikuler (pembina, jadwal, lokasi, jumlah anggota, foto).
3. **Prestasi Siswa:**
   * **Tampilan & Sorotan Prestasi:** Editor *Section 02* halaman Aktivitas & Prestasi, kurasi 6 kartu *Hall of Fame* (`drag-and-drop`), dan pengaturan filter publik dengan *Live Preview*.
   * **Arsip Data Prestasi:** Tabel penuh data prestasi siswa dengan fitur tambah/edit/hapus, pencarian, dan filter multi-kriteria.

### 4.5. Grup 5 — Penerimaan Peserta Didik Baru (`/admin/ppdb/*`)
Terdiri dari 4 sub-modul terintegrasi untuk **Jalur Tes** dan **Jalur Prestasi**:
1. **Panduan & Jalur PPDB:** Pengaturan tahun ajaran aktif, status buka/tutup pendaftaran, unggah PDF brosur, tautan *flipbook*, dan URL portal PPDB.
2. **Jadwal & Linimasa:** Editor 4 kotak ringkasan gelap dan 7 tahapan jadwal seleksi.
3. **Syarat & Materi Tes:** Editor daftar centang syarat pendaftaran, ketentuan tes, 6 langkah alur daftar, dan tabel kisi-kisi materi ujian.
4. **Biaya & Daftar Ulang:** Editor tabel komponen rincian biaya dan ketentuan daftar ulang.

### 4.6. Grup 6 — Pengaturan (`/admin/pengaturan/*`)
1. **Identitas & Kontak Sekolah:** Pengaturan nama madrasah (`MTs RU`), NPSN, alamat lengkap, nomor telepon TU, WhatsApp informasi PPDB, logo emblem, dan teks hak cipta *footer*.
2. **Tautan Navigasi Eksternal:** Pengaturan tombol CTA *navbar*, item dropdown `Portal`, dan tautan eksternal pada *footer*.
3. **Manajemen Akun Admin & Hak Akses:** Daftar akun pengelola CMS, ringkasan matriks wewenang peran, pemantauan log aktivitas login, reset kata sandi, serta kebijakan keamanan portal (wajib 2FA, pembatasan domain email institusi, dan durasi *auto-logout*).

---

## 5. Arsitektur Database (MySQL — 27 Tabel Bahasa Indonesia)
Database `cms_mts_ru` menggunakan *charset* `utf8mb4_unicode_ci` dan terdiri dari 27 tabel relasional:
* **Autentikasi & Pengaturan (4 Tabel):** `pengguna`, `log_login`, `pengaturan_situs`, `tautan_navigasi`
* **Halaman Beranda (5 Tabel):** `bagian_halaman`, `teks_berjalan`, `statistik_madrasah`, `pilar_keunggulan`, `postingan_instagram`
* **Profil & Kelembagaan (5 Tabel):** `misi_madrasah`, `sejarah_linimasa`, `angkatan_lulusan`, `sebaran_lulusan`, `tim_kepemimpinan`
* **Publikasi & Kesiswaan (6 Tabel):** `berita`, `album_galeri`, `foto_galeri`, `kategori_ekstrakurikuler`, `ekstrakurikuler`, `prestasi_siswa`
* **Penerimaan Peserta Didik Baru (7 Tabel):** `jalur_ppdb`, `kartu_ringkasan_ppdb`, `jadwal_ppdb`, `daftar_ketentuan_ppdb`, `alur_pendaftaran_ppdb`, `materi_tes_ppdb`, `rincian_biaya_ppdb`

---

## 6. Spesifikasi Non-Fungsional & Standar Antarmuka (`DESIGN.md`)
1. **Identitas Visual & Tipografi:**
   * Jenis huruf tunggal **Nunito Sans** (`400`, `600`, `700`, `800`) dengan `tabular-nums` pada seluruh angka statistik, tanggal, dan nominal biaya.
   * Palet warna konsisten: `#F9F5F0` (latar utama), `#1A290F`–`#283D17` (sidebar & footer), `#344F1F` (warna merek utama), `#F4991A` (aksen sorotan & medali), `#F2EAD3` (permukaan sekunder), dan `#FFFFFF` dengan border `#E5DEC9` (kartu konten).
2. **Performa & Optimasi Media:**
   * Kompresi gambar unggahan secara otomatis ke format **WebP** untuk menjaga kecepatan muat halaman galeri dan berita.
   * *Indexing* database pada kolom pencarian utama (`slug`, `level`, `field_category`, `is_featured`, `sort_order`) untuk memastikan waktu respons kueri kurang dari 100 ms pada arsip prestasi ribuan baris.
3. **Keamanan Aplikasi:**
   * Proteksi CSRF pada seluruh formulir Laravel, validasi tipe MIME file unggahan (`JPG`, `PNG`, `WEBP`, `PDF`), enkripsi kata sandi menggunakan `bcrypt`/`Argon2id`, serta pencatatan IP dan perangkat pada setiap aktivitas login admin.