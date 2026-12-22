<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\JadwalPpdb;
use App\Models\JalurPpdb;
use App\Models\KartuRingkasanPpdb;
use App\Models\PengaturanSitus;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class JadwalLinimasaController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Jadwal & Linimasa PSB.
     */
    public function edit(Request $request): InertiaResponse
    {
        $tracks = JalurPpdb::orderBy('id')->get();
        $requestedTrackId = (int) $request->query('jalur', 0);

        $selectedTrack = $requestedTrackId > 0
            ? $tracks->firstWhere('id', $requestedTrackId)
            : $tracks->first();

        $cardsInitialized = $selectedTrack
            ? (bool) PengaturanSitus::getValue('ppdb_cards_initialized_' . $selectedTrack->id, '0')
            : false;

        $cards = $selectedTrack
            ? KartuRingkasanPpdb::where('track_id', $selectedTrack->id)->orderBy('sort_order')->orderBy('id')->get()->map(fn ($c) => [
                'label' => $c->label,
                'value_text' => $c->value_text,
            ])->all()
            : [];

        if (empty($cards) && ! $cardsInitialized) {
            $cards = [
                ['label' => 'Pendaftaran', 'value_text' => '15 Des 2026 – 20 Jan 2027'],
                ['label' => 'Tes seleksi', 'value_text' => 'Minggu, 31 Jan 2027'],
                ['label' => 'Pengumuman', 'value_text' => '10 Feb 2027'],
                ['label' => 'Biaya daftar', 'value_text' => 'Rp600.000'],
            ];
        }

        $schedules = $selectedTrack
            ? JadwalPpdb::where('track_id', $selectedTrack->id)->orderBy('sort_order')->orderBy('id')->get()->map(fn ($s) => [
                'date_label' => $s->date_label,
                'event_title' => $s->event_title,
                'venue_detail' => $s->venue_detail,
            ])->all()
            : [];

        if (empty($schedules)) {
            $schedules = [
                ['date_label' => '15 Des 2026 – 20 Jan 2027', 'event_title' => 'Pendaftaran online', 'venue_detail' => 'Melalui psb.mtsriyadlululum.sch.id'],
                ['date_label' => 'Sabtu, 23 Jan 2027', 'event_title' => 'Simulasi tes daring', 'venue_detail' => 'Dari rumah, 08.00–20.00 WIB'],
                ['date_label' => 'Minggu, 31 Jan 2027', 'event_title' => 'Tes seleksi', 'venue_detail' => 'Di MTs Riyadlul Ulum, 08.00–12.00 WIB'],
                ['date_label' => '10 Feb 2027', 'event_title' => 'Pengumuman hasil seleksi', 'venue_detail' => 'Online di website PSB'],
                ['date_label' => '12 – 13 Feb 2027', 'event_title' => 'Tes kesehatan & wawancara', 'venue_detail' => 'Kampus MTs Riyadlul Ulum, 08.00–14.00 WIB'],
                ['date_label' => '15 – 22 Feb 2027', 'event_title' => 'Pembayaran administrasi', 'venue_detail' => 'Melalui Virtual Account / Tata Usaha'],
                ['date_label' => '16 – 22 Feb 2027', 'event_title' => 'Daftar ulang', 'venue_detail' => 'Verifikasi berkas di madrasah'],
            ];
        }

        return Inertia::render('Admin/Ppdb/JadwalLinimasa', [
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
            'cards' => $cards,
            'schedules' => $schedules,
            'highlightOngoing' => (bool) PengaturanSitus::getValue('ppdb_highlight_ongoing', '1'),
            'showVenue' => (bool) PengaturanSitus::getValue('ppdb_show_venue', '1'),
        ]);
    }

    /**
     * Simpan perubahan Jadwal & Linimasa PSB.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'track_id' => ['nullable', 'integer'],
            'cards' => ['nullable', 'array'],
            'cards.*.label' => ['required', 'string', 'max:80'],
            'cards.*.value_text' => ['required', 'string', 'max:120'],
            'schedules' => ['required', 'array', 'min:1'],
            'schedules.*.date_label' => ['required', 'string', 'max:120'],
            'schedules.*.event_title' => ['required', 'string', 'max:180'],
            'schedules.*.venue_detail' => ['nullable', 'string', 'max:255'],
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

        $highlightOngoing = $request->boolean('highlight_ongoing');
        $showVenue = $request->boolean('show_venue');

        DB::transaction(function () use ($track, $validated, $highlightOngoing, $showVenue) {
            PengaturanSitus::setValue('ppdb_highlight_ongoing', $highlightOngoing ? '1' : '0', 'ppdb_jadwal');
            PengaturanSitus::setValue('ppdb_show_venue', $showVenue ? '1' : '0', 'ppdb_jadwal');
            PengaturanSitus::setValue('ppdb_cards_initialized_' . $track->id, '1', 'ppdb_jadwal');

            KartuRingkasanPpdb::where('track_id', $track->id)->delete();
            foreach (array_values($validated['cards'] ?? []) as $index => $card) {
                KartuRingkasanPpdb::create([
                    'track_id' => $track->id,
                    'label' => trim($card['label']),
                    'value_text' => trim($card['value_text']),
                    'sort_order' => $index + 1,
                ]);
            }

            JadwalPpdb::where('track_id', $track->id)->delete();
            foreach (array_values($validated['schedules']) as $index => $item) {
                JadwalPpdb::create([
                    'track_id' => $track->id,
                    'date_label' => trim($item['date_label']),
                    'event_title' => trim($item['event_title']),
                    'venue_detail' => trim((string) ($item['venue_detail'] ?? '')),
                    'sort_order' => $index + 1,
                ]);
            }
        });

        return redirect()
            ->route('admin.ppdb.jadwal', ['jalur' => $track->id])
            ->with('success', 'Jadwal & Linimasa PSB berhasil disimpan.');
    }
}
