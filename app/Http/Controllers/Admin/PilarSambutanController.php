<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\PengaturanSitus;
use App\Models\PilarKeunggulan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PilarSambutanController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Pilar Keunggulan & Sambutan.
     */
    public function edit(): InertiaResponse
    {
        $section = BagianHalaman::where('page_slug', 'beranda')
            ->where('section_code', '01')
            ->first();

        $settings = PengaturanSitus::where('group_name', 'beranda_pilar')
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

        $highlightedWords = $section?->highlighted_words;
        if (! is_array($highlightedWords)) {
            $highlightedWords = ['positif,', 'menginspirasi.'];
        }

        $kepalaPhoto = $section->banner_image ?? 'images/admin/pilar/kepala-default.png';

        return Inertia::render('Admin/Beranda/PilarSambutan', [
            'sectionIndex' => $settings->get('pilar_section_index', '01'),
            'sectionTitle' => $section->eyebrow ?? 'Visi Kami',
            'visionStatement' => $section->title ?? 'Menciptakan lingkungan pendidikan yang positif, bersemangat, serta menginspirasi.',
            'highlightedWords' => array_values($highlightedWords),
            'subtitle' => $section->subtitle ?? 'Lingkungan yang menghargai dan mendorong peserta didik menjadi pembelajar sepanjang hayat.',
            'ctaLabel' => $section->cta_label ?? 'Tentang Sekolah',
            'ctaUrl' => $section->cta_url ?? '/tentang-kami',
            'kepalaPhotoUrl' => asset($kepalaPhoto),
            'kepalaJabatan' => $settings->get('kepala_jabatan', 'Kepala Madrasah MTS Riyadlul Ulum'),
            'kepalaNama' => $settings->get('kepala_nama', 'Drs. H. Ahmad Fauzi, M.Pd.'),
            'pillars' => $pillars->take(4)->values()->map(fn ($p, $idx) => [
                'icon_name' => $p->icon_name ?: ('pilar-' . ($idx + 1) . '.svg'),
                'title' => $p->title,
                'description' => $p->description,
            ])->all(),
        ]);
    }

    /**
     * Simpan perubahan pengaturan Pilar Keunggulan & Sambutan.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'section_index' => ['required', 'string', 'max:10'],
            'section_title' => ['required', 'string', 'max:120'],
            'vision_statement' => ['required', 'string', 'max:255'],
            'highlighted_words' => ['nullable', 'array'],
            'highlighted_words.*' => ['nullable', 'string', 'max:80'],
            'subtitle' => ['nullable', 'string', 'max:1000'],
            'cta_label' => ['nullable', 'string', 'max:100'],
            'cta_url' => ['nullable', 'string', 'max:500'],
            'kepala_jabatan' => ['required', 'string', 'max:150'],
            'kepala_nama' => ['required', 'string', 'max:150'],
            'pillars' => ['required', 'array', 'size:4'],
            'pillars.*.title' => ['required', 'string', 'max:120'],
            'pillars.*.description' => ['required', 'string', 'max:255'],
            'kepala_photo_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
        ]);

        $section = BagianHalaman::where('page_slug', 'beranda')
            ->where('section_code', '01')
            ->first();

        $photoPath = $section->banner_image ?? 'images/admin/pilar/kepala-default.png';

        if ($request->hasFile('kepala_photo_file')) {
            $file = $request->file('kepala_photo_file');
            $filename = 'kepala-' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/admin/pilar'), $filename);
            $photoPath = 'images/admin/pilar/' . $filename;
        }

        $highlightedWords = collect($validated['highlighted_words'] ?? [])
            ->map(fn ($word) => trim((string) $word))
            ->filter()
            ->values()
            ->all();

        DB::transaction(function () use ($validated, $photoPath, $highlightedWords) {
            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'beranda',
                    'section_code' => '01',
                ],
                [
                    'eyebrow' => $validated['section_title'],
                    'title' => $validated['vision_statement'],
                    'highlighted_words' => $highlightedWords,
                    'subtitle' => $validated['subtitle'] ?? '',
                    'banner_image' => $photoPath,
                    'cta_label' => $validated['cta_label'] ?? '',
                    'cta_url' => $validated['cta_url'] ?? '',
                ]
            );

            PengaturanSitus::setValue('pilar_section_index', $validated['section_index'], 'beranda_pilar');
            PengaturanSitus::setValue('kepala_jabatan', $validated['kepala_jabatan'], 'beranda_pilar');
            PengaturanSitus::setValue('kepala_nama', $validated['kepala_nama'], 'beranda_pilar');

            PilarKeunggulan::query()->delete();
            foreach ($validated['pillars'] as $index => $pillar) {
                PilarKeunggulan::create([
                    'icon_name' => 'pilar-' . ($index + 1) . '.svg',
                    'title' => trim($pillar['title']),
                    'description' => trim($pillar['description']),
                    'sort_order' => $index + 1,
                ]);
            }
        });

        return redirect()
            ->route('admin.beranda.pilar')
            ->with('success', 'Pengaturan Pilar Keunggulan & Sambutan berhasil disimpan.');
    }
}
