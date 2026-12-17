<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\MisiMadrasah;
use App\Models\PengaturanSitus;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\View\View;

class VisiMisiController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Visi & Misi Sekolah.
     */
    public function edit(): View
    {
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

        return view('admin.kelembagaan.visi-misi', [
            'sectionIndex' => $sectionIndex,
            'sectionTitle' => $visiSection->eyebrow ?? 'Visi Sekolah',
            'visionText' => $visiSection->title ?? 'Menciptakan lingkungan pendidikan yang positif, bersemangat, serta menginspirasi yang menghargai dan mendorong peserta didik menjadi pembelajar sepanjang hayat.',
            'highlightedWords' => $highlightedWords,
            'bannerImage' => $visiSection->banner_image ?? 'images/admin/hero/lobby-default.png',
            'missionHeading' => $misiSection->title ?? 'Delapan langkah mewujudkan visi.',
            'missionSubheading' => $misiSection->subtitle ?? 'Komitmen yang menjadi pegangan seluruh civitas madrasah.',
            'missions' => $missions,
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
        ]);

        $visiSection = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '01')
            ->first();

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

        DB::transaction(function () use ($validated, $bannerPath, $highlightedWords, $missions) {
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
