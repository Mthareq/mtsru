<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\EkstrakurikulerController;
use App\Http\Controllers\Admin\PrestasiSiswaController;
use App\Http\Controllers\Admin\HeroRunningTextController;
use App\Http\Controllers\Admin\PilarSambutanController;
use App\Http\Controllers\Admin\SebaranLulusanController;
use App\Http\Controllers\Admin\SejarahLinimasaController;
use App\Http\Controllers\Admin\StatistikController;
use App\Http\Controllers\Admin\TimKepemimpinanController;
use App\Http\Controllers\Admin\VisiMisiController;
use App\Http\Controllers\Admin\WidgetSosmedController;
use App\Http\Controllers\Auth\LoginController;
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

Route::get('/', function () {
    return view('welcome');
});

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

    Route::get('/publikasi/ekstrakurikuler', [EkstrakurikulerController::class, 'index'])->name('publikasi.ekstrakurikuler.index');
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
});
