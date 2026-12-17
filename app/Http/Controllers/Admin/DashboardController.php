<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use App\Models\Ekstrakurikuler;
use App\Models\JalurPpdb;
use App\Models\LogLogin;
use App\Models\PrestasiSiswa;
use Illuminate\Http\Request;
use Illuminate\View\View;

class DashboardController extends Controller
{
    /**
     * Tampilkan halaman ringkasan dashboard admin CMS.
     */
    public function index(Request $request): View
    {
        $search = trim((string) $request->query('q', ''));

        $totalBeritaTerbit = Berita::where('status', 'published')->count();
        $beritaMingguIni = Berita::where('status', 'published')
            ->where('published_at', '>=', now()->subWeek())
            ->count();

        $totalEkstrakurikuler = Ekstrakurikuler::where('is_active', true)->count();
        $jumlahKategoriEkskul = Ekstrakurikuler::where('is_active', true)
            ->distinct('category_id')
            ->count('category_id');

        $totalPrestasi = PrestasiSiswa::count();

        $jalurPpdbAktif = JalurPpdb::where('is_open', true)
            ->latest('id')
            ->first()
            ?? JalurPpdb::latest('id')->first();

        $beritaTerbaru = Berita::query()
            ->when($search !== '', fn ($q) => $q->where('title', 'like', "%{$search}%"))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->take(4)
            ->get();

        $aktivitasTerakhir = LogLogin::with('pengguna')
            ->orderByDesc('created_at')
            ->take(3)
            ->get();

        return view('admin.dashboard', [
            'search' => $search,
            'totalBeritaTerbit' => $totalBeritaTerbit,
            'beritaMingguIni' => $beritaMingguIni,
            'totalEkstrakurikuler' => $totalEkstrakurikuler,
            'jumlahKategoriEkskul' => $jumlahKategoriEkskul,
            'totalPrestasi' => $totalPrestasi,
            'jalurPpdbAktif' => $jalurPpdbAktif,
            'beritaTerbaru' => $beritaTerbaru,
            'aktivitasTerakhir' => $aktivitasTerakhir,
        ]);
    }
}
