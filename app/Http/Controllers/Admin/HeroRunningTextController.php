<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\PengaturanSitus;
use App\Models\StatistikMadrasah;
use App\Models\TeksBerjalan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class HeroRunningTextController extends Controller
{
    /**
     * Tampilkan form pengaturan Hero & Running Text halaman beranda.
     */
    public function edit(): InertiaResponse
    {
        $hero = BagianHalaman::where('page_slug', 'beranda')
            ->where('section_code', 'hero')
            ->first();

        $settings = PengaturanSitus::where('group_name', 'beranda_hero')
            ->pluck('setting_value', 'setting_key');

        $badgesJson = $settings->get('hero_badges');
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

        $bannerImage = $hero->banner_image ?? 'images/admin/hero/lobby-default.png';
        $bannerImagesJson = $settings->get('hero_banner_images');
        $bannerImagePaths = $bannerImagesJson ? json_decode($bannerImagesJson, true) : null;
        if (! is_array($bannerImagePaths) || empty($bannerImagePaths)) {
            $bannerImagePaths = [$bannerImage];
        }
        $bannerImages = collect($bannerImagePaths)
            ->filter(fn ($p) => is_string($p) && trim($p) !== '')
            ->values()
            ->map(fn ($p) => [
                'path' => $p,
                'url' => asset($p),
                'filename' => basename($p),
            ])
            ->all();

        return Inertia::render('Admin/Beranda/HeroRunningText', [
            'eyebrow' => $hero->eyebrow ?? 'MTS Riyadlul Ulum · Bendungan',
            'title' => $hero->title ?? 'MTS Riyadlul Ulum',
            'titleHighlight' => $settings->get('hero_title_highlight', 'Bendungan'),
            'slogan' => $settings->get('hero_slogan', 'Belajar, Berkarya, Berprestasi.'),
            'subtitle' => $hero->subtitle ?? 'Madrasah yang menumbuhkan siswa berkarakter islami, berprestasi, dan berwawasan global.',
            'ctaLabel' => $hero->cta_label ?? 'Kenali Sekolah Kami',
            'ctaUrl' => $hero->cta_url ?? '/tentang-kami',
            'secondaryCtaLabel' => $settings->get('hero_secondary_cta_label', 'PSB Online'),
            'secondaryCtaUrl' => $settings->get('hero_secondary_cta_url', '/ppdb'),
            'isHeroVisible' => (bool) ($settings->get('hero_visible', '1')),
            'bannerImageUrl' => asset($bannerImagePaths[0] ?? $bannerImage),
            'bannerFilename' => basename($bannerImagePaths[0] ?? $bannerImage),
            'bannerImages' => $bannerImages,
            'bannerInterval' => max(1, (int) $settings->get('hero_banner_interval', 3)),
            'badges' => array_values($badges),
            'marqueeSpeed' => $settings->get('marquee_speed', 'normal'),
            'runningTexts' => array_values($runningTexts),
            'heroQuickStats' => $heroQuickStats->take(3)->values()->map(fn ($q) => [
                'numeric_value' => (int) $q->numeric_value,
                'suffix' => $q->suffix ?? '+',
                'label' => $q->label,
            ])->all(),
        ]);
    }

    /**
     * Simpan perubahan pengaturan Hero & Running Text.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'eyebrow' => ['nullable', 'string', 'max:120'],
            'title' => ['required', 'string', 'max:255'],
            'title_highlight' => ['nullable', 'string', 'max:255'],
            'slogan' => ['nullable', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:1000'],
            'cta_label' => ['nullable', 'string', 'max:100'],
            'cta_url' => ['nullable', 'string', 'max:500'],
            'secondary_cta_label' => ['nullable', 'string', 'max:100'],
            'secondary_cta_url' => ['nullable', 'string', 'max:500'],
            'is_hero_visible' => ['nullable', 'boolean'],
            'marquee_speed' => ['required', 'in:slow,normal,fast'],
            'badges' => ['nullable', 'array'],
            'badges.*' => ['nullable', 'string', 'max:80'],
            'running_texts' => ['nullable', 'array'],
            'running_texts.*' => ['nullable', 'string', 'max:255'],
            'hero_quick' => ['required', 'array', 'size:3'],
            'hero_quick.*.numeric_value' => ['required', 'integer', 'min:0'],
            'hero_quick.*.suffix' => ['nullable', 'string', 'max:10'],
            'hero_quick.*.label' => ['required', 'string', 'max:100'],
            'banner_image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'banner_image_files' => ['nullable', 'array'],
            'banner_image_files.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'existing_banner_images' => ['nullable', 'array'],
            'existing_banner_images.*' => ['string'],
            'banner_interval' => ['nullable', 'integer', 'min:1', 'max:60'],
        ]);

        $hero = BagianHalaman::where('page_slug', 'beranda')
            ->where('section_code', 'hero')
            ->first();

        $bannerImagePaths = collect($request->input('existing_banner_images', []))
            ->filter(fn ($p) => is_string($p) && trim($p) !== '')
            ->values()
            ->all();

        if (! $request->has('existing_banner_images')) {
            $existingJson = PengaturanSitus::getValue('hero_banner_images');
            $decoded = $existingJson ? json_decode($existingJson, true) : null;
            $bannerImagePaths = is_array($decoded) && ! empty($decoded)
                ? array_values(array_filter($decoded))
                : [$hero->banner_image ?? 'images/admin/hero/lobby-default.png'];
        }

        if ($request->hasFile('banner_image_file')) {
            $file = $request->file('banner_image_file');
            $filename = 'hero-' . time() . '-' . uniqid() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/admin/hero'), $filename);
            $bannerImagePaths[] = 'images/admin/hero/' . $filename;
        }

        if ($request->hasFile('banner_image_files')) {
            foreach ($request->file('banner_image_files') as $file) {
                $filename = 'hero-' . time() . '-' . uniqid() . '.' . $file->getClientOriginalExtension();
                $file->move(public_path('images/admin/hero'), $filename);
                $bannerImagePaths[] = 'images/admin/hero/' . $filename;
            }
        }

        if (empty($bannerImagePaths)) {
            $bannerImagePaths = [$hero->banner_image ?? 'images/admin/hero/lobby-default.png'];
        }

        $bannerImagePath = $bannerImagePaths[0];

        $badges = collect($validated['badges'] ?? [])
            ->map(fn ($item) => trim((string) $item))
            ->filter()
            ->values()
            ->all();

        $runningTexts = collect($validated['running_texts'] ?? [])
            ->map(fn ($item) => trim((string) $item))
            ->filter()
            ->values()
            ->all();

        DB::transaction(function () use ($validated, $request, $bannerImagePath, $bannerImagePaths, $badges, $runningTexts) {
            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'beranda',
                    'section_code' => 'hero',
                ],
                [
                    'eyebrow' => $validated['eyebrow'] ?? '',
                    'title' => $validated['title'],
                    'subtitle' => $validated['subtitle'] ?? '',
                    'banner_image' => $bannerImagePath,
                    'cta_label' => $validated['cta_label'] ?? '',
                    'cta_url' => $validated['cta_url'] ?? '',
                ]
            );

            PengaturanSitus::setValue('hero_visible', $request->boolean('is_hero_visible') ? '1' : '0', 'beranda_hero');
            PengaturanSitus::setValue('hero_title_highlight', $validated['title_highlight'] ?? '', 'beranda_hero');
            PengaturanSitus::setValue('hero_slogan', $validated['slogan'] ?? '', 'beranda_hero');
            PengaturanSitus::setValue('hero_secondary_cta_label', $validated['secondary_cta_label'] ?? '', 'beranda_hero');
            PengaturanSitus::setValue('hero_secondary_cta_url', $validated['secondary_cta_url'] ?? '', 'beranda_hero');
            PengaturanSitus::setValue('hero_badges', $badges, 'beranda_hero');
            PengaturanSitus::setValue('hero_banner_images', $bannerImagePaths, 'beranda_hero');
            PengaturanSitus::setValue('hero_banner_interval', max(1, (int) ($validated['banner_interval'] ?? 3)), 'beranda_hero');
            PengaturanSitus::setValue('marquee_speed', $validated['marquee_speed'], 'beranda_hero');

            TeksBerjalan::query()->delete();
            foreach ($runningTexts as $index => $content) {
                TeksBerjalan::create([
                    'content' => $content,
                    'sort_order' => $index + 1,
                    'is_active' => true,
                ]);
            }

            StatistikMadrasah::where('placement', 'hero_quick')->delete();
            foreach ($validated['hero_quick'] as $index => $quick) {
                StatistikMadrasah::create([
                    'placement' => 'hero_quick',
                    'icon_name' => null,
                    'numeric_value' => (int) $quick['numeric_value'],
                    'suffix' => trim((string) ($quick['suffix'] ?? '+')),
                    'label' => trim($quick['label']),
                    'is_auto_synced' => false,
                    'sync_source' => 'manual',
                    'sort_order' => $index + 1,
                ]);
            }
        });

        return redirect()
            ->route('admin.beranda.hero')
            ->with('success', 'Pengaturan Hero & Running Text berhasil disimpan.');
    }
}
