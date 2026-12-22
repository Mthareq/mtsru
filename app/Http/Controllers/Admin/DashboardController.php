<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use App\Models\Ekstrakurikuler;
use App\Models\JalurPpdb;
use App\Models\LogLogin;
use App\Models\PrestasiSiswa;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class DashboardController extends Controller
{
    /**
     * Tampilkan halaman ringkasan dashboard admin CMS.
     */
    public function index(Request $request): InertiaResponse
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
            ->get()
            ->map(function ($berita) {
                $tanggal = $berita->published_at ?? $berita->created_at;
                $cover = $berita->cover_image;

                return [
                    'id' => $berita->id,
                    'title' => $berita->title,
                    'slug' => $berita->slug,
                    'status' => $berita->status,
                    'formatted_date' => $tanggal ? $tanggal->translatedFormat('d M Y') : '-',
                    'cover_image_url' => $cover
                        ? (str_starts_with($cover, 'http') ? $cover : asset($cover))
                        : null,
                ];
            });

        $aktivitasTerakhir = LogLogin::with('pengguna')
            ->orderByDesc('created_at')
            ->take(3)
            ->get()
            ->map(fn ($log) => [
                'id' => $log->id,
                'user_name' => $log->pengguna->name ?? 'Admin',
                'status' => $log->status,
                'time_ago' => $log->created_at ? $log->created_at->diffForHumans() : '-',
            ]);

        return Inertia::render('Admin/Dashboard', [
            'search' => $search,
            'totalBeritaTerbit' => $totalBeritaTerbit,
            'beritaMingguIni' => $beritaMingguIni,
            'totalEkstrakurikuler' => $totalEkstrakurikuler,
            'jumlahKategoriEkskul' => $jumlahKategoriEkskul,
            'totalPrestasi' => $totalPrestasi,
            'jalurPpdbAktif' => $jalurPpdbAktif?->only('id', 'academic_year', 'tab_title', 'is_open'),
            'beritaTerbaru' => $beritaTerbaru,
            'aktivitasTerakhir' => $aktivitasTerakhir,
        ]);
    }
}
