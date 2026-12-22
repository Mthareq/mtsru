<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DaftarKetentuanPpdb;
use App\Models\JalurPpdb;
use App\Models\PengaturanSitus;
use App\Models\RincianBiayaPpdb;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class BiayaDaftarUlangController extends Controller
{
    public function edit(Request $request): InertiaResponse
    {
        $tracks = JalurPpdb::orderBy('id')->get();
        $requestedTrackId = (int) $request->query('jalur', 0);
        $selectedTrack = $requestedTrackId > 0
            ? $tracks->firstWhere('id', $requestedTrackId)
            : $tracks->first();

        $isInitialized = $selectedTrack
            ? (bool) PengaturanSitus::getValue('ppdb_biaya_initialized_' . $selectedTrack->id, '0')
            : false;

        $fees = $selectedTrack
            ? RincianBiayaPpdb::where('track_id', $selectedTrack->id)->orderBy('sort_order')->get()->map(fn ($f) => [
                'fee_component' => $f->fee_component,
                'amount_text' => $f->amount_text,
            ])->all()
            : [];

        if (empty($fees) && ! $isInitialized) {
            $fees = [
                ['fee_component' => 'Pendaftaran & seleksi', 'amount_text' => 'Rp250.000'],
                ['fee_component' => 'Pengembangan & seragam', 'amount_text' => 'Rp2.500.000'],
                ['fee_component' => 'Kegiatan tahunan siswa', 'amount_text' => 'Rp750.000'],
                ['fee_component' => 'Tes kesehatan & pemetaan', 'amount_text' => 'Diumumkan kemudian'],
            ];
        }

        $daftarUlang = $selectedTrack
            ? DaftarKetentuanPpdb::where('track_id', $selectedTrack->id)->where('section_type', 'daftar_ulang')->orderBy('sort_order')->pluck('item_text')->all()
            : [];

        if (empty($daftarUlang) && ! $isInitialized) {
            $daftarUlang = [
                'Wajib verifikasi berkas, bayar & daftar ulang sesuai jadwal.',
                'Lewat batas waktu dianggap mengundurkan diri.',
                'Keputusan panitia PSB bersifat final.',
            ];
        }

        return Inertia::render('Admin/Ppdb/BiayaDaftarUlang', [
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
            'fees' => $fees,
            'daftarUlang' => $daftarUlang,
            'waNumber' => PengaturanSitus::getValue('ppdb_wa', '0813 9968 9600'),
            'email' => PengaturanSitus::getValue('ppdb_email', 'info.psb@mtsriyadlululum.sch.id'),
            'website' => PengaturanSitus::getValue('ppdb_website', 'psb.mtsriyadlululum.sch.id'),
            'contactNote' => PengaturanSitus::getValue('ppdb_contact_note', 'Layanan informasi panitia PSB buka Senin–Sabtu pukul 08.00–14.00 WIB.'),
            'disclaimer' => PengaturanSitus::getValue('ppdb_disclaimer', 'Ringkasan ini disusun dari pedoman resmi PSB MTs Riyadlul Ulum. Jika terdapat perbedaan, yang berlaku adalah pedoman resmi panitia.'),
            'syncFee' => (bool) PengaturanSitus::getValue('ppdb_sync_fee', '1'),
            'waDirect' => (bool) PengaturanSitus::getValue('ppdb_wa_direct', '1'),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'track_id' => ['nullable', 'integer'],
            'fees' => ['nullable', 'array'],
            'fees.*.fee_component' => ['required', 'string', 'max:180'],
            'fees.*.amount_text' => ['required', 'string', 'max:120'],
            'daftar_ulang' => ['nullable', 'array'],
            'daftar_ulang.*' => ['required', 'string', 'max:500'],
            'wa_number' => ['nullable', 'string', 'max:50'],
            'email' => ['nullable', 'string', 'max:150'],
            'website' => ['nullable', 'string', 'max:255'],
            'contact_note' => ['nullable', 'string', 'max:500'],
            'disclaimer' => ['nullable', 'string', 'max:1000'],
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

        $syncFee = $request->boolean('sync_fee');
        $waDirect = $request->boolean('wa_direct');

        DB::transaction(function () use ($track, $validated, $syncFee, $waDirect) {
            PengaturanSitus::setValue('ppdb_biaya_initialized_' . $track->id, '1', 'ppdb_biaya');
            PengaturanSitus::setValue('ppdb_wa', trim((string) ($validated['wa_number'] ?? '')), 'ppdb_biaya');
            PengaturanSitus::setValue('ppdb_email', trim((string) ($validated['email'] ?? '')), 'ppdb_biaya');
            PengaturanSitus::setValue('ppdb_website', trim((string) ($validated['website'] ?? '')), 'ppdb_biaya');
            PengaturanSitus::setValue('ppdb_contact_note', trim((string) ($validated['contact_note'] ?? '')), 'ppdb_biaya');
            PengaturanSitus::setValue('ppdb_disclaimer', trim((string) ($validated['disclaimer'] ?? '')), 'ppdb_biaya');
            PengaturanSitus::setValue('ppdb_sync_fee', $syncFee ? '1' : '0', 'ppdb_biaya');
            PengaturanSitus::setValue('ppdb_wa_direct', $waDirect ? '1' : '0', 'ppdb_biaya');

            RincianBiayaPpdb::where('track_id', $track->id)->delete();
            foreach (array_values($validated['fees'] ?? []) as $i => $fee) {
                RincianBiayaPpdb::create([
                    'track_id' => $track->id,
                    'fee_component' => trim($fee['fee_component']),
                    'amount_text' => trim($fee['amount_text']),
                    'sort_order' => $i + 1,
                ]);
            }

            DaftarKetentuanPpdb::where('track_id', $track->id)->where('section_type', 'daftar_ulang')->delete();
            foreach (array_values($validated['daftar_ulang'] ?? []) as $i => $text) {
                DaftarKetentuanPpdb::create([
                    'track_id' => $track->id,
                    'section_type' => 'daftar_ulang',
                    'item_text' => trim($text),
                    'sort_order' => $i + 1,
                ]);
            }
        });

        return redirect()
            ->route('admin.ppdb.biaya', ['jalur' => $track->id])
            ->with('success', 'Rincian Biaya & Daftar Ulang PSB berhasil disimpan.');
    }
}
