<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\JalurPpdb;
use App\Models\PengaturanSitus;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PanduanJalurController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Panduan & Jalur PSB.
     */
    public function edit(): InertiaResponse
    {
        $hero = BagianHalaman::where('page_slug', 'ppdb')
            ->where('section_code', 'hero')
            ->first();

        $academicYear = PengaturanSitus::getValue('ppdb_academic_year', 'TP 2027/2028');
        $isPublished = (bool) PengaturanSitus::getValue('ppdb_published', '1');
        $flipbookUrl = PengaturanSitus::getValue('ppdb_flipbook_url', 'https://flipbook.mtsriyadlululum.sch.id/ppdb-2027');

        $jalurTes = JalurPpdb::where('track_code', 'tes')->latest('id')->first();
        $jalurPrestasi = JalurPpdb::where('track_code', 'prestasi')->latest('id')->first();

        $prestasiCover = $jalurPrestasi->cover_image ?? 'images/admin/hero/lobby-default.png';
        $tesPdf = $jalurTes->pdf_file_url ?? '';
        $prestasiPdf = $jalurPrestasi->pdf_file_url ?? '';

        return Inertia::render('Admin/Ppdb/PanduanJalur', [
            'isPublished' => $isPublished,
            'academicYear' => $academicYear,
            'eyebrow' => $hero->eyebrow ?? 'Penerimaan Siswa Baru · Jenjang MTs',
            'title' => $hero->title ?? 'Panduan PSB',
            'ctaLabel' => $hero->cta_label ?? 'Daftar di website PSB',
            'subtitle' => $hero->subtitle ?? 'Ringkasan pedoman resmi yang bisa langsung dibaca di sini, tanpa membalik halaman flipbook.',
            'ctaUrl' => $hero->cta_url ?? 'https://psb.mtsriyadlululum.sch.id',
            'flipbookUrl' => $jalurTes->flipbook_url ?? $flipbookUrl,
            'tes' => [
                'tab_title' => $jalurTes->tab_title ?? 'Pedoman PSB Jalur Tes',
                'sub_label' => $jalurTes->sub_label ?? 'Jalur Tes · ' . $academicYear,
                'summary' => $jalurTes->summary ?? 'PSB Jalur Tes adalah seleksi reguler yang dilaksanakan serentak untuk calon peserta didik baru MTs Riyadlul Ulum.',
                'pdf_filename' => $tesPdf ? basename($tesPdf) : 'Pedoman-PSB-Jalur-Tes.pdf',
                'is_open' => $jalurTes ? (bool) $jalurTes->is_open : true,
            ],
            'prestasi' => [
                'tab_title' => $jalurPrestasi->tab_title ?? 'Pedoman PSB Jalur Prestasi',
                'sub_label' => $jalurPrestasi->sub_label ?? 'Jalur Prestasi · ' . $academicYear,
                'summary' => $jalurPrestasi->summary ?? 'PSB Jalur Prestasi ditujukan bagi calon siswa berprestasi di bidang akademik, keagamaan, olahraga, maupun seni.',
                'cover_image_url' => asset($prestasiCover),
                'cover_filename' => basename($prestasiCover),
                'pdf_filename' => $prestasiPdf ? basename($prestasiPdf) : 'Pedoman-PSB-Prestasi.pdf',
                'is_open' => $jalurPrestasi ? (bool) $jalurPrestasi->is_open : true,
            ],
        ]);
    }

    /**
     * Simpan perubahan pengaturan Panduan & Jalur PSB.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'academic_year' => ['required', 'string', 'max:30'],
            'eyebrow' => ['required', 'string', 'max:120'],
            'title' => ['required', 'string', 'max:255'],
            'cta_label' => ['required', 'string', 'max:100'],
            'subtitle' => ['nullable', 'string', 'max:1000'],
            'cta_url' => ['required', 'string', 'max:500'],
            'flipbook_url' => ['nullable', 'string', 'max:500'],
            'tes.tab_title' => ['required', 'string', 'max:120'],
            'tes.sub_label' => ['required', 'string', 'max:120'],
            'tes.summary' => ['required', 'string', 'max:2000'],
            'prestasi.tab_title' => ['required', 'string', 'max:120'],
            'prestasi.sub_label' => ['required', 'string', 'max:120'],
            'prestasi.summary' => ['required', 'string', 'max:2000'],
            'prestasi_cover_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'tes_pdf_file' => ['nullable', 'mimes:pdf', 'max:10240'],
            'prestasi_pdf_file' => ['nullable', 'mimes:pdf', 'max:10240'],
        ]);

        $academicYear = trim($validated['academic_year']);
        $jalurTesExisting = JalurPpdb::where('track_code', 'tes')->latest('id')->first();
        $jalurPrestasiExisting = JalurPpdb::where('track_code', 'prestasi')->latest('id')->first();

        $prestasiCover = $jalurPrestasiExisting->cover_image ?? 'images/admin/hero/lobby-default.png';
        if ($request->hasFile('prestasi_cover_file')) {
            $img = $request->file('prestasi_cover_file');
            $imgName = 'brosur-prestasi-' . time() . '.' . $img->getClientOriginalExtension();
            $imgDir = public_path('images/admin/ppdb');
            if (! is_dir($imgDir)) {
                mkdir($imgDir, 0755, true);
            }
            $img->move($imgDir, $imgName);
            $prestasiCover = 'images/admin/ppdb/' . $imgName;
        }

        $pdfDir = public_path('files/ppdb');
        if (! is_dir($pdfDir)) {
            mkdir($pdfDir, 0755, true);
        }

        $tesPdf = $jalurTesExisting->pdf_file_url ?? '';
        if ($request->hasFile('tes_pdf_file')) {
            $pdf = $request->file('tes_pdf_file');
            $pdfName = 'Pedoman-PSB-Jalur-Tes-' . time() . '.pdf';
            $pdf->move($pdfDir, $pdfName);
            $tesPdf = 'files/ppdb/' . $pdfName;
        }

        $prestasiPdf = $jalurPrestasiExisting->pdf_file_url ?? '';
        if ($request->hasFile('prestasi_pdf_file')) {
            $pdf = $request->file('prestasi_pdf_file');
            $pdfName = 'Pedoman-PSB-Prestasi-' . time() . '.pdf';
            $pdf->move($pdfDir, $pdfName);
            $prestasiPdf = 'files/ppdb/' . $pdfName;
        }

        DB::transaction(function () use ($validated, $request, $academicYear, $prestasiCover, $tesPdf, $prestasiPdf) {
            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'ppdb',
                    'section_code' => 'hero',
                ],
                [
                    'eyebrow' => trim($validated['eyebrow']),
                    'title' => trim($validated['title']),
                    'subtitle' => trim((string) ($validated['subtitle'] ?? '')),
                    'cta_label' => trim($validated['cta_label']),
                    'cta_url' => trim($validated['cta_url']),
                ]
            );

            PengaturanSitus::setValue('ppdb_published', $request->boolean('is_published') ? '1' : '0', 'ppdb_panduan');
            PengaturanSitus::setValue('ppdb_academic_year', $academicYear, 'ppdb_panduan');
            PengaturanSitus::setValue('ppdb_flipbook_url', trim((string) ($validated['flipbook_url'] ?? '')), 'ppdb_panduan');

            JalurPpdb::updateOrCreate(
                [
                    'academic_year' => $academicYear,
                    'track_code' => 'tes',
                ],
                [
                    'tab_title' => trim($validated['tes']['tab_title']),
                    'sub_label' => trim($validated['tes']['sub_label']),
                    'summary' => trim($validated['tes']['summary']),
                    'pdf_file_url' => $tesPdf ?: null,
                    'flipbook_url' => trim((string) ($validated['flipbook_url'] ?? '')) ?: null,
                    'portal_url' => trim($validated['cta_url']),
                    'is_open' => $request->boolean('tes_is_open'),
                ]
            );

            JalurPpdb::updateOrCreate(
                [
                    'academic_year' => $academicYear,
                    'track_code' => 'prestasi',
                ],
                [
                    'tab_title' => trim($validated['prestasi']['tab_title']),
                    'sub_label' => trim($validated['prestasi']['sub_label']),
                    'summary' => trim($validated['prestasi']['summary']),
                    'cover_image' => $prestasiCover,
                    'pdf_file_url' => $prestasiPdf ?: null,
                    'flipbook_url' => trim((string) ($validated['flipbook_url'] ?? '')) ?: null,
                    'portal_url' => trim($validated['cta_url']),
                    'is_open' => $request->boolean('prestasi_is_open'),
                ]
            );
        });

        return redirect()
            ->route('admin.ppdb.panduan')
            ->with('success', 'Pengaturan Jalur & Dokumen Panduan PSB berhasil disimpan.');
    }
}
