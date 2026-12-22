<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\PengaturanSitus;
use App\Models\PilarKeunggulan;
use App\Models\PostinganInstagram;
use App\Models\PrestasiSiswa;
use App\Models\StatistikMadrasah;
use App\Models\TeksBerjalan;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class BerandaController extends Controller
{
    public function index(): InertiaResponse
    {
        $heroSection = BagianHalaman::where('page_slug', 'beranda')
            ->where('section_code', 'hero')
            ->first();

        $heroSettings = PengaturanSitus::where('group_name', 'beranda_hero')
            ->pluck('setting_value', 'setting_key');

        $badgesJson = $heroSettings->get('hero_badges');
        $badges = $badgesJson ? json_decode($badgesJson, true) : null;
        if (! is_array($badges)) {
            $badges = [
                'Akreditasi A',
                'ISO 9001:2015',
                'Madrasah Sehat & Berkarakter',
                'Sekolah Adiwiyata',
            ];
        }

        $runningTexts = TeksBerjalan::orderBy('sort_order')
            ->orderBy('id')
            ->pluck('content')
            ->all();

        if (empty($runningTexts)) {
            $runningTexts = [
                'WAWASAN GLOBAL',
                'MADRASAH SEHAT & ADIWIYATA',
                'POTENSI TANPA BATAS',
                'IKLIM BELAJAR KONDUSIF',
                'PENDIDIKAN IMAN & TAKWA',
            ];
        }

        $heroQuickStats = StatistikMadrasah::heroQuick()->get();
        if ($heroQuickStats->isEmpty()) {
            $heroQuickStats = collect([
                (object) ['numeric_value' => 670, 'suffix' => '+', 'label' => 'Siswa Aktif'],
                (object) ['numeric_value' => 50, 'suffix' => '+', 'label' => 'Prestasi Tahun Ini'],
                (object) ['numeric_value' => 25, 'suffix' => '+', 'label' => 'Ekstrakurikuler'],
            ]);
        }

        $bannerImage = $heroSection->banner_image ?? 'images/admin/hero/lobby-default.png';
        $bannerImagesJson = $heroSettings->get('hero_banner_images');
        $bannerImagePaths = $bannerImagesJson ? json_decode($bannerImagesJson, true) : null;
        if (! is_array($bannerImagePaths) || empty($bannerImagePaths)) {
            $bannerImagePaths = [$bannerImage];
        }
        $bannerImageUrls = collect($bannerImagePaths)
            ->filter(fn ($p) => is_string($p) && trim($p) !== '')
            ->values()
            ->map(fn ($p) => asset($p))
            ->all();

        $visionSection = BagianHalaman::where('page_slug', 'beranda')
            ->where('section_code', '01')
            ->first();

        $visionSettings = PengaturanSitus::where('group_name', 'beranda_pilar')
            ->pluck('setting_value', 'setting_key');

        $pillars = PilarKeunggulan::orderBy('sort_order')->orderBy('id')->get();
        if ($pillars->isEmpty()) {
            $pillars = collect([
                (object) ['icon_name' => 'pilar-1.svg', 'title' => 'Potensi Tanpa Batas', 'description' => 'Ruang bagi setiap siswa menemukan dan mengasah bakatnya.'],
                (object) ['icon_name' => 'pilar-2.svg', 'title' => 'Iklim Belajar Kondusif', 'description' => 'Lingkungan aman, sehat, dan memantik rasa ingin tahu.'],
                (object) ['icon_name' => 'pilar-3.svg', 'title' => 'Iman & Takwa', 'description' => 'Karakter yang berakar pada nilai keimanan dan akhlakul karimah.'],
                (object) ['icon_name' => 'pilar-4.svg', 'title' => 'Berwawasan Global', 'description' => 'Program unggulan, literasi digital, dan wawasan kebangsaan.'],
            ]);
        }

        $visionHighlighted = $visionSection?->highlighted_words;
        if (! is_array($visionHighlighted)) {
            $visionHighlighted = ['positif,', 'menginspirasi.'];
        }
        $kepalaPhoto = $visionSection->banner_image ?? 'images/admin/pilar/kepala-default.png';

        $statSection = BagianHalaman::where('page_slug', 'beranda')
            ->where('section_code', '03')
            ->first();

        $statSettings = PengaturanSitus::where('group_name', 'beranda_statistik')
            ->pluck('setting_value', 'setting_key');

        $sectionCards = StatistikMadrasah::sectionStats()->get();
        if ($sectionCards->isEmpty()) {
            $sectionCards = collect([
                (object) ['numeric_value' => 897, 'suffix' => '+', 'label' => 'Siswa Aktif', 'icon_name' => 'card-1.svg', 'sync_source' => 'manual'],
                (object) ['numeric_value' => 63, 'suffix' => '+', 'label' => 'Tenaga Pendidik', 'icon_name' => 'card-2.svg', 'sync_source' => 'manual'],
                (object) ['numeric_value' => 1741, 'suffix' => '+', 'label' => 'Prestasi', 'icon_name' => 'card-3.svg', 'sync_source' => 'prestasi_siswa'],
                (object) ['numeric_value' => 30, 'suffix' => '+', 'label' => 'Program', 'icon_name' => 'card-4.svg', 'sync_source' => 'manual'],
            ]);
        }

        $autoSyncPrestasi = (bool) ($statSettings->get('stat_auto_sync_prestasi', '0'));
        $prestasiCount = $autoSyncPrestasi ? PrestasiSiswa::count() : null;
        $statHighlighted = $statSection?->highlighted_words ?? ['Pencapaian'];

        $sosmedSettings = PengaturanSitus::where('group_name', 'beranda_sosmed')
            ->pluck('setting_value', 'setting_key');

        $igPosts = PostinganInstagram::orderBy('sort_order')
            ->orderBy('id')
            ->take(6)
            ->get();

        $defaultIgPosts = [
            ['thumbnail_url' => 'images/admin/sosmed/poster-1.png', 'caption' => 'Tim Maju OSN Tingkat Nasional', 'post_url' => 'https://instagram.com/p/C9x1'],
            ['thumbnail_url' => 'images/admin/sosmed/poster-2.png', 'caption' => 'Kabar Prestasi Siswa Berprestasi', 'post_url' => 'https://instagram.com/p/C9x2'],
            ['thumbnail_url' => '', 'caption' => 'Kegiatan Ekstrakurikuler Pramuka', 'post_url' => 'https://instagram.com/p/C9x3'],
            ['thumbnail_url' => '', 'caption' => 'Penerimaan Siswa Baru TP 2027/2028', 'post_url' => 'https://instagram.com/p/C9x4'],
            ['thumbnail_url' => '', 'caption' => 'Program Tahfidz & Keagamaan', 'post_url' => 'https://instagram.com/p/C9x5'],
            ['thumbnail_url' => '', 'caption' => 'Dokumentasi Lomba Akademik', 'post_url' => 'https://instagram.com/p/C9x6'],
        ];

        $igSlots = collect(range(0, 5))->map(function (int $index) use ($igPosts, $defaultIgPosts) {
            if (isset($igPosts[$index])) {
                $thumb = $igPosts[$index]->thumbnail_url ?? '';

                return [
                    'thumbnail_url' => $thumb !== '' ? asset($thumb) : '',
                    'caption' => $igPosts[$index]->caption ?? '',
                    'post_url' => $igPosts[$index]->post_url ?? '',
                ];
            }

            $item = $igPosts->isEmpty() ? $defaultIgPosts[$index] : [
                'thumbnail_url' => '',
                'caption' => '',
                'post_url' => '',
            ];
            $thumb = $item['thumbnail_url'] ?? '';

            return [
                'thumbnail_url' => $thumb !== '' ? asset($thumb) : '',
                'caption' => $item['caption'] ?? '',
                'post_url' => $item['post_url'] ?? '',
            ];
        })->all();

        $igLogo = $sosmedSettings->get('ig_logo', 'images/logo-mtsru.png');

        return Inertia::render('Publik/Beranda/Index', [
            'hero' => [
                'visible' => (bool) ($heroSettings->get('hero_visible', '1')),
                'eyebrow' => $heroSection->eyebrow ?? 'MTS Riyadlul Ulum · Bendungan',
                'title' => $heroSection->title ?? 'MTS Riyadlul Ulum',
                'titleHighlight' => $heroSettings->get('hero_title_highlight', 'Bendungan'),
                'slogan' => $heroSettings->get('hero_slogan', 'Belajar, Berkarya, Berprestasi.'),
                'subtitle' => $heroSection->subtitle ?? 'Madrasah yang menumbuhkan siswa berkarakter islami, berprestasi, dan berwawasan global.',
                'ctaLabel' => $heroSection->cta_label ?? 'Kenali Sekolah Kami',
                'ctaUrl' => $heroSection->cta_url ?? '/tentang-kami',
                'secondaryCtaLabel' => $heroSettings->get('hero_secondary_cta_label', 'PSB Online'),
                'secondaryCtaUrl' => $heroSettings->get('hero_secondary_cta_url', '/ppdb'),
                'bannerImageUrl' => $bannerImageUrls[0] ?? asset($bannerImage),
                'bannerImages' => $bannerImageUrls,
                'bannerInterval' => max(1, (int) $heroSettings->get('hero_banner_interval', 3)),
                'badges' => array_values($badges),
                'quickStats' => $heroQuickStats->take(3)->values()->map(fn ($q) => [
                    'numeric_value' => (int) $q->numeric_value,
                    'suffix' => $q->suffix ?? '+',
                    'label' => $q->label,
                ])->all(),
            ],
            'marquee' => [
                'speed' => $heroSettings->get('marquee_speed', 'normal'),
                'items' => array_values($runningTexts),
            ],
            'vision' => [
                'sectionIndex' => $visionSettings->get('pilar_section_index', '01'),
                'sectionTitle' => $visionSection->eyebrow ?? 'Visi Kami',
                'visionStatement' => $visionSection->title ?? 'Menciptakan lingkungan pendidikan yang positif, bersemangat, serta menginspirasi.',
                'highlightedWords' => array_values($visionHighlighted),
                'subtitle' => $visionSection->subtitle ?? 'Lingkungan yang menghargai dan mendorong peserta didik menjadi pembelajar sepanjang hayat.',
                'ctaLabel' => $visionSection->cta_label ?? 'Tentang Sekolah',
                'ctaUrl' => $visionSection->cta_url ?? '/tentang-kami',
                'kepalaPhotoUrl' => asset($kepalaPhoto),
                'kepalaJabatan' => $visionSettings->get('kepala_jabatan', 'Kepala Madrasah MTS Riyadlul Ulum'),
                'kepalaNama' => $visionSettings->get('kepala_nama', 'Drs. H. Ahmad Fauzi, M.Pd.'),
                'pillars' => $pillars->take(4)->values()->map(fn ($p, $idx) => [
                    'icon_name' => $p->icon_name ?: ('pilar-' . ($idx + 1) . '.svg'),
                    'title' => $p->title,
                    'description' => $p->description,
                ])->all(),
            ],
            'stats' => [
                'sectionIndex' => $statSettings->get('stat_section_index', '03'),
                'eyebrow' => $statSection->eyebrow ?? 'Dalam Angka',
                'title' => $statSection->title ?? 'Prestasi &',
                'highlightedWord' => is_array($statHighlighted) ? ($statHighlighted[0] ?? 'Pencapaian') : 'Pencapaian',
                'subtitle' => $statSection->subtitle ?? 'Angka-angka yang menunjukkan komitmen kami dalam memberikan pendidikan terbaik',
                'scrollAnimation' => (bool) ($statSettings->get('stat_scroll_animation', '1')),
                'cards' => $sectionCards->take(4)->values()->map(function ($c, $idx) use ($autoSyncPrestasi, $prestasiCount) {
                    $value = (int) $c->numeric_value;
                    if ($autoSyncPrestasi && ($c->sync_source ?? '') === 'prestasi_siswa' && $prestasiCount !== null) {
                        $value = $prestasiCount;
                    }

                    return [
                        'numeric_value' => $value,
                        'suffix' => $c->suffix ?? '+',
                        'label' => $c->label,
                        'icon_name' => $c->icon_name ?: ('card-' . ($idx + 1) . '.svg'),
                    ];
                })->all(),
            ],
            'sosmed' => [
                'showWidget' => (bool) ($sosmedSettings->get('ig_show_widget', '1')),
                'showStats' => (bool) ($sosmedSettings->get('ig_show_stats', '1')),
                'openNewTab' => (bool) ($sosmedSettings->get('ig_open_new_tab', '1')),
                'logoUrl' => asset($igLogo),
                'username' => $sosmedSettings->get('ig_username', 'mtsriyadlululum'),
                'displayName' => $sosmedSettings->get('ig_display_name', 'MTS Riyadlul Ulum'),
                'postsCount' => $sosmedSettings->get('ig_posts_count', '1.168'),
                'followersCount' => $sosmedSettings->get('ig_followers_count', '8.813'),
                'followingCount' => $sosmedSettings->get('ig_following_count', '71'),
                'bio1' => $sosmedSettings->get('ig_bio_1', 'Akun Resmi MTS Riyadlul Ulum'),
                'bio2' => $sosmedSettings->get('ig_bio_2', 'Madrasah Tsanawiyah · Bendungan'),
                'bioLink' => $sosmedSettings->get('ig_bio_link', 'linktr.ee/mtsriyadlululum'),
                'ctaLabel' => $sosmedSettings->get('ig_cta_label', 'Lihat selengkapnya di Instagram'),
                'ctaUrl' => $sosmedSettings->get('ig_cta_url', 'https://instagram.com/mtsriyadlululum'),
                'posts' => $igSlots,
            ],
        ]);
    }
}
