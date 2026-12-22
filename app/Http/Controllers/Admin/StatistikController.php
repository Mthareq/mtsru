<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\PengaturanSitus;
use App\Models\PrestasiSiswa;
use App\Models\StatistikMadrasah;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class StatistikController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Statistik & Dalam Angka.
     */
    public function edit(): InertiaResponse
    {
        $section = BagianHalaman::where('page_slug', 'beranda')
            ->where('section_code', '03')
            ->first();

        $settings = PengaturanSitus::where('group_name', 'beranda_statistik')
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

        $heroQuickStats = StatistikMadrasah::heroQuick()->get();
        if ($heroQuickStats->isEmpty()) {
            $heroQuickStats = collect([
                (object) ['numeric_value' => 670, 'suffix' => '+', 'label' => 'Siswa Aktif'],
                (object) ['numeric_value' => 50, 'suffix' => '+', 'label' => 'Prestasi Tahun Ini'],
                (object) ['numeric_value' => 25, 'suffix' => '+', 'label' => 'Ekstrakurikuler'],
            ]);
        }

        $highlightedWords = $section?->highlighted_words ?? ['Pencapaian'];

        return Inertia::render('Admin/Beranda/Statistik', [
            'sectionIndex' => $settings->get('stat_section_index', '03'),
            'eyebrow' => $section->eyebrow ?? 'Dalam Angka',
            'title' => $section->title ?? 'Prestasi &',
            'highlightedWord' => is_array($highlightedWords) ? ($highlightedWords[0] ?? 'Pencapaian') : 'Pencapaian',
            'subtitle' => $section->subtitle ?? 'Angka-angka yang menunjukkan komitmen kami dalam memberikan pendidikan terbaik',
            'sectionCards' => $sectionCards->take(4)->values()->map(fn ($c, $idx) => [
                'numeric_value' => (int) $c->numeric_value,
                'suffix' => $c->suffix ?? '+',
                'label' => $c->label,
                'icon_name' => $c->icon_name ?: ('card-' . ($idx + 1) . '.svg'),
            ])->all(),
            'heroQuickStats' => $heroQuickStats->take(3)->values()->map(fn ($q) => [
                'numeric_value' => (int) $q->numeric_value,
                'suffix' => $q->suffix ?? '+',
                'label' => $q->label,
            ])->all(),
            'autoSyncPrestasi' => (bool) ($settings->get('stat_auto_sync_prestasi', '0')),
            'scrollAnimation' => (bool) ($settings->get('stat_scroll_animation', '1')),
            'prestasiCount' => PrestasiSiswa::count(),
        ]);
    }

    /**
     * Simpan perubahan pengaturan Statistik & Dalam Angka.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'section_index' => ['required', 'string', 'max:10'],
            'eyebrow' => ['required', 'string', 'max:120'],
            'title' => ['required', 'string', 'max:255'],
            'highlighted_word' => ['nullable', 'string', 'max:120'],
            'subtitle' => ['nullable', 'string', 'max:500'],
            'section_cards' => ['required', 'array', 'size:4'],
            'section_cards.*.numeric_value' => ['required', 'integer', 'min:0'],
            'section_cards.*.suffix' => ['nullable', 'string', 'max:10'],
            'section_cards.*.label' => ['required', 'string', 'max:100'],
            'hero_quick' => ['required', 'array', 'size:3'],
            'hero_quick.*.numeric_value' => ['required', 'integer', 'min:0'],
            'hero_quick.*.suffix' => ['nullable', 'string', 'max:10'],
            'hero_quick.*.label' => ['required', 'string', 'max:100'],
        ]);

        $autoSyncPrestasi = $request->boolean('auto_sync_prestasi');
        $scrollAnimation = $request->boolean('scroll_animation');
        $prestasiCount = PrestasiSiswa::count();

        DB::transaction(function () use ($validated, $autoSyncPrestasi, $scrollAnimation, $prestasiCount) {
            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'beranda',
                    'section_code' => '03',
                ],
                [
                    'eyebrow' => $validated['eyebrow'],
                    'title' => $validated['title'],
                    'highlighted_words' => array_values(array_filter([$validated['highlighted_word'] ?? ''])),
                    'subtitle' => $validated['subtitle'] ?? '',
                ]
            );

            PengaturanSitus::setValue('stat_section_index', $validated['section_index'], 'beranda_statistik');
            PengaturanSitus::setValue('stat_auto_sync_prestasi', $autoSyncPrestasi ? '1' : '0', 'beranda_statistik');
            PengaturanSitus::setValue('stat_scroll_animation', $scrollAnimation ? '1' : '0', 'beranda_statistik');

            StatistikMadrasah::where('placement', 'section_stats')->delete();
            foreach ($validated['section_cards'] as $index => $card) {
                $isPrestasiCard = $index === 2;
                $numericValue = ($isPrestasiCard && $autoSyncPrestasi && $prestasiCount > 0)
                    ? $prestasiCount
                    : (int) $card['numeric_value'];

                StatistikMadrasah::create([
                    'placement' => 'section_stats',
                    'icon_name' => 'card-' . ($index + 1) . '.svg',
                    'numeric_value' => $numericValue,
                    'suffix' => trim((string) ($card['suffix'] ?? '+')),
                    'label' => trim($card['label']),
                    'is_auto_synced' => $isPrestasiCard && $autoSyncPrestasi,
                    'sync_source' => $isPrestasiCard ? 'prestasi_siswa' : 'manual',
                    'sort_order' => $index + 1,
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
            ->route('admin.beranda.statistik')
            ->with('success', 'Pengaturan Statistik & Dalam Angka berhasil disimpan.');
    }
}
