<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\AlurPendaftaranPpdb;
use App\Models\BagianHalaman;
use App\Models\DaftarKetentuanPpdb;
use App\Models\JadwalPpdb;
use App\Models\JalurPpdb;
use App\Models\KartuRingkasanPpdb;
use App\Models\MateriTesPpdb;
use App\Models\PengaturanSitus;
use App\Models\RincianBiayaPpdb;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class PpdbController extends Controller
{
    public function index(): InertiaResponse
    {
        $hero = BagianHalaman::where('page_slug', 'ppdb')
            ->where('section_code', 'hero')
            ->first();

        $academicYear = PengaturanSitus::getValue('ppdb_academic_year', 'TP 2027/2028');
        $isPublished = (bool) PengaturanSitus::getValue('ppdb_published', '1');
        $flipbookUrl = PengaturanSitus::getValue('ppdb_flipbook_url', 'https://flipbook.mtsriyadlululum.sch.id/ppdb-2027');

        $highlightOngoing = (bool) PengaturanSitus::getValue('ppdb_highlight_ongoing', '1');
        $showVenue = (bool) PengaturanSitus::getValue('ppdb_show_venue', '1');
        $tutorialNote = PengaturanSitus::getValue('ppdb_tutorial_note', 'Video tutorial pendaftaran tersedia di kanal YouTube resmi MTs Riyadlul Ulum.');
        $tutorialUrl = PengaturanSitus::getValue('ppdb_tutorial_url', 'https://youtube.com/@mtsriyadlululum');
        $showTutorial = (bool) PengaturanSitus::getValue('ppdb_show_tutorial', '1');

        $tracks = JalurPpdb::where('is_open', true)->orderBy('id')->get();

        $formattedTracks = $tracks->map(function ($track) {
            $cardsInitialized = (bool) PengaturanSitus::getValue('ppdb_cards_initialized_' . $track->id, '0');
            $syaratInitialized = (bool) PengaturanSitus::getValue('ppdb_syarat_initialized_' . $track->id, '0');
            $biayaInitialized = (bool) PengaturanSitus::getValue('ppdb_biaya_initialized_' . $track->id, '0');

            $cards = KartuRingkasanPpdb::where('track_id', $track->id)
                ->orderBy('sort_order')
                ->get(['label', 'value_text'])
                ->toArray();

            if (empty($cards) && ! $cardsInitialized) {
                $cards = [
                    ['label' => 'PENDAFTARAN', 'value_text' => '15 Des 2026 – 20 Jan 2027'],
                    ['label' => 'PENGUMUMAN', 'value_text' => '10 Feb 2027'],
                    ['label' => 'BIAYA DAFTAR', 'value_text' => 'Rp100.000'],
                ];
            }

            $schedules = JadwalPpdb::where('track_id', $track->id)
                ->orderBy('sort_order')
                ->get(['date_label', 'event_title', 'venue_detail'])
                ->toArray();

            $syarat = DaftarKetentuanPpdb::where('track_id', $track->id)
                ->where('section_type', 'syarat')
                ->orderBy('sort_order')
                ->pluck('item_text')
                ->all();

            if (empty($syarat) && ! $syaratInitialized) {
                $syarat = [
                    'Lulusan SD, MI, Paket A, atau sederajat.',
                    'Lulus tahun berjalan atau satu tahun sebelumnya.',
                    'Melengkapi berkas administrasi pendaftaran PSB.',
                ];
            }

            $alur = AlurPendaftaranPpdb::where('track_id', $track->id)
                ->orderBy('sort_order')
                ->pluck('step_description')
                ->all();

            if (empty($alur) && ! $syaratInitialized) {
                $alur = [
                    'Buat akun pendaftaran di website resmi PSB.',
                    'Isi biodata calon peserta didik dan unggah berkas.',
                    'Lakukan pembayaran biaya pendaftaran sesuai instruksi.',
                    'Cetak kartu peserta PSB untuk mengikuti seleksi.',
                ];
            }

            $materi = MateriTesPpdb::where('track_id', $track->id)
                ->orderBy('sort_order')
                ->get(['subject_name', 'coverage_description'])
                ->toArray();

            $ketentuanTes = DaftarKetentuanPpdb::where('track_id', $track->id)
                ->where('section_type', 'ketentuan_tes')
                ->orderBy('sort_order')
                ->pluck('item_text')
                ->all();

            $fees = RincianBiayaPpdb::where('track_id', $track->id)
                ->orderBy('sort_order')
                ->get(['fee_component', 'amount_text'])
                ->toArray();

            if (empty($fees) && ! $biayaInitialized) {
                $fees = [
                    ['fee_component' => 'Pendaftaran & seleksi', 'amount_text' => 'Rp100.000'],
                    ['fee_component' => 'Daftar ulang & seragam', 'amount_text' => 'Diumumkan kemudian'],
                ];
            }

            $daftarUlang = DaftarKetentuanPpdb::where('track_id', $track->id)
                ->where('section_type', 'daftar_ulang')
                ->orderBy('sort_order')
                ->pluck('item_text')
                ->all();

            if (empty($daftarUlang) && ! $biayaInitialized) {
                $daftarUlang = [
                    'Wajib verifikasi berkas, bayar & daftar ulang sesuai jadwal.',
                    'Lewat batas waktu dianggap mengundurkan diri.',
                    'Keputusan panitia PSB bersifat final.',
                ];
            }

            return [
                'id' => $track->id,
                'track_code' => $track->track_code,
                'tab_title' => $track->tab_title,
                'sub_label' => $track->sub_label,
                'summary' => $track->summary,
                'is_open' => (bool) $track->is_open,
                'cover_image_url' => $track->cover_image ? asset($track->cover_image) : null,
                'pdf_url' => $track->pdf_file_url ? asset($track->pdf_file_url) : null,
                'flipbook_url' => $track->flipbook_url,
                'cards' => $cards,
                'schedules' => $schedules,
                'syarat' => $syarat,
                'alur' => $alur,
                'materi' => $materi,
                'ketentuanTes' => $ketentuanTes,
                'fees' => $fees,
                'daftarUlang' => $daftarUlang,
            ];
        })->values()->all();

        return Inertia::render('Publik/Ppdb/Index', [
            'isPublished' => $isPublished,
            'academicYear' => $academicYear,
            'eyebrow' => $hero->eyebrow ?? 'Penerimaan Siswa Baru',
            'title' => $hero->title ?? 'Panduan PSB',
            'subtitle' => $hero->subtitle ?? 'Ringkasan pedoman resmi yang bisa langsung dibaca di sini, tanpa membalik halaman flipbook.',
            'ctaLabel' => $hero->cta_label ?? 'Daftar di website PSB',
            'ctaUrl' => $hero->cta_url ?? 'https://psb.mtsriyadlululum.sch.id',
            'flipbookUrl' => $flipbookUrl,
            'tracks' => $formattedTracks,
            'options' => [
                'highlightOngoing' => $highlightOngoing,
                'showVenue' => $showVenue,
                'tutorialNote' => $tutorialNote,
                'tutorialUrl' => $tutorialUrl,
                'showTutorial' => $showTutorial,
            ],
            'contact' => [
                'waNumber' => PengaturanSitus::getValue('ppdb_wa', '0813 9968 9600'),
                'email' => PengaturanSitus::getValue('ppdb_email', 'info.psb@mtsriyadlululum.sch.id'),
                'website' => PengaturanSitus::getValue('ppdb_website', 'psb.mtsriyadlululum.sch.id'),
                'contactNote' => PengaturanSitus::getValue('ppdb_contact_note', 'Layanan informasi panitia PSB buka Senin–Sabtu pukul 08.00–14.00 WIB.'),
                'disclaimer' => PengaturanSitus::getValue('ppdb_disclaimer', 'Ringkasan ini disusun dari pedoman resmi PSB MTs Riyadlul Ulum. Jika terdapat perbedaan, yang berlaku adalah pedoman resmi panitia.'),
                'waDirect' => (bool) PengaturanSitus::getValue('ppdb_wa_direct', '1'),
            ],
        ]);
    }
}
