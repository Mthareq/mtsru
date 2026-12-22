<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AlurPendaftaranPpdb;
use App\Models\DaftarKetentuanPpdb;
use App\Models\JalurPpdb;
use App\Models\MateriTesPpdb;
use App\Models\PengaturanSitus;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class SyaratMateriController extends Controller
{
    public function editSyarat(Request $request): InertiaResponse
    {
        return $this->renderPage($request, 'syarat');
    }

    public function editMateri(Request $request): InertiaResponse
    {
        return $this->renderPage($request, 'materi');
    }

    private function renderPage(Request $request, string $activeTab): InertiaResponse
    {
        $tracks = JalurPpdb::orderBy('id')->get();
        $requestedTrackId = (int) $request->query('jalur', 0);
        $selectedTrack = $requestedTrackId > 0
            ? $tracks->firstWhere('id', $requestedTrackId)
            : $tracks->first();

        $isInitialized = $selectedTrack
            ? (bool) PengaturanSitus::getValue('ppdb_syarat_initialized_' . $selectedTrack->id, '0')
            : false;

        $syarat = $selectedTrack
            ? DaftarKetentuanPpdb::where('track_id', $selectedTrack->id)->where('section_type', 'syarat')->orderBy('sort_order')->pluck('item_text')->all()
            : [];
        if (empty($syarat) && ! $isInitialized) {
            $syarat = [
                'Lulusan SD, MI, Paket A, atau sederajat.',
                'Lulus tahun 2026 atau 2027.',
                'Usia maksimal 15 tahun pada 12 Juli 2027.',
                'Belum dinyatakan lulus PSB Jalur Prestasi.',
            ];
        }

        $alur = $selectedTrack
            ? AlurPendaftaranPpdb::where('track_id', $selectedTrack->id)->orderBy('sort_order')->pluck('step_description')->all()
            : [];
        if (empty($alur) && ! $isInitialized) {
            $alur = [
                'Buat akun di psb.mtsriyadlululum.sch.id selama masa pendaftaran.',
                'Pilih jalur pendaftaran yang sesuai.',
                'Isi biodata calon peserta hingga mendapat username dan password.',
                'Lengkapi formulir dan unggah berkas dengan benar.',
                'Lakukan konfirmasi biaya pendaftaran sesuai petunjuk.',
                'Cetak Kartu Peserta PSB (wajib dibawa saat tes).',
            ];
        }

        $materi = $selectedTrack
            ? MateriTesPpdb::where('track_id', $selectedTrack->id)->orderBy('sort_order')->get()->map(fn ($m) => [
                'subject_name' => $m->subject_name,
                'coverage_description' => $m->coverage_description,
            ])->all()
            : [];
        if (empty($materi) && ! $isInitialized) {
            $materi = [
                ['subject_name' => 'Matematika & Logika', 'coverage_description' => 'Bilangan, aljabar dasar, geometri, penalaran'],
                ['subject_name' => 'Literasi & Bacaan', 'coverage_description' => 'Pemahaman teks bahasa Indonesia & dasar PAI'],
                ['subject_name' => 'Baca Tulis Al-Qur\'an', 'coverage_description' => 'Kelancaran membaca dan dasar tajwid'],
            ];
        }

        $ketentuanTes = $selectedTrack
            ? DaftarKetentuanPpdb::where('track_id', $selectedTrack->id)->where('section_type', 'ketentuan_tes')->orderBy('sort_order')->pluck('item_text')->all()
            : [];
        if (empty($ketentuanTes) && ! $isInitialized) {
            $ketentuanTes = [
                'Wajib ikut simulasi & hadir 30 menit lebih awal sebelum ujian dimulai.',
            ];
        }

        return Inertia::render('Admin/Ppdb/SyaratMateri', [
            'activeTab' => $activeTab,
            'tracks' => $tracks->map(fn ($t) => [
                'id' => $t->id,
                'sub_label' => $t->sub_label,
                'track_code' => $t->track_code,
            ])->values()->all(),
            'selectedTrack' => $selectedTrack ? [
                'id' => $selectedTrack->id,
                'sub_label' => $selectedTrack->sub_label,
                'track_code' => $selectedTrack->track_code,
            ] : null,
            'syarat' => $syarat,
            'alur' => $alur,
            'materi' => $materi,
            'ketentuanTes' => $ketentuanTes,
            'tutorialNote' => PengaturanSitus::getValue('ppdb_tutorial_note', 'Video tutorial pendaftaran tersedia di kanal YouTube resmi MTs Riyadlul Ulum.'),
            'tutorialUrl' => PengaturanSitus::getValue('ppdb_tutorial_url', 'https://youtube.com/@mtsriyadlululum'),
            'showTutorial' => (bool) PengaturanSitus::getValue('ppdb_show_tutorial', '1'),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'track_id' => ['nullable', 'integer'],
            'active_tab' => ['nullable', 'in:syarat,materi'],
            'syarat' => ['nullable', 'array'],
            'syarat.*' => ['required', 'string', 'max:500'],
            'alur' => ['nullable', 'array'],
            'alur.*' => ['required', 'string', 'max:500'],
            'materi' => ['nullable', 'array'],
            'materi.*.subject_name' => ['required', 'string', 'max:120'],
            'materi.*.coverage_description' => ['required', 'string', 'max:255'],
            'ketentuan_tes' => ['nullable', 'array'],
            'ketentuan_tes.*' => ['nullable', 'string', 'max:500'],
            'tutorial_note' => ['nullable', 'string', 'max:255'],
            'tutorial_url' => ['nullable', 'string', 'max:500'],
        ]);

        $track = ! empty($validated['track_id'])
            ? JalurPpdb::find($validated['track_id'])
            : JalurPpdb::first();

        if (! $track) {
            $track = JalurPpdb::create([
                'academic_year' => PengaturanSitus::getValue('ppdb_academic_year', 'TP 2027/2028'),
                'track_code' => 'tes',
                'tab_title' => 'Pedoman PSB Jalur Tes',
                'sub_label' => 'Jalur Tes · TP 2027/2028',
                'summary' => 'Seleksi penerimaan peserta didik baru MTs Riyadlul Ulum.',
                'portal_url' => 'https://psb.mtsriyadlululum.sch.id',
                'is_open' => true,
            ]);
        }

        $showTutorial = $request->boolean('show_tutorial');
        $ketentuan = collect($validated['ketentuan_tes'] ?? [])->map(fn ($v) => trim((string) $v))->filter()->values()->all();

        DB::transaction(function () use ($track, $validated, $showTutorial, $ketentuan) {
            PengaturanSitus::setValue('ppdb_syarat_initialized_' . $track->id, '1', 'ppdb_syarat');
            PengaturanSitus::setValue('ppdb_tutorial_note', trim((string) ($validated['tutorial_note'] ?? '')), 'ppdb_syarat');
            PengaturanSitus::setValue('ppdb_tutorial_url', trim((string) ($validated['tutorial_url'] ?? '')), 'ppdb_syarat');
            PengaturanSitus::setValue('ppdb_show_tutorial', $showTutorial ? '1' : '0', 'ppdb_syarat');

            DaftarKetentuanPpdb::where('track_id', $track->id)->where('section_type', 'syarat')->delete();
            foreach (array_values($validated['syarat'] ?? []) as $i => $text) {
                DaftarKetentuanPpdb::create([
                    'track_id' => $track->id,
                    'section_type' => 'syarat',
                    'item_text' => trim($text),
                    'sort_order' => $i + 1,
                ]);
            }

            AlurPendaftaranPpdb::where('track_id', $track->id)->delete();
            foreach (array_values($validated['alur'] ?? []) as $i => $step) {
                AlurPendaftaranPpdb::create([
                    'track_id' => $track->id,
                    'step_description' => trim($step),
                    'sort_order' => $i + 1,
                ]);
            }

            MateriTesPpdb::where('track_id', $track->id)->delete();
            foreach (array_values($validated['materi'] ?? []) as $i => $m) {
                MateriTesPpdb::create([
                    'track_id' => $track->id,
                    'subject_name' => trim($m['subject_name']),
                    'coverage_description' => trim($m['coverage_description']),
                    'sort_order' => $i + 1,
                ]);
            }

            DaftarKetentuanPpdb::where('track_id', $track->id)->where('section_type', 'ketentuan_tes')->delete();
            foreach ($ketentuan as $i => $text) {
                DaftarKetentuanPpdb::create([
                    'track_id' => $track->id,
                    'section_type' => 'ketentuan_tes',
                    'item_text' => $text,
                    'sort_order' => $i + 1,
                ]);
            }
        });

        $route = ($validated['active_tab'] ?? 'syarat') === 'materi' ? 'admin.ppdb.materi' : 'admin.ppdb.syarat';

        return redirect()
            ->route($route, ['jalur' => $track->id])
            ->with('success', 'Pengaturan Syarat, Alur & Materi Tes PSB berhasil disimpan.');
    }
}
