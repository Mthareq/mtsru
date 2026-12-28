<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\KategoriEkstrakurikuler;
use App\Models\PengaturanSitus;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class EkstrakurikulerController extends Controller
{
    public function index(): InertiaResponse
    {
        $heroSection = BagianHalaman::where('page_slug', 'ekstrakurikuler')
            ->where('section_code', 'hero')
            ->first();

        $heroBanner = $heroSection->banner_image ?? 'images/admin/hero/lobby-default.png';
        $heroImagesJson = PengaturanSitus::getValue('ekskul_hero_images');
        $heroImagePaths = $heroImagesJson ? json_decode($heroImagesJson, true) : null;
        if (! is_array($heroImagePaths) || empty($heroImagePaths)) {
            $heroImagePaths = [$heroBanner];
        }
        $heroImageUrls = collect($heroImagePaths)
            ->filter(fn ($p) => is_string($p) && trim($p) !== '')
            ->values()
            ->map(fn ($p) => asset($p))
            ->all();

        $categories = KategoriEkstrakurikuler::where('is_active', true)
            ->with([
                'ekstrakurikulers' => fn ($q) => $q->where('is_active', true)->orderBy('id'),
            ])
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(function (KategoriEkstrakurikuler $kat) {
                $items = $kat->ekstrakurikulers->map(function ($item) {
                    $thumb = $item->thumbnail_url;

                    return [
                        'id' => $item->id,
                        'name' => $item->name,
                        'tagline' => $item->tagline,
                        'advisor_name' => $item->advisor_name,
                        'advisor_photo_url' => $item->advisor_photo_url
                            ? (str_starts_with($item->advisor_photo_url, 'http')
                                ? $item->advisor_photo_url
                                : asset($item->advisor_photo_url))
                            : '',
                        'about_text' => $item->about_text ?? '',
                        'benefits' => is_array($item->benefits) ? array_values($item->benefits) : [],
                        'whatsapp_url' => $item->whatsapp_url ?? '',
                        'schedule_time' => $item->schedule_time,
                        'venue' => $item->venue,
                        'member_count' => (int) $item->member_count,
                        'thumbnail_url' => $thumb
                            ? (str_starts_with($thumb, 'http') ? $thumb : asset($thumb))
                            : asset('images/admin/hero/lobby-default.png'),
                    ];
                })->values()->all();

                return [
                    'id' => $kat->id,
                    'name' => $kat->name,
                    'slug' => $kat->slug,
                    'icon_name' => $kat->icon_name ?: 'book',
                    'description' => $kat->description,
                    'ekskul_count' => count($items),
                    'items' => $items,
                ];
            })
            ->filter(fn ($kat) => $kat['ekskul_count'] > 0)
            ->values()
            ->all();

        $totalEkskul = collect($categories)->sum('ekskul_count');

        return Inertia::render('Publik/Ekstrakurikuler/Index', [
            'hero' => [
                'eyebrow' => $heroSection->eyebrow ?? 'Aktivitas Siswa',
                'title' => $heroSection->title ?? 'Ekstrakurikuler',
                'subtitle' => $heroSection->subtitle ?? 'Kembangkan bakat dan minat melalui berbagai kegiatan ekstrakurikuler yang menarik dan bermanfaat.',
                'bannerImageUrl' => $heroImageUrls[0] ?? asset($heroBanner),
                'bannerImages' => $heroImageUrls,
                'bannerInterval' => max(1, (int) PengaturanSitus::getValue('ekskul_hero_interval', 3)),
            ],
            'categories' => $categories,
            'totalEkskul' => $totalEkskul,
        ]);
    }
}
