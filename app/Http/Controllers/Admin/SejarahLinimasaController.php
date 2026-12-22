<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\PengaturanSitus;
use App\Models\SejarahLinimasa;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class SejarahLinimasaController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Sejarah & Linimasa Sekolah.
     */
    public function edit(): InertiaResponse
    {
        $section = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '03')
            ->first();

        $sectionIndex = PengaturanSitus::getValue('sejarah_section_index', '03');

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

        $bannerImage = $section->banner_image ?? 'images/admin/hero/lobby-default.png';

        return Inertia::render('Admin/Kelembagaan/SejarahLinimasa', [
            'sectionIndex' => $sectionIndex,
            'sectionTitle' => $section->eyebrow ?? 'Sejarah',
            'headingTitle' => $section->title ?? 'Tumbuh dan Mengabdi.',
            'subtitle' => $section->subtitle ?? 'Perjalanan MTS Riyadlul Ulum dalam memberikan pendidikan berkualitas dan berkarakter islami.',
            'bannerImageUrl' => asset($bannerImage),
            'bannerFilename' => basename($bannerImage),
            'milestones' => $milestones,
        ]);
    }

    /**
     * Simpan perubahan pengaturan Sejarah & Linimasa Sekolah.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'section_index' => ['required', 'string', 'max:10'],
            'section_title' => ['required', 'string', 'max:120'],
            'heading_title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:1000'],
            'milestones' => ['required', 'array', 'min:1'],
            'milestones.*.year' => ['required', 'string', 'max:20'],
            'milestones.*.phase_title' => ['required', 'string', 'max:150'],
            'milestones.*.description' => ['required', 'string', 'max:2000'],
            'banner_image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
        ]);

        $section = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '03')
            ->first();

        $bannerPath = $section->banner_image ?? 'images/admin/hero/lobby-default.png';

        if ($request->hasFile('banner_image_file')) {
            $file = $request->file('banner_image_file');
            $filename = 'sejarah-' . time() . '.' . $file->getClientOriginalExtension();
            $destination = public_path('images/admin/kelembagaan');
            if (! is_dir($destination)) {
                mkdir($destination, 0755, true);
            }
            $file->move($destination, $filename);
            $bannerPath = 'images/admin/kelembagaan/' . $filename;
        }

        DB::transaction(function () use ($validated, $bannerPath) {
            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'tentang',
                    'section_code' => '03',
                ],
                [
                    'eyebrow' => trim($validated['section_title']),
                    'title' => trim($validated['heading_title']),
                    'subtitle' => trim((string) ($validated['subtitle'] ?? '')),
                    'banner_image' => $bannerPath,
                ]
            );

            PengaturanSitus::setValue('sejarah_section_index', trim($validated['section_index']), 'kelembagaan_sejarah');

            SejarahLinimasa::query()->delete();
            foreach (array_values($validated['milestones']) as $index => $item) {
                SejarahLinimasa::create([
                    'year' => trim($item['year']),
                    'phase_title' => trim($item['phase_title']),
                    'description' => trim($item['description']),
                    'sort_order' => $index + 1,
                ]);
            }
        });

        return redirect()
            ->route('admin.kelembagaan.sejarah')
            ->with('success', 'Pengaturan Sejarah & Linimasa Sekolah berhasil disimpan.');
    }
}
