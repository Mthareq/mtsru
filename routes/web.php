<?php

use App\Http\Controllers\Admin\BeritaController;
use App\Http\Controllers\Admin\BiayaDaftarUlangController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\EkstrakurikulerController;
use App\Http\Controllers\Admin\GaleriController;
use App\Http\Controllers\Admin\PrestasiSiswaController;
use App\Http\Controllers\Admin\HeroRunningTextController;
use App\Http\Controllers\Admin\IdentitasKontakController;
use App\Http\Controllers\Admin\JadwalLinimasaController;
use App\Http\Controllers\Admin\ManajemenAkunController;
use App\Http\Controllers\Admin\PanduanJalurController;
use App\Http\Controllers\Admin\PilarSambutanController;
use App\Http\Controllers\Admin\SebaranLulusanController;
use App\Http\Controllers\Admin\SejarahLinimasaController;
use App\Http\Controllers\Admin\StatistikController;
use App\Http\Controllers\Admin\SyaratMateriController;
use App\Http\Controllers\Admin\TautanEksternalController;
use App\Http\Controllers\Admin\TimKepemimpinanController;
use App\Http\Controllers\Admin\VisiMisiController;
use App\Http\Controllers\Admin\WidgetSosmedController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Publik\BerandaController;
use App\Http\Controllers\Publik\BeritaController as PublikBeritaController;
use App\Http\Controllers\Publik\EkstrakurikulerController as PublikEkstrakurikulerController;
use App\Http\Controllers\Publik\PpdbController;
use App\Http\Controllers\Publik\PrestasiController as PublikPrestasiController;
use App\Http\Controllers\Publik\TentangKamiController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/', [BerandaController::class, 'index'])->name('beranda');
Route::get('/ppdb', [PpdbController::class, 'index'])->name('ppdb');
Route::get('/tentang-kami', [TentangKamiController::class, 'index'])->name('tentang-kami');
Route::get('/berita', [PublikBeritaController::class, 'index'])->name('berita');
Route::get('/berita/{slug}', [PublikBeritaController::class, 'show'])->name('berita.detail');
Route::get('/ekstrakurikuler', [PublikEkstrakurikulerController::class, 'index'])->name('ekstrakurikuler');
Route::get('/prestasi', [PublikPrestasiController::class, 'index'])->name('prestasi');

Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
Route::post('/login', [LoginController::class, 'login'])->name('login.attempt');
Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

Route::middleware('auth:admin')->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/beranda/hero', [HeroRunningTextController::class, 'edit'])->name('beranda.hero');
    Route::put('/beranda/hero', [HeroRunningTextController::class, 'update'])->name('beranda.hero.update');
    Route::get('/beranda/statistik', [StatistikController::class, 'edit'])->name('beranda.statistik');
    Route::put('/beranda/statistik', [StatistikController::class, 'update'])->name('beranda.statistik.update');
    Route::get('/beranda/pilar', [PilarSambutanController::class, 'edit'])->name('beranda.pilar');
    Route::put('/beranda/pilar', [PilarSambutanController::class, 'update'])->name('beranda.pilar.update');
    Route::get('/beranda/sosmed', [WidgetSosmedController::class, 'edit'])->name('beranda.sosmed');
    Route::put('/beranda/sosmed', [WidgetSosmedController::class, 'update'])->name('beranda.sosmed.update');

    Route::get('/kelembagaan/visi-misi', [VisiMisiController::class, 'edit'])->name('kelembagaan.visi-misi');
    Route::put('/kelembagaan/visi-misi', [VisiMisiController::class, 'update'])->name('kelembagaan.visi-misi.update');
    Route::get('/kelembagaan/sejarah', [SejarahLinimasaController::class, 'edit'])->name('kelembagaan.sejarah');
    Route::put('/kelembagaan/sejarah', [SejarahLinimasaController::class, 'update'])->name('kelembagaan.sejarah.update');
    Route::get('/kelembagaan/sebaran', [SebaranLulusanController::class, 'edit'])->name('kelembagaan.sebaran');
    Route::put('/kelembagaan/sebaran', [SebaranLulusanController::class, 'update'])->name('kelembagaan.sebaran.update');
    Route::get('/kelembagaan/kepemimpinan', [TimKepemimpinanController::class, 'edit'])->name('kelembagaan.kepemimpinan');
    Route::put('/kelembagaan/kepemimpinan', [TimKepemimpinanController::class, 'update'])->name('kelembagaan.kepemimpinan.update');

    Route::get('/publikasi/berita', [BeritaController::class, 'index'])->name('publikasi.berita.index');
    Route::get('/publikasi/berita/buat', [BeritaController::class, 'create'])->name('publikasi.berita.create');
    Route::post('/publikasi/berita', [BeritaController::class, 'store'])->name('publikasi.berita.store');
    Route::get('/publikasi/berita/{berita}/edit', [BeritaController::class, 'edit'])->name('publikasi.berita.edit');
    Route::put('/publikasi/berita/{berita}', [BeritaController::class, 'update'])->name('publikasi.berita.update');
    Route::delete('/publikasi/berita/{berita}', [BeritaController::class, 'destroy'])->name('publikasi.berita.destroy');

    Route::get('/publikasi/galeri', [GaleriController::class, 'index'])->name('publikasi.galeri.index');
    Route::get('/publikasi/galeri/unggah', [GaleriController::class, 'upload'])->name('publikasi.galeri.upload');
    Route::post('/publikasi/galeri/unggah', [GaleriController::class, 'storeUpload'])->name('publikasi.galeri.store');
    Route::post('/publikasi/galeri/{album}/publik', [GaleriController::class, 'togglePublish'])->name('publikasi.galeri.toggle-publish');
    Route::delete('/publikasi/galeri/{album}', [GaleriController::class, 'destroy'])->name('publikasi.galeri.destroy');

    Route::get('/publikasi/ekstrakurikuler', [EkstrakurikulerController::class, 'index'])->name('publikasi.ekstrakurikuler.index');
    Route::post('/publikasi/ekstrakurikuler/hero-banner', [EkstrakurikulerController::class, 'updateHeroBanner'])->name('publikasi.ekstrakurikuler.hero-banner');
    Route::post('/publikasi/ekstrakurikuler/kategori/urutan', [EkstrakurikulerController::class, 'reorder'])->name('publikasi.ekstrakurikuler.kategori.reorder');
    Route::post('/publikasi/ekstrakurikuler/kategori', [EkstrakurikulerController::class, 'store'])->name('publikasi.ekstrakurikuler.kategori.store');
    Route::put('/publikasi/ekstrakurikuler/kategori/{kategori}', [EkstrakurikulerController::class, 'update'])->name('publikasi.ekstrakurikuler.kategori.update');
    Route::post('/publikasi/ekstrakurikuler/kategori/{kategori}/status', [EkstrakurikulerController::class, 'toggleStatus'])->name('publikasi.ekstrakurikuler.kategori.toggle-status');
    Route::delete('/publikasi/ekstrakurikuler/kategori/{kategori}', [EkstrakurikulerController::class, 'destroy'])->name('publikasi.ekstrakurikuler.kategori.destroy');

    Route::get('/publikasi/ekstrakurikuler/data', [EkstrakurikulerController::class, 'data'])->name('publikasi.ekstrakurikuler.data');
    Route::post('/publikasi/ekstrakurikuler/data', [EkstrakurikulerController::class, 'storeEkskul'])->name('publikasi.ekstrakurikuler.data.store');
    Route::put('/publikasi/ekstrakurikuler/data/{ekskul}', [EkstrakurikulerController::class, 'updateEkskul'])->name('publikasi.ekstrakurikuler.data.update');
    Route::delete('/publikasi/ekstrakurikuler/data/{ekskul}', [EkstrakurikulerController::class, 'destroyEkskul'])->name('publikasi.ekstrakurikuler.data.destroy');
    Route::post('/publikasi/ekstrakurikuler/data/{ekskul}/status', [EkstrakurikulerController::class, 'toggleEkskul'])->name('publikasi.ekstrakurikuler.data.toggle-status');

    Route::get('/publikasi/prestasi', [PrestasiSiswaController::class, 'tampilan'])->name('publikasi.prestasi.index');
    Route::put('/publikasi/prestasi', [PrestasiSiswaController::class, 'update'])->name('publikasi.prestasi.update');
    Route::get('/publikasi/prestasi/arsip', [PrestasiSiswaController::class, 'arsip'])->name('publikasi.prestasi.arsip');
    Route::post('/publikasi/prestasi/poster', [PrestasiSiswaController::class, 'storePoster'])->name('publikasi.prestasi.poster.store');
    Route::put('/publikasi/prestasi/poster/{poster}', [PrestasiSiswaController::class, 'updatePoster'])->name('publikasi.prestasi.poster.update');
    Route::delete('/publikasi/prestasi/poster/{poster}', [PrestasiSiswaController::class, 'destroyPoster'])->name('publikasi.prestasi.poster.destroy');
    Route::post('/publikasi/prestasi/poster/{poster}/tampil', [PrestasiSiswaController::class, 'togglePoster'])->name('publikasi.prestasi.poster.toggle');

    Route::get('/ppdb/panduan', [PanduanJalurController::class, 'edit'])->name('ppdb.panduan');
    Route::put('/ppdb/panduan', [PanduanJalurController::class, 'update'])->name('ppdb.panduan.update');
    Route::get('/ppdb/jadwal', [JadwalLinimasaController::class, 'edit'])->name('ppdb.jadwal');
    Route::put('/ppdb/jadwal', [JadwalLinimasaController::class, 'update'])->name('ppdb.jadwal.update');
    Route::get('/ppdb/syarat', [SyaratMateriController::class, 'editSyarat'])->name('ppdb.syarat');
    Route::get('/ppdb/materi', [SyaratMateriController::class, 'editMateri'])->name('ppdb.materi');
    Route::put('/ppdb/syarat-materi', [SyaratMateriController::class, 'update'])->name('ppdb.syarat-materi.update');
    Route::get('/ppdb/biaya', [BiayaDaftarUlangController::class, 'edit'])->name('ppdb.biaya');
    Route::put('/ppdb/biaya', [BiayaDaftarUlangController::class, 'update'])->name('ppdb.biaya.update');

    Route::get('/pengaturan/identitas', [IdentitasKontakController::class, 'edit'])->name('pengaturan.identitas');
    Route::put('/pengaturan/identitas', [IdentitasKontakController::class, 'update'])->name('pengaturan.identitas.update');

    Route::get('/pengaturan/tautan', [TautanEksternalController::class, 'edit'])->name('pengaturan.tautan');
    Route::put('/pengaturan/tautan', [TautanEksternalController::class, 'update'])->name('pengaturan.tautan.update');

    Route::get('/pengaturan/akun', [ManajemenAkunController::class, 'index'])->name('pengaturan.akun');
    Route::post('/pengaturan/akun', [ManajemenAkunController::class, 'store'])->name('pengaturan.akun.store');
    Route::put('/pengaturan/akun/{pengguna}', [ManajemenAkunController::class, 'update'])->name('pengaturan.akun.update');
    Route::post('/pengaturan/akun/{pengguna}/status', [ManajemenAkunController::class, 'toggleStatus'])->name('pengaturan.akun.toggle-status');
    Route::post('/pengaturan/akun/{pengguna}/reset-password', [ManajemenAkunController::class, 'resetPassword'])->name('pengaturan.akun.reset-password');
    Route::delete('/pengaturan/akun/{pengguna}', [ManajemenAkunController::class, 'destroy'])->name('pengaturan.akun.destroy');
    Route::put('/pengaturan/akun/keamanan/simpan', [ManajemenAkunController::class, 'updateSecurity'])->name('pengaturan.akun.security');
});
