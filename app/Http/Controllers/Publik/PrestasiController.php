<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\PengaturanSitus;
use App\Models\PrestasiSiswa;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PrestasiController extends Controller
{
    public function index(Request $request): InertiaResponse
    {
        $perPage = (int) PengaturanSitus::getValue('prestasi_per_page', 24);
        if (! in_array($perPage, [12, 24, 36], true)) {
            $perPage = 24;
        }

        $kabarMode = (string) PengaturanSitus::getValue('prestasi_kabar_mode', 'auto');
        $kabarAuto = PrestasiSiswa::where('is_visible', true)->count();
        $kabarManual = (int) PengaturanSitus::getValue('prestasi_kabar_manual', 0);

        $collageImage = (string) PengaturanSitus::getValue('prestasi_collage_image', '');

        $formatItem = fn (PrestasiSiswa $p) => [
            'id' => $p->id,
            'student_name' => $p->student_name,
            'student_class' => $p->student_class,
            'competition_name' => $p->competition_name,
            'organizer' => $p->organizer,
            'field_category' => $p->field_category,
            'level' => $p->level,
            'award_title' => $p->award_title,
            'year' => $p->achievement_date?->format('Y') ?? '-',
            'formatted_date' => $p->achievement_date?->translatedFormat('d M Y') ?? '-',
            'photo_url' => $p->photo_url
                ? (str_starts_with($p->photo_url, 'http') ? $p->photo_url : asset($p->photo_url))
                : null,
        ];

        $allVisible = PrestasiSiswa::where('is_visible', true)
            ->orderByDesc('is_featured')
            ->orderBy('featured_order')
            ->orderByDesc('achievement_date')
            ->orderByDesc('id')
            ->get();

        $visibleById = $allVisible->keyBy('id');

        $rawBands = json_decode((string) PengaturanSitus::getValue('prestasi_showcase_bands', '[]'), true);
        if (! is_array($rawBands)) {
            $rawBands = [];
        }

        $bands = collect($rawBands)->map(function ($band) use ($visibleById, $formatItem) {
            $posterIds = array_values(array_map('intval', $band['poster_ids'] ?? []));
            $posters = collect($posterIds)
                ->map(fn ($id) => $visibleById->get($id))
                ->filter()
                ->map($formatItem)
                ->values()
                ->all();

            return [
                'judul' => (string) ($band['judul'] ?? 'OSN'),
                'bidang' => (string) ($band['bidang'] ?? 'Olimpiade Sains Nasional'),
                'keterangan' => (string) ($band['keterangan'] ?? ''),
                'posters' => $posters,
            ];
        })->filter(fn ($b) => $b['judul'] !== '' || ! empty($b['posters']))->values()->all();

        // Fallback otomatis jika showcase bands belum diisi di admin
        if (empty($bands) && $allVisible->isNotEmpty()) {
            $featured = $allVisible->take(3)->map($formatItem)->values()->all();
            $bands = [
                [
                    'judul' => 'OSN & KSM',
                    'bidang' => 'Olimpiade Sains & Kompetisi Madrasah',
                    'keterangan' => 'Capaian siswa-siswi MTs Riyadlul Ulum pada ajang sains dan kompetisi madrasah tingkat nasional.',
                    'posters' => array_slice($featured, 0, 2),
                ],
                [
                    'judul' => 'Prestasi Unggulan',
                    'bidang' => 'Akademik, Teknologi & Keagamaan',
                    'keterangan' => 'Dedikasi peserta didik dalam mengharumkan nama madrasah di berbagai ajang bergengsi.',
                    'posters' => array_slice($featured, 2, 1) ?: array_slice($featured, 0, 1),
                ],
            ];
        }

        $wallPaginator = PrestasiSiswa::where('is_visible', true)
            ->orderByDesc('achievement_date')
            ->orderByDesc('id')
            ->paginate($perPage)
            ->withQueryString();

        $wall = [
            'data' => $wallPaginator->getCollection()->map($formatItem)->values()->all(),
            'total' => $wallPaginator->total(),
            'current_page' => $wallPaginator->currentPage(),
            'last_page' => $wallPaginator->lastPage(),
            'prev_page_url' => $wallPaginator->previousPageUrl(),
            'next_page_url' => $wallPaginator->nextPageUrl(),
        ];

        $heroPosters = $allVisible->take(15)->map($formatItem)->values()->all();

        return Inertia::render('Publik/Prestasi/Index', [
            'hero' => [
                'eyebrow' => (string) PengaturanSitus::getValue('prestasi_hero_eyebrow', 'Prestasi MTs RU'),
                'line1' => (string) PengaturanSitus::getValue('prestasi_hero_line1', 'Prestasi Siswa'),
                'line2' => (string) PengaturanSitus::getValue('prestasi_hero_line2', 'MTs Riyadlul Ulum'),
                'subtitle' => (string) PengaturanSitus::getValue('prestasi_hero_subtitle', 'Kumpulan prestasi akademik dan non-akademik siswa dalam berbagai kompetisi tingkat kota, provinsi, hingga nasional dan internasional.'),
                'kabar_value' => $kabarMode === 'auto' ? $kabarAuto : $kabarManual,
                'medali_osn' => (int) PengaturanSitus::getValue('prestasi_medali_osn', 4),
                'bidang_osn' => (int) PengaturanSitus::getValue('prestasi_bidang_osn', 2),
                'collage_mode' => (string) PengaturanSitus::getValue('prestasi_collage_mode', 'auto'),
                'collage_image_url' => $collageImage !== ''
                    ? (str_starts_with($collageImage, 'http') ? $collageImage : asset($collageImage))
                    : null,
            ],
            'heroPosters' => $heroPosters,
            'bands' => $bands,
            'wall' => $wall,
            'options' => [
                'lightbox' => (bool) PengaturanSitus::getValue('prestasi_lightbox', '1'),
                'hashtag' => (bool) PengaturanSitus::getValue('prestasi_hashtag', '1'),
            ],
        ]);
    }
}
