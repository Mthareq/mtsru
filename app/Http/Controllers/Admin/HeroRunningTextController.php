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
use Illuminate\View\View;

class HeroRunningTextController extends Controller
{
    /**
     * Tampilkan form pengaturan Hero & Running Text halaman beranda.
     */
    public function edit(): View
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

        return view('admin.beranda.hero-running-text', [
            'eyebrow' => $hero->eyebrow ?? 'MTS Riyadlul Ulum · Bendungan',
            'title' => $hero->title ?? 'MTS Riyadlul Ulum',
            'slogan' => $settings->get('hero_slogan', 'Belajar, Berkarya, Berprestasi.'),
            'subtitle' => $hero->subtitle ?? 'Madrasah yang menumbuhkan siswa berkarakter islami, berprestasi, dan berwawasan global.',
            'ctaLabel' => $hero->cta_label ?? 'Kenali Sekolah Kami',
            'ctaUrl' => $hero->cta_url ?? '/tentang-kami',
            'secondaryCtaLabel' => $settings->get('hero_secondary_cta_label', 'PSB Online'),
            'secondaryCtaUrl' => $settings->get('hero_secondary_cta_url', '/ppdb'),
            'isHeroVisible' => (bool) ($settings->get('hero_visible', '1')),
            'bannerImage' => $hero->banner_image ?? 'images/admin/hero/lobby-default.png',
            'badges' => $badges,
            'marqueeSpeed' => $settings->get('marquee_speed', 'normal'),
            'runningTexts' => $runningTexts,
            'heroQuickStats' => $heroQuickStats->take(3)->values(),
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
        ]);

        $hero = BagianHalaman::where('page_slug', 'beranda')
            ->where('section_code', 'hero')
            ->first();

        $bannerImagePath = $hero->banner_image ?? 'images/admin/hero/lobby-default.png';

        if ($request->hasFile('banner_image_file')) {
            $file = $request->file('banner_image_file');
            $filename = 'hero-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/admin/hero'), $filename);
            $bannerImagePath = 'images/admin/hero/' . $filename;
        }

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

        DB::transaction(function () use ($validated, $request, $bannerImagePath, $badges, $runningTexts) {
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
            PengaturanSitus::setValue('hero_slogan', $validated['slogan'] ?? '', 'beranda_hero');
            PengaturanSitus::setValue('hero_secondary_cta_label', $validated['secondary_cta_label'] ?? '', 'beranda_hero');
            PengaturanSitus::setValue('hero_secondary_cta_url', $validated['secondary_cta_url'] ?? '', 'beranda_hero');
            PengaturanSitus::setValue('hero_badges', $badges, 'beranda_hero');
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
