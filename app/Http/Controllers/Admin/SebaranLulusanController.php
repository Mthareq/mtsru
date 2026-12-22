<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AngkatanLulusan;
use App\Models\BagianHalaman;
use App\Models\PengaturanSitus;
use App\Models\SebaranLulusan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class SebaranLulusanController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Data Sebaran Lulusan.
     */
    public function edit(Request $request): InertiaResponse
    {
        $batches = AngkatanLulusan::orderByDesc('academic_year')->get();
        $requestedYear = (string) $request->query('tahun', '');

        $selectedBatch = $requestedYear !== ''
            ? $batches->firstWhere('academic_year', $requestedYear)
            : ($batches->firstWhere('is_active', true) ?? $batches->first());

        $section = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '04')
            ->first();

        $academicYears = $batches->pluck('academic_year')->all();
        if (empty($academicYears)) {
            $academicYears = ['2024–2025'];
        }

        $schools = $selectedBatch
            ? $selectedBatch->sebaranLulusans->map(fn ($item) => [
                'school_name' => $item->school_name,
                'category' => $item->category,
                'student_count' => $item->student_count,
            ])->all()
            : [
                ['school_name' => 'MA Riyadlul Ulum', 'category' => 'Swasta', 'student_count' => 122],
                ['school_name' => 'MAN 1 Kota', 'category' => 'Negeri', 'student_count' => 17],
                ['school_name' => 'SMA Negeri 1', 'category' => 'Negeri', 'student_count' => 12],
                ['school_name' => 'SMK Negeri 1', 'category' => 'Negeri', 'student_count' => 7],
                ['school_name' => 'SMA Islam Terpadu', 'category' => 'Swasta', 'student_count' => 6],
                ['school_name' => 'Pondok Pesantren Modern', 'category' => 'Lainnya', 'student_count' => 5],
            ];

        return Inertia::render('Admin/Kelembagaan/SebaranLulusan', [
            'academicYears' => $academicYears,
            'academicYear' => $selectedBatch->academic_year ?? '2024–2025',
            'headingTitle' => $section->title ?? 'Ke mana lulusan kami melanjutkan.',
            'totalGraduates' => $selectedBatch->total_graduates ?? 221,
            'negeriCount' => $selectedBatch->negeri_count ?? 17,
            'swastaCount' => $selectedBatch->swasta_count ?? 161,
            'abroadCount' => $selectedBatch->abroad_count ?? 2,
            'otherCount' => $selectedBatch->other_count ?? 41,
            'schools' => $schools,
            'highlightTop' => (bool) PengaturanSitus::getValue('sebaran_highlight_top', '1'),
            'autoPercent' => (bool) PengaturanSitus::getValue('sebaran_auto_percent', '1'),
        ]);
    }

    /**
     * Simpan perubahan Data Sebaran Lulusan.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'academic_year' => ['required', 'string', 'max:30'],
            'heading_title' => ['required', 'string', 'max:255'],
            'total_graduates' => ['required', 'integer', 'min:1'],
            'negeri_count' => ['required', 'integer', 'min:0'],
            'swasta_count' => ['required', 'integer', 'min:0'],
            'abroad_count' => ['required', 'integer', 'min:0'],
            'other_count' => ['required', 'integer', 'min:0'],
            'schools' => ['required', 'array', 'min:1'],
            'schools.*.school_name' => ['required', 'string', 'max:180'],
            'schools.*.category' => ['required', 'in:Negeri,Swasta,Luar Negeri,Lainnya'],
            'schools.*.student_count' => ['required', 'integer', 'min:0'],
        ]);

        $highlightTop = $request->boolean('highlight_top');
        $autoPercent = $request->boolean('auto_percent');

        DB::transaction(function () use ($validated, $highlightTop, $autoPercent) {
            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'tentang',
                    'section_code' => '04',
                ],
                [
                    'eyebrow' => 'Sebaran Lulusan',
                    'title' => trim($validated['heading_title']),
                ]
            );

            PengaturanSitus::setValue('sebaran_highlight_top', $highlightTop ? '1' : '0', 'kelembagaan_sebaran');
            PengaturanSitus::setValue('sebaran_auto_percent', $autoPercent ? '1' : '0', 'kelembagaan_sebaran');

            $batch = AngkatanLulusan::updateOrCreate(
                ['academic_year' => trim($validated['academic_year'])],
                [
                    'total_graduates' => (int) $validated['total_graduates'],
                    'negeri_count' => (int) $validated['negeri_count'],
                    'swasta_count' => (int) $validated['swasta_count'],
                    'abroad_count' => (int) $validated['abroad_count'],
                    'other_count' => (int) $validated['other_count'],
                    'is_active' => true,
                ]
            );

            SebaranLulusan::where('batch_id', $batch->id)->delete();
            foreach ($validated['schools'] as $school) {
                SebaranLulusan::create([
                    'batch_id' => $batch->id,
                    'school_name' => trim($school['school_name']),
                    'category' => $school['category'],
                    'student_count' => (int) $school['student_count'],
                ]);
            }
        });

        return redirect()
            ->route('admin.kelembagaan.sebaran', ['tahun' => trim($validated['academic_year'])])
            ->with('success', 'Data Sebaran Lulusan berhasil disimpan.');
    }
}
