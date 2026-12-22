<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\AngkatanLulusan;
use App\Models\BagianHalaman;
use App\Models\MisiMadrasah;
use App\Models\PengaturanSitus;
use App\Models\SejarahLinimasa;
use App\Models\StatistikMadrasah;
use App\Models\TimKepemimpinan;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class TentangKamiController extends Controller
{
    public function index(): InertiaResponse
    {
        $schoolName = PengaturanSitus::getValue('school_name', 'MTS Riyadlul Ulum');
        $titleHighlight = PengaturanSitus::getValue('hero_title_highlight', 'Bendungan');
        $schoolFoundation = PengaturanSitus::getValue('school_foundation', 'Yayasan Pendidikan Islam Riyadlul Ulum');
        $description = PengaturanSitus::getValue(
            'footer_description',
            'Madrasah Tsanawiyah unggulan yang berkomitmen membentuk generasi berkarakter Islami, berprestasi, dan berwawasan global.'
        );

        $heroQuickStats = StatistikMadrasah::heroQuick()->get();
        $siswaStat = $heroQuickStats->get(0);
        $programStat = $heroQuickStats->get(2);

        $accreditationRaw = PengaturanSitus::getValue('school_accreditation', 'Terakreditasi A · BAN-S/M');
        $accreditationGrade = preg_match('/\b([A-C])\b/', $accreditationRaw, $m) ? $m[1] : 'A';

        $earliestHistory = SejarahLinimasa::orderBy('year')->first();
        $foundedYear = $earliestHistory && preg_match('/\d{4}/', (string) $earliestHistory->year, $ym)
            ? $ym[0]
            : '1998';

        $heroSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', 'hero')
            ->first();
        $heroBannerImage = $heroSection->banner_image ?? 'images/admin/hero/lobby-default.png';
        $heroBannerStyle = [
            'fit' => PengaturanSitus::getValue('tentang_hero_banner_fit', 'cover'),
            'posX' => (int) PengaturanSitus::getValue('tentang_hero_banner_pos_x', '50'),
            'posY' => (int) PengaturanSitus::getValue('tentang_hero_banner_pos_y', '50'),
            'scale' => (int) PengaturanSitus::getValue('tentang_hero_banner_scale', '100'),
        ];

        $visiSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '01')
            ->first();
        $bannerImage = $visiSection->banner_image ?? 'images/admin/hero/lobby-default.png';
        $visiBannerStyle = [
            'fit' => PengaturanSitus::getValue('visi_banner_fit', 'cover'),
            'posX' => (int) PengaturanSitus::getValue('visi_banner_pos_x', '50'),
            'posY' => (int) PengaturanSitus::getValue('visi_banner_pos_y', '50'),
            'scale' => (int) PengaturanSitus::getValue('visi_banner_scale', '100'),
        ];
        $visiHighlighted = $visiSection?->highlighted_words;
        if (! is_array($visiHighlighted)) {
            $visiHighlighted = ['positif,', 'menginspirasi', 'pembelajar sepanjang hayat.'];
        }

        $misiSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '02')
            ->first();

        $missions = MisiMadrasah::orderBy('sort_order')
            ->orderBy('id')
            ->pluck('mission_text')
            ->all();

        if (empty($missions)) {
            $missions = [
                'Menjadi madrasah yang ramah anak, mengembangkan potensi peserta didik secara maksimal.',
                'Menciptakan iklim madrasah yang kondusif melalui komunikasi yang sehat antarwarga sekolah.',
                'Mendorong dan mendukung perkembangan peserta didik menjadi individu yang memiliki rasa ingin tahu, reflektif, dan kritis dalam pemikiran sebagai warga Indonesia dan global.',
                'Menjadikan keimanan dan ketakwaan sebagai pijakan dalam melakukan aktivitas pendidikan.',
                'Mewujudkan madrasah yang mampu melayani kebutuhan sesuai dengan tuntutan perkembangan dunia pendidikan.',
                'Menjadikan madrasah yang siap berkompetisi di tingkat nasional dan internasional.',
                'Mewujudkan madrasah aman dalam segala bentuk program kegiatan intrakurikuler, kokurikuler dan ekstrakurikuler.',
                'Mengedepankan transformasi digital dalam setiap aspek dalam menghadapi perkembangan zaman.',
            ];
        }

        $sejarahSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '03')
            ->first();

        $sejarahBanner = $sejarahSection->banner_image ?? 'images/admin/hero/lobby-default.png';

        $milestones = SejarahLinimasa::orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn ($item) => [
                'year' => $item->year,
                'phase_title' => $item->phase_title,
                'description' => $item->description,
            ])
            ->all();

        if (empty($milestones)) {
            $milestones = [
                [
                    'year' => '1998',
                    'phase_title' => 'Pendirian Madrasah',
                    'description' => 'Bermula dari lembaga pendidikan Islam masyarakat Bendungan yang didirikan untuk menyediakan pendidikan menengah berbasis iman, ilmu, dan akhlak.',
                ],
                [
                    'year' => '2014',
                    'phase_title' => 'Akreditasi A',
                    'description' => 'Meraih peringkat akreditasi A dari Badan Akreditasi Nasional Sekolah/Madrasah sebagai wujud mutu pembelajaran dan tata kelola.',
                ],
                [
                    'year' => '2018',
                    'phase_title' => 'Ekspansi Program Unggulan',
                    'description' => 'Meluncurkan program tahfidz terpadu, pembinaan olimpiade akademik, serta beragam kegiatan ekstrakurikuler.',
                ],
                [
                    'year' => '2024',
                    'phase_title' => 'Transformasi Digital',
                    'description' => 'Mengimplementasikan sistem pembelajaran digital, portal informasi terpadu, dan penguatan literasi teknologi modern.',
                ],
            ];
        }

        $sebaranSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '04')
            ->first();

        $batches = AngkatanLulusan::with('sebaranLulusans')
            ->orderByDesc('academic_year')
            ->get();

        $activeBatch = $batches->firstWhere('is_active', true) ?? $batches->first();

        $defaultSchools = [
            ['school_name' => 'MA Riyadlul Ulum', 'category' => 'Swasta', 'student_count' => 122],
            ['school_name' => 'MAN 1 Kota', 'category' => 'Negeri', 'student_count' => 17],
            ['school_name' => 'SMA Negeri 1', 'category' => 'Negeri', 'student_count' => 12],
            ['school_name' => 'SMK Negeri 1', 'category' => 'Negeri', 'student_count' => 7],
            ['school_name' => 'SMA Islam Terpadu', 'category' => 'Swasta', 'student_count' => 6],
            ['school_name' => 'Pondok Pesantren Modern', 'category' => 'Lainnya', 'student_count' => 5],
        ];

        $formattedBatches = $batches->isNotEmpty()
            ? $batches->map(fn ($b) => [
                'academicYear' => $b->academic_year,
                'totalGraduates' => (int) $b->total_graduates,
                'negeriCount' => (int) $b->negeri_count,
                'swastaCount' => (int) $b->swasta_count,
                'abroadCount' => (int) $b->abroad_count,
                'otherCount' => (int) $b->other_count,
                'schools' => $b->sebaranLulusans->map(fn ($s) => [
                    'school_name' => $s->school_name,
                    'category' => $s->category,
                    'student_count' => (int) $s->student_count,
                ])->values()->all(),
            ])->values()->all()
            : [[
                'academicYear' => '2024–2025',
                'totalGraduates' => 221,
                'negeriCount' => 17,
                'swastaCount' => 161,
                'abroadCount' => 2,
                'otherCount' => 41,
                'schools' => $defaultSchools,
            ]];

        $guruSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '05')
            ->first();

        $guruMembers = TimKepemimpinan::orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn ($item) => [
                'role_title' => $item->role_title,
                'full_name' => $item->full_name,
                'bio' => $item->bio,
                'email' => $item->email,
                'photo_url' => asset($item->photo_url ?: 'images/admin/pilar/kepala-default.png'),
            ])
            ->all();

        if (empty($guruMembers)) {
            $guruMembers = [
                [
                    'role_title' => 'Kepala Madrasah',
                    'full_name' => 'Drs. H. Ahmad Fauzi, M.Pd.',
                    'bio' => 'Memimpin dengan visi pendidikan islami yang inovatif dan berpengalaman lebih dari 20 tahun dalam dunia pendidikan.',
                    'email' => 'kepala@mtsriyadlululum.sch.id',
                    'photo_url' => asset('images/admin/pilar/kepala-default.png'),
                ],
                [
                    'role_title' => 'Wakil Kepala Bidang Akademik',
                    'full_name' => 'Ustadz M. Ridwan, S.Pd.I',
                    'bio' => 'Mengkoordinasikan program akademik dan pengembangan kurikulum untuk mencapai standar pendidikan terbaik.',
                    'email' => 'akademik@mtsriyadlululum.sch.id',
                    'photo_url' => asset('images/admin/pilar/kepala-default.png'),
                ],
                [
                    'role_title' => 'Wakil Kepala Bidang Kesiswaan',
                    'full_name' => 'Siti Aminah, S.Pd., M.Si',
                    'bio' => 'Membina dan mengembangkan potensi siswa melalui berbagai kegiatan kesiswaan dan pengembangan karakter.',
                    'email' => 'kesiswaan@mtsriyadlululum.sch.id',
                    'photo_url' => asset('images/admin/pilar/kepala-default.png'),
                ],
                [
                    'role_title' => 'Wakil Kepala Bidang Sarpras',
                    'full_name' => 'H. Hendra Wijaya, M.Pd',
                    'bio' => 'Mengelola sarana dan prasarana madrasah demi mencapai visi pendidikan dan menciptakan lingkungan belajar yang aman.',
                    'email' => 'sarpras@mtsriyadlululum.sch.id',
                    'photo_url' => asset('images/admin/pilar/kepala-default.png'),
                ],
            ];
        }

        return Inertia::render('Publik/TentangKami/Index', [
            'hero' => [
                'eyebrow' => 'Tentang Kami · ' . $schoolFoundation,
                'title' => $schoolName,
                'titleHighlight' => $titleHighlight,
                'description' => $description,
                'bannerImageUrl' => asset($heroBannerImage),
                'bannerStyle' => $heroBannerStyle,
                'anchors' => [
                    ['label' => 'Visi', 'href' => '#visi'],
                    ['label' => 'Misi', 'href' => '#misi'],
                    ['label' => 'Sejarah', 'href' => '#sejarah'],
                    ['label' => 'Sebaran Lulusan', 'href' => '#lulusan'],
                    ['label' => 'Para Guru', 'href' => '#guru'],
                ],
                'stats' => [
                    [
                        'value' => $accreditationGrade,
                        'label' => 'Akreditasi',
                    ],
                    [
                        'value' => $siswaStat ? ($siswaStat->numeric_value . ($siswaStat->suffix ?? '+')) : '670+',
                        'label' => $siswaStat->label ?? 'Siswa aktif',
                    ],
                    [
                        'value' => $programStat ? ($programStat->numeric_value . ($programStat->suffix ?? '+')) : '25+',
                        'label' => $programStat->label ?? 'Program unggulan',
                    ],
                    [
                        'value' => $foundedYear,
                        'label' => 'Berdiri sejak',
                    ],
                ],
            ],
            'visi' => [
                'sectionIndex' => PengaturanSitus::getValue('visi_section_index', '01'),
                'sectionTitle' => $visiSection->eyebrow ?? 'Visi Sekolah',
                'visionText' => $visiSection->title ?? 'Menciptakan lingkungan pendidikan yang positif, bersemangat, serta menginspirasi yang menghargai dan mendorong peserta didik menjadi pembelajar sepanjang hayat.',
                'highlightedWords' => array_values($visiHighlighted),
                'bannerImageUrl' => asset($bannerImage),
                'bannerStyle' => $visiBannerStyle,
            ],
            'misi' => [
                'sectionIndex' => '02',
                'sectionTitle' => 'Misi Sekolah',
                'heading' => $misiSection->title ?? 'Delapan langkah mewujudkan visi.',
                'subheading' => $misiSection->subtitle ?? 'Komitmen yang menjadi pegangan seluruh civitas madrasah.',
                'items' => array_values($missions),
            ],
            'sejarah' => [
                'sectionIndex' => PengaturanSitus::getValue('sejarah_section_index', '03'),
                'sectionTitle' => $sejarahSection->eyebrow ?? 'Sejarah',
                'headingTitle' => $sejarahSection->title ?? 'Tumbuh dan Mengabdi.',
                'subtitle' => $sejarahSection->subtitle ?? 'Perjalanan MTS Riyadlul Ulum dalam memberikan pendidikan berkualitas dan berkarakter islami.',
                'bannerImageUrl' => asset($sejarahBanner),
                'milestones' => $milestones,
            ],
            'sebaran' => [
                'sectionIndex' => '04',
                'sectionTitle' => 'Sebaran Lulusan',
                'headingTitle' => $sebaranSection->title ?? 'Ke mana lulusan kami melanjutkan.',
                'subtitle' => $sebaranSection->subtitle ?? 'Sekolah tujuan lulusan ' . $schoolName . ' di setiap angkatan.',
                'highlightTop' => (bool) PengaturanSitus::getValue('sebaran_highlight_top', '1'),
                'autoPercent' => (bool) PengaturanSitus::getValue('sebaran_auto_percent', '1'),
                'defaultYear' => $activeBatch?->academic_year ?? $formattedBatches[0]['academicYear'],
                'batches' => $formattedBatches,
            ],
            'guru' => [
                'sectionIndex' => PengaturanSitus::getValue('guru_section_index', '05'),
                'eyebrow' => $guruSection->eyebrow ?? 'Pendidik & Pimpinan',
                'headingTitle' => $guruSection->title ?? 'Para Guru',
                'subtitle' => $guruSection->subtitle ?? 'Para guru dan pemimpin berpengalaman yang berkomitmen untuk kemajuan pendidikan dan pengembangan siswa.',
                'showEmail' => (bool) PengaturanSitus::getValue('guru_show_email', '1'),
                'gridFourCols' => (bool) PengaturanSitus::getValue('guru_grid_4_cols', '1'),
                'members' => $guruMembers,
            ],
        ]);
    }
}
