# Sistem Desain Website Sekolah (Design System)

Dokumen ini berisi panduan lengkap standar visual, tipografi, tata letak, dan komponen antarmuka (UI) untuk pengembangan website sekolah modern. Desain ini mengadaptasi struktur informasi dan alur naratif dari **SMP Labschool Jakarta** (`smplabschooljakarta.sch.id`) dengan identitas visual hangat, organik, namun tetap berwibawa dan berstandar akademik tinggi.

## 1. Identitas Visual & Palet Warna

Palet warna dirancang untuk memberikan kesan **terpercaya, alamiah, bersemangat, dan nyaman dibaca** (ramah mata untuk membaca artikel panjang maupun dokumen informasi penerimaan siswa baru).

### Warna Utama & Permukaan (Color Tokens)

| Token Nama | Kode Hex | Peran & Penggunaan Utama | 
| ----- | ----- | ----- | 
| `--color-primary` | `#344F1F` | **Deep Forest Green.** Warna merek utama. Digunakan untuk *Navbar* (atau aksen header), *Footer*, judul utama, tombol aksi sekunder, latar belakang *section* statistik ("Dalam Angka"), dan elemen identitas sekolah. | 
| `--color-accent` | `#F4991A` | **Vibrant Marigold / Amber.** Warna aksen dan *Call-to-Action* (CTA). Digunakan untuk tombol utama ("Daftar PSB", "Kenali Sekolah Kami"), *badge* status aktif, *highlight* angka penting, dan indikator garis/nomor urut bagian (`01`, `03`, dst.). | 
| `--color-surface-alt` | `#F2EAD3` | **Warm Parchment / Sand.** Warna latar belakang sekunder untuk membedakan antar *section* tanpa menggunakan garis batas keras, serta untuk latar kartu (*cards*), kotak kutipan kepala sekolah, dan widget papan informasi. | 
| `--color-background` | `#F9F5F0` | **Soft Alabaster / Ivory.** Warna latar belakang kanvas utama halaman (*body background*). Memberikan kontras yang lembut dan nyaman dibanding putih murni (`#FFFFFF`). | 

### Warna Netral & Semantik Pendukung

Untuk memastikan keterbacaan (*accessibility* standar WCAG AA/AAA), gunakan turunan warna berikut untuk teks dan status:

* **Teks Utama (`--text-primary`):** `#1E2916` (Hijau sangat gelap / hampir hitam agar selaras dengan `#344F1F`).

* **Teks Sekunder / Deskripsi (`--text-secondary`):** `#4F5D45` (Abu-abu kehijauan untuk subjudul, tanggal berita, dan keterangan).

* **Putih Bersih (`--color-white`):** `#FFFFFF` (Digunakan untuk teks di atas `#344F1F` atau permukaan kartu yang menonjol di atas `#F9F5F0`).

* **Garis Batas Halus (`--border-subtle`):** `rgba(52, 79, 31, 0.15)` (Garis pemisah tipis bernuansa hijau).

## 2. Tipografi (Typography)

Seluruh antarmuka menggunakan keluarga font **Nunito Sans** karena sifatnya yang geometris, humanis, ramah, namun memiliki keterbacaan sangat tinggi pada ukuran kecil maupun besar.

### Deklarasi Font Stack

```
font-family: 'Nunito Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;

```

### Skala & Hierarki Tipografi

| Peran Tipografi | Ukuran (Desktop / Mobile) | Ketebalan (Weight) | Line Height | Letter Spacing | Penggunaan | 
| ----- | ----- | ----- | ----- | ----- | ----- | 
| **Hero Title (H1)** | `48px` / `32px` | ExtraBold (`800`) | `1.15` | `-0.02em` | Tagline utama di bagian Hero (*"Belajar, Berkarya, Berprestasi."*) | 
| **Section Title (H2)** | `36px` / `26px` | Bold (`700`) | `1.25` | `-0.01em` | Judul bagian (*"Visi Kami"*, *"Sebaran Lulusan"*, *"Papan Informasi"*) | 
| **Card / Sub Title (H3)** | `22px` / `18px` | Bold (`700`) | `1.35` | `0` | Judul kartu berita, judul pedoman PSB, nama Kepala Sekolah | 
| **Section Label / Kicker** | `13px` / `12px` | ExtraBold (`800`) | `1.4` | `0.08em` | Penomoran bagian (`01 VISI KAMI`, `04 SEBARAN LULUSAN`), huruf kapital (*uppercase*) | 
| **Body Lead** | `18px` / `16px` | Regular (`400`) | `1.6` | `0` | Paragraf pembuka di bawah judul *section* | 
| **Body Regular** | `16px` / `15px` | Regular (`400`) | `1.65` | `0` | Teks artikel berita, deskripsi program unggulan | 
| **Caption / Meta** | `13px` / `12px` | SemiBold (`600`) | `1.4` | `0.02em` | Tanggal publikasi, kategori berita, label akreditasi | 
| **Data / Stat Counter** | `44px` / `34px` | Black (`900`) | `1.1` | `-0.02em` | Angka statistik besar (`670+`, `55,2%`, `317+`) | 

## 3. Tata Letak & Struktur Halaman (Referensi SMP Labschool Jakarta)

Mengadaptasi struktur website `smplabschooljakarta.sch.id`, tata letak menggunakan pendekatan **Editorial & Terstruktur** dengan lebar kontainer maksimal **`1200px`** (`padding` horizontal `24px` pada desktop dan `16px` pada mobile).

### Urutan Bagian (Section Flow)

1. **Top Navigation Bar (Sticky)**

   * Latar `#F9F5F0` dengan efek *backdrop-blur* dan border bawah tipis.

   * Kiri: Logo Sekolah + Nama Sekolah (`#344F1F`).

   * Tengah: Menu navigasi (*Beranda, PSB, Tentang \[Dropdown\], Berita, Aktivitas & Prestasi \[Dropdown\]*).

   * Kanan: Tombol Portal Siswa / SPP (Outline `#344F1F`) dan Tombol **PSB / Daftar** (Solid `#F4991A` dengan teks `#1E2916` atau `#FFFFFF` *Bold*).

2. **Hero Section & Quick Stats Strip**

   * Latar `#F9F5F0` dengan ilustrasi/foto aktivitas siswa di sisi kanan atau sebagai *background overlay* lembut.

   * *Badge* lokasi/identitas kecil di atas H1 (latar `#F2EAD3`, teks `#344F1F`).

   * Dua tombol CTA berdampingan: Utama (`#F4991A`) dan Sekunder (`#344F1F`).

   * **Quick Stats & Akreditasi Strip:** Kartu melayang atau baris pembatas dengan latar `#F2EAD3` yang menampilkan ringkasan (`670+ Siswa Aktif`, `50+ Prestasi`, `25+ Ekstrakurikuler`) serta lencana *Akreditasi A, ISO 9001:2015, Sekolah Adiwiyata*.

3. **Sambutan Kepala Sekolah & Pilar Visi (`01 Visi Kami`)**

   * Layout 2 Kolom: Kiri berisi foto profil Kepala Sekolah dalam bingkai bersudut melengkung (`border-radius: 16px`) dengan aksen blok `#344F1F`; Kanan berisi narasi Visi & 4 Pilar Utama (*Potensi Tanpa Batas, Iklim Belajar Kondusif, Iman & Takwa, Berwawasan Global*) dalam *grid* 2x2 berlatar `#F2EAD3`.

4. **Sekolah Dalam Angka (`03 Dalam Angka`)**

   * Menggunakan latar blok penuh **`#344F1F`** untuk menciptakan kontras visual yang kuat di tengah halaman.

   * Menampilkan 4 kolom angka statistik utama berwarna **`#F4991A`** dengan keterangan berwarna `#F9F5F0`.

5. **Sebaran Lulusan & Rekam Jejak (`04 Sebaran Lulusan`)**

   * Latar kembali ke `#F9F5F0`.

   * Menampilkan sorotan persentase utama (`55,2%`) dalam kartu `#F2EAD3`, disandingkan dengan daftar peringkat (*progress bar* horizontal berwarna `#344F1F` dan `#F4991A`) sekolah tujuan lulusan.

6. **Papan Informasi, Agenda PSB & Berita Terbaru (`06 Papan Informasi`)**

   * **Sub-bagian Agenda & Pedoman PSB:** Kartu dengan latar `#F2EAD3` untuk *Agenda Terdekat* (dilengkapi badge status *SELESAI* atau *DIBUKA* berwarna `#F4991A`) dan 2 kartu *Pedoman PSB (Jalur Tes & Jalur Prestasi)* dengan tombol aksi *"Baca Panduan Flipbook"*.

   * **Grid Berita Terbaru:** *Grid* 3 kolom untuk artikel berita sekolah. Setiap kartu memiliki gambar rasio `16:9`, label kategori, judul 2 baris (*line-clamp*), ringkasan singkat, dan tautan *"Lihat Berita →"*.

7. **Sorotan Sekolah & Ekstrakurikuler (`07 Sorotan Sekolah`)**

   * *Grid* asimetris (*Bento Grid*) untuk *Prestasi Sekolah*, *Immersion Program*, serta *tag cloud* atau daftar kartu kegiatan unggulan (*SALAM, LALINJU, LABS CARE, LABS SCOUT*, dll.) menggunakan kombinasi warna `#344F1F` dan `#F2EAD3`.

8. **Social Media Feed & Footer**

   * Galeri mini 6 kotak feed Instagram sekolah di atas footer.

   * **Footer Utama:** Latar penuh **`#344F1F`** dengan teks `#F9F5F0` dan aksen tautan `#F4991A`. Terbagi menjadi 4 kolom: Identitas & Visi Singkat, Menu Utama, Kontak & Jam Operasional, serta Legalitas (NPSN, Akreditasi, Hak Cipta).

## 4. Spesifikasi Komponen UI

### A. Tombol (Buttons)

* **Border Radius:** `8px` (modern, ramah, tidak terlalu kaku namun tetap formal).

* **Padding:** `12px 24px` (Regular), `8px 16px` (Small).

* **Primary Button:**

  * Latar: `#F4991A` | Teks: `#1E2916` (Bold `700`) — *Catatan: Teks gelap di atas `#F4991A` memberikan rasio kontras lebih dari 7:1 (AAA).*

  * Hover: Latar menggelap menjadi `#DC840C`, sedikit elevasi (`translateY(-1px)`).

* **Secondary Button:**

  * Latar: `#344F1F` | Teks: `#F9F5F0` (Bold `700`).

  * Hover: Latar `#263B16`.

* **Outline Button:**

  * Latar: `transparent` | Border: `1.5px solid #344F1F` | Teks: `#344F1F`.

  * Hover: Latar `#F2EAD3`.

### B. Kartu (Cards)

* **Surface Card (Berita / Artikel):**

  * Latar: `#FFFFFF` atau `#F2EAD3` (tergantung kontras section).

  * Border: `1px solid rgba(52, 79, 31, 0.12)`.

  * Border Radius: `16px`.

  * Shadow: `0 4px 20px rgba(52, 79, 31, 0.05)`.

  * Hover Effect: Border berubah menjadi `#F4991A` dan bayangan sedikit menguat.

### C. Badges & Tags

* **Status Badge (Contoh: "Tahun Ajaran 2027/2028" atau "Jalur Prestasi"):**

  * Latar: `rgba(244, 153, 26, 0.18)`

  * Teks: `#9A5B00` atau `#344F1F` (ExtraBold `800`, ukuran `12px`)

  * Border Radius: `9999px` (*Pill shape*).

## 5. Implementasi Token CSS (Siap Pakai)

Berikut adalah variabel CSS dasar yang dapat langsung disalin ke dalam proyek frontend (Vanilla CSS, Tailwind config, maupun React/Next.js):

```
@import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:ital,opsz,wght@0,6..12,400;0,6..12,600;0,6..12,700;0,6..12,800;0,6..12,900;1,6..12,400&display=swap');

:root {
  /* Core Palette */
  --color-primary: #344F1F;
  --color-accent: #F4991A;
  --color-surface-alt: #F2EAD3;
  --color-background: #F9F5F0;

  /* Extended & Semantic Tokens */
  --color-primary-dark: #253915;
  --color-accent-hover: #DF860B;
  --color-white: #FFFFFF;
  --text-main: #1E2916;
  --text-muted: #526148;
  --border-color: rgba(52, 79, 31, 0.15);

  /* Typography */
  --font-sans: 'Nunito Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;

  /* Radius & Shadows */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 9999px;
  --shadow-card: 0 6px 24px rgba(52, 79, 31, 0.06);
}

body {
  background-color: var(--color-background);
  color: var(--text-main);
  font-family: var(--font-sans);
  margin: 0;
  padding: 0;
  -webkit-font-smoothing: antialiased;
}

```