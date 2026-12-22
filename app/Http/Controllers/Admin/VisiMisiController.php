<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\MisiMadrasah;
use App\Models\PengaturanSitus;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class VisiMisiController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Visi & Misi Sekolah.
     */
    public function edit(): InertiaResponse
    {
        $heroSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', 'hero')
            ->first();

        $visiSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '01')
            ->first();

        $misiSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '02')
            ->first();

        $sectionIndex = PengaturanSitus::getValue('visi_section_index', '01');

        $highlightedWords = $visiSection?->highlighted_words;
        if (! is_array($highlightedWords)) {
            $highlightedWords = ['positif,', 'menginspirasi', 'pembelajar sepanjang hayat.'];
        }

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

        $heroBannerImage = $heroSection->banner_image ?? 'images/admin/hero/lobby-default.png';
        $bannerImage = $visiSection->banner_image ?? 'images/admin/hero/lobby-default.png';

        return Inertia::render('Admin/Kelembagaan/VisiMisi', [
            'sectionIndex' => $sectionIndex,
            'sectionTitle' => $visiSection->eyebrow ?? 'Visi Sekolah',
            'visionText' => $visiSection->title ?? 'Menciptakan lingkungan pendidikan yang positif, bersemangat, serta menginspirasi yang menghargai dan mendorong peserta didik menjadi pembelajar sepanjang hayat.',
            'highlightedWords' => array_values($highlightedWords),
            'heroBannerImageUrl' => asset($heroBannerImage),
            'heroBannerFilename' => basename($heroBannerImage),
            'heroBannerFit' => PengaturanSitus::getValue('tentang_hero_banner_fit', 'cover'),
            'heroBannerPosX' => (int) PengaturanSitus::getValue('tentang_hero_banner_pos_x', '50'),
            'heroBannerPosY' => (int) PengaturanSitus::getValue('tentang_hero_banner_pos_y', '50'),
            'heroBannerScale' => (int) PengaturanSitus::getValue('tentang_hero_banner_scale', '100'),
            'bannerImageUrl' => asset($bannerImage),
            'bannerFilename' => basename($bannerImage),
            'bannerFit' => PengaturanSitus::getValue('visi_banner_fit', 'cover'),
            'bannerPosX' => (int) PengaturanSitus::getValue('visi_banner_pos_x', '50'),
            'bannerPosY' => (int) PengaturanSitus::getValue('visi_banner_pos_y', '50'),
            'bannerScale' => (int) PengaturanSitus::getValue('visi_banner_scale', '100'),
            'missionHeading' => $misiSection->title ?? 'Delapan langkah mewujudkan visi.',
            'missionSubheading' => $misiSection->subtitle ?? 'Komitmen yang menjadi pegangan seluruh civitas madrasah.',
            'missions' => array_values($missions),
        ]);
    }

    /**
     * Simpan perubahan Visi & Misi Sekolah.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'section_index' => ['required', 'string', 'max:10'],
            'section_title' => ['required', 'string', 'max:120'],
            'vision_text' => ['required', 'string', 'max:1000'],
            'highlighted_words' => ['nullable', 'array'],
            'highlighted_words.*' => ['nullable', 'string', 'max:120'],
            'mission_heading' => ['required', 'string', 'max:255'],
            'mission_subheading' => ['nullable', 'string', 'max:500'],
            'missions' => ['required', 'array', 'min:1'],
            'missions.*' => ['nullable', 'string', 'max:1000'],
            'banner_image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'banner_fit' => ['nullable', 'in:cover,contain'],
            'banner_pos_x' => ['nullable', 'integer', 'min:0', 'max:100'],
            'banner_pos_y' => ['nullable', 'integer', 'min:0', 'max:100'],
            'banner_scale' => ['nullable', 'integer', 'min:100', 'max:160'],
            'hero_banner_image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'hero_banner_fit' => ['nullable', 'in:cover,contain'],
            'hero_banner_pos_x' => ['nullable', 'integer', 'min:0', 'max:100'],
            'hero_banner_pos_y' => ['nullable', 'integer', 'min:0', 'max:100'],
            'hero_banner_scale' => ['nullable', 'integer', 'min:100', 'max:160'],
        ]);

        $heroSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', 'hero')
            ->first();

        $visiSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '01')
            ->first();

        $heroBannerPath = $heroSection->banner_image ?? 'images/admin/hero/lobby-default.png';
        if ($request->hasFile('hero_banner_image_file')) {
            $file = $request->file('hero_banner_image_file');
            $filename = 'tentang-hero-' . time() . '.' . $file->getClientOriginalExtension();
            $destination = public_path('images/admin/kelembagaan');
            if (! is_dir($destination)) {
                mkdir($destination, 0755, true);
            }
            $file->move($destination, $filename);
            $heroBannerPath = 'images/admin/kelembagaan/' . $filename;
        }

        $bannerPath = $visiSection->banner_image ?? 'images/admin/hero/lobby-default.png';

        if ($request->hasFile('banner_image_file')) {
            $file = $request->file('banner_image_file');
            $filename = 'visi-banner-' . time() . '.' . $file->getClientOriginalExtension();
            $destination = public_path('images/admin/kelembagaan');
            if (! is_dir($destination)) {
                mkdir($destination, 0755, true);
            }
            $file->move($destination, $filename);
            $bannerPath = 'images/admin/kelembagaan/' . $filename;
        }

        $highlightedWords = collect($validated['highlighted_words'] ?? [])
            ->map(fn ($word) => trim((string) $word))
            ->filter()
            ->values()
            ->all();

        $missions = collect($validated['missions'] ?? [])
            ->map(fn ($text) => trim((string) $text))
            ->filter()
            ->values()
            ->all();

        DB::transaction(function () use ($validated, $heroBannerPath, $bannerPath, $highlightedWords, $missions) {
            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'tentang',
                    'section_code' => 'hero',
                ],
                [
                    'banner_image' => $heroBannerPath,
                ]
            );

            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'tentang',
                    'section_code' => '01',
                ],
                [
                    'eyebrow' => trim($validated['section_title']),
                    'title' => trim($validated['vision_text']),
                    'highlighted_words' => $highlightedWords,
                    'banner_image' => $bannerPath,
                ]
            );

            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'tentang',
                    'section_code' => '02',
                ],
                [
                    'eyebrow' => 'Misi Sekolah',
                    'title' => trim($validated['mission_heading']),
                    'subtitle' => trim((string) ($validated['mission_subheading'] ?? '')),
                ]
            );

            PengaturanSitus::setValue('visi_section_index', trim($validated['section_index']), 'kelembagaan_visi_misi');
            PengaturanSitus::setValue('visi_banner_fit', $validated['banner_fit'] ?? 'cover', 'kelembagaan_visi_misi');
            PengaturanSitus::setValue('visi_banner_pos_x', (string) ($validated['banner_pos_x'] ?? 50), 'kelembagaan_visi_misi');
            PengaturanSitus::setValue('visi_banner_pos_y', (string) ($validated['banner_pos_y'] ?? 50), 'kelembagaan_visi_misi');
            PengaturanSitus::setValue('visi_banner_scale', (string) ($validated['banner_scale'] ?? 100), 'kelembagaan_visi_misi');
            PengaturanSitus::setValue('tentang_hero_banner_fit', $validated['hero_banner_fit'] ?? 'cover', 'kelembagaan_visi_misi');
            PengaturanSitus::setValue('tentang_hero_banner_pos_x', (string) ($validated['hero_banner_pos_x'] ?? 50), 'kelembagaan_visi_misi');
            PengaturanSitus::setValue('tentang_hero_banner_pos_y', (string) ($validated['hero_banner_pos_y'] ?? 50), 'kelembagaan_visi_misi');
            PengaturanSitus::setValue('tentang_hero_banner_scale', (string) ($validated['hero_banner_scale'] ?? 100), 'kelembagaan_visi_misi');

            MisiMadrasah::query()->delete();
            foreach ($missions as $index => $missionText) {
                MisiMadrasah::create([
                    'mission_text' => $missionText,
                    'sort_order' => $index + 1,
                ]);
            }
        });

        return redirect()
            ->route('admin.kelembagaan.visi-misi')
            ->with('success', 'Pengaturan Visi & Misi Sekolah berhasil disimpan.');
    }
}
