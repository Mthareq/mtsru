<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\Berita;
use App\Models\PengaturanSitus;
use App\Models\PrestasiSiswa;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

class PrestasiSiswaController extends Controller
{
    /**
     * Grup pengaturan untuk halaman prestasi.
     */
    private const GROUP = 'prestasi';

    /**
     * Tampilkan halaman kelola tampilan & arsip prestasi siswa.
     */
    public function tampilan(Request $request): View
    {
        $search = trim((string) $request->query('q', ''));
        $bidang = trim((string) $request->query('bidang', ''));
        $tingkat = trim((string) $request->query('tingkat', ''));

        $posterQuery = PrestasiSiswa::query()
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('student_name', 'like', "%{$search}%")
                        ->orWhere('competition_name', 'like', "%{$search}%")
                        ->orWhere('organizer', 'like', "%{$search}%");
                });
            })
            ->when($bidang !== '', fn ($query) => $query->where('field_category', $bidang))
            ->when($tingkat !== '', fn ($query) => $query->where('level', $tingkat));

        $posters = (clone $posterQuery)->latest('achievement_date')->take(4)->get();

        $totalPoster = PrestasiSiswa::count();
        $totalTampil = PrestasiSiswa::where('is_visible', true)->count();
        $bidangs = PrestasiSiswa::bidangOptions();
        $tingkats = PrestasiSiswa::tingkatOptions();

        $kabarMode = (string) PengaturanSitus::getValue('prestasi_kabar_mode', 'auto');
        $kabarAuto = PrestasiSiswa::count();
        $kabarManual = (int) PengaturanSitus::getValue('prestasi_kabar_manual', 0);

        $bands = json_decode((string) PengaturanSitus::getValue('prestasi_showcase_bands', '[]'), true);
        if (! is_array($bands)) {
            $bands = [];
        }

        $posterOptions = PrestasiSiswa::query()
            ->orderByDesc('achievement_date')
            ->get(['id', 'student_name', 'competition_name'])
            ->map(fn (PrestasiSiswa $poster) => [
                'id' => $poster->id,
                'label' => $poster->student_name . ' — ' . $poster->competition_name,
            ])
            ->all();

        return view('admin.publikasi.prestasi.tampilan', [
            'posters' => $posters,
            'totalPoster' => $totalPoster,
            'totalTampil' => $totalTampil,
            'bidangs' => $bidangs,
            'tingkats' => $tingkats,
            'search' => $search,
            'bidangFilter' => $bidang,
            'tingkatFilter' => $tingkat,
            'hero' => [
                'eyebrow' => (string) PengaturanSitus::getValue('prestasi_hero_eyebrow', ''),
                'line1' => (string) PengaturanSitus::getValue('prestasi_hero_line1', ''),
                'line2' => (string) PengaturanSitus::getValue('prestasi_hero_line2', ''),
                'subtitle' => (string) PengaturanSitus::getValue('prestasi_hero_subtitle', ''),
                'kabar_mode' => $kabarMode,
                'kabar_value' => $kabarMode === 'auto' ? $kabarAuto : $kabarManual,
                'medali_osn' => (int) PengaturanSitus::getValue('prestasi_medali_osn', 0),
                'bidang_osn' => (int) PengaturanSitus::getValue('prestasi_bidang_osn', 0),
                'collage_mode' => (string) PengaturanSitus::getValue('prestasi_collage_mode', 'auto'),
                'collage_image' => (string) PengaturanSitus::getValue('prestasi_collage_image', ''),
            ],
            'bands' => $bands,
            'posterOptions' => $posterOptions,
            'publik' => [
                'per_page' => (int) PengaturanSitus::getValue('prestasi_per_page', 24),
                'lightbox' => (bool) PengaturanSitus::getValue('prestasi_lightbox', '1'),
                'hashtag' => (bool) PengaturanSitus::getValue('prestasi_hashtag', '1'),
            ],
            'totalEkstrakurikuler' => \App\Models\Ekstrakurikuler::where('is_active', true)->count(),
            'totalBeritaTerbit' => Berita::where('status', 'published')->count(),
            'totalPrestasi' => $totalPoster,
            'bidangPilihan' => PrestasiSiswa::BIDANG,
            'tingkatPilihan' => PrestasiSiswa::TINGKAT,
        ]);
    }

    /**
     * Simpan seluruh pengaturan tampilan prestasi.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'eyebrow' => ['nullable', 'string', 'max:100'],
            'line1' => ['nullable', 'string', 'max:150'],
            'line2' => ['nullable', 'string', 'max:150'],
            'subtitle' => ['nullable', 'string', 'max:500'],
            'kabar_mode' => ['nullable', 'string', 'in:auto,manual'],
            'kabar_manual' => ['nullable', 'integer', 'min:0'],
            'medali_osn' => ['nullable', 'integer', 'min:0'],
            'bidang_osn' => ['nullable', 'integer', 'min:0'],
            'collage_mode' => ['nullable', 'string', 'in:auto,manual'],
            'collage_image' => ['nullable', 'string', 'max:500'],
            'bands' => ['nullable', 'array'],
            'bands.*.judul' => ['nullable', 'string', 'max:150'],
            'bands.*.bidang' => ['nullable', 'string', 'max:100'],
            'bands.*.keterangan' => ['nullable', 'string', 'max:500'],
            'bands.*.poster_ids' => ['nullable', 'array'],
            'bands.*.poster_ids.*' => ['integer', 'exists:prestasi_siswa,id'],
            'per_page' => ['nullable', 'integer', 'in:12,24,36'],
            'lightbox' => ['sometimes', 'boolean'],
            'hashtag' => ['sometimes', 'boolean'],
        ]);

        $bands = collect($validated['bands'] ?? [])
            ->map(fn (array $band) => [
                'judul' => trim((string) ($band['judul'] ?? '')),
                'bidang' => trim((string) ($band['bidang'] ?? '')),
                'keterangan' => trim((string) ($band['keterangan'] ?? '')),
                'poster_ids' => array_values(array_map('intval', $band['poster_ids'] ?? [])),
            ])
            ->values()
            ->all();

        DB::transaction(function () use ($validated, $bands, $request) {
            $teksDiisi = collect(['eyebrow', 'line1', 'line2', 'subtitle'])
                ->filter(fn (string $field) => array_key_exists($field, $validated))
                ->all();

            if ($teksDiisi !== []) {
                $section = BagianHalaman::updateOrCreate(
                    ['page_slug' => 'aktivitas', 'section_code' => '02'],
                    ['title' => trim((string) ($validated['line1'] ?? ''))]
                );

                if (array_key_exists('eyebrow', $validated)) {
                    $section->eyebrow = trim((string) $validated['eyebrow']);
                }
                if (array_key_exists('line1', $validated)) {
                    $section->title = trim((string) $validated['line1']);
                }
                if (array_key_exists('line2', $validated)) {
                    $section->highlighted_words = [trim((string) $validated['line2'])];
                }
                if (array_key_exists('subtitle', $validated)) {
                    $section->subtitle = trim((string) $validated['subtitle']);
                }

                $section->save();
            }

            $pengaturan = [
                'eyebrow' => 'prestasi_hero_eyebrow',
                'line1' => 'prestasi_hero_line1',
                'line2' => 'prestasi_hero_line2',
                'subtitle' => 'prestasi_hero_subtitle',
                'kabar_mode' => 'prestasi_kabar_mode',
                'kabar_manual' => 'prestasi_kabar_manual',
                'medali_osn' => 'prestasi_medali_osn',
                'bidang_osn' => 'prestasi_bidang_osn',
                'collage_mode' => 'prestasi_collage_mode',
                'collage_image' => 'prestasi_collage_image',
                'per_page' => 'prestasi_per_page',
            ];

            foreach ($pengaturan as $field => $key) {
                if (! array_key_exists($field, $validated)) {
                    continue;
                }

                $nilai = $validated[$field];
                if (is_string($nilai)) {
                    $nilai = trim($nilai);
                } elseif (is_int($nilai) || is_float($nilai)) {
                    $nilai = (int) $nilai;
                }

                PengaturanSitus::setValue($key, $nilai, self::GROUP);
            }

            if (array_key_exists('bands', $validated)) {
                PengaturanSitus::setValue('prestasi_showcase_bands', $bands, self::GROUP);
            }

            PengaturanSitus::setValue('prestasi_lightbox', $request->boolean('lightbox') ? '1' : '0', self::GROUP);
            PengaturanSitus::setValue('prestasi_hashtag', $request->boolean('hashtag') ? '1' : '0', self::GROUP);
        });

        return redirect()
            ->route('admin.publikasi.prestasi.index')
            ->with('success', 'Pengaturan halaman prestasi berhasil disimpan.');
    }

    /**
     * Tampilkan arsip seluruh poster prestasi.
     */
    public function arsip(Request $request): View
    {
        $search = trim((string) $request->query('q', ''));
        $bidang = trim((string) $request->query('bidang', ''));
        $tingkat = trim((string) $request->query('tingkat', ''));

        $posters = PrestasiSiswa::query()
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('student_name', 'like', "%{$search}%")
                        ->orWhere('competition_name', 'like', "%{$search}%")
                        ->orWhere('organizer', 'like', "%{$search}%");
                });
            })
            ->when($bidang !== '', fn ($query) => $query->where('field_category', $bidang))
            ->when($tingkat !== '', fn ($query) => $query->where('level', $tingkat))
            ->latest('achievement_date')
            ->paginate(24)
            ->withQueryString();

        return view('admin.publikasi.prestasi.arsip', [
            'posters' => $posters,
            'bidangs' => PrestasiSiswa::bidangOptions(),
            'tingkats' => PrestasiSiswa::tingkatOptions(),
            'search' => $search,
            'bidangFilter' => $bidang,
            'tingkatFilter' => $tingkat,
            'totalPoster' => PrestasiSiswa::count(),
            'totalEkstrakurikuler' => \App\Models\Ekstrakurikuler::where('is_active', true)->count(),
            'totalBeritaTerbit' => Berita::where('status', 'published')->count(),
            'totalPrestasi' => PrestasiSiswa::count(),
            'bidangPilihan' => PrestasiSiswa::BIDANG,
            'tingkatPilihan' => PrestasiSiswa::TINGKAT,
        ]);
    }

    /**
     * Simpan poster prestasi baru.
     */
    public function storePoster(Request $request): RedirectResponse
    {
        $validated = $this->validatePoster($request);

        PrestasiSiswa::create($this->posterData($request, $validated) + [
            'is_featured' => $request->boolean('is_featured'),
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        return redirect()
            ->route('admin.publikasi.prestasi.index')
            ->with('success', 'Poster prestasi berhasil ditambahkan.');
    }

    /**
     * Perbarui poster prestasi.
     */
    public function updatePoster(Request $request, PrestasiSiswa $poster): RedirectResponse
    {
        $validated = $this->validatePoster($request);

        $poster->update($this->posterData($request, $validated) + [
            'is_featured' => $request->boolean('is_featured'),
            'is_visible' => $request->boolean('is_visible', false),
        ]);

        return redirect()
            ->route('admin.publikasi.prestasi.index')
            ->with('success', 'Poster prestasi berhasil diperbarui.');
    }

    /**
     * Hapus poster prestasi.
     */
    public function destroyPoster(PrestasiSiswa $poster): RedirectResponse
    {
        DB::transaction(fn () => $poster->delete());

        return redirect()
            ->route('admin.publikasi.prestasi.index')
            ->with('success', 'Poster prestasi berhasil dihapus.');
    }

    /**
     * Tampilkan / sembunyikan poster di dinding publik.
     */
    public function togglePoster(PrestasiSiswa $poster): JsonResponse
    {
        $poster->update(['is_visible' => ! $poster->is_visible]);

        return response()->json([
            'success' => true,
            'is_visible' => (bool) $poster->is_visible,
        ]);
    }

    /**
     * Aturan validasi poster prestasi.
     *
     * @return array<string, mixed>
     */
    private function validatePoster(Request $request): array
    {
        return $request->validate([
            'student_name' => ['required', 'string', 'max:180'],
            'student_class' => ['required', 'string', 'max:60'],
            'competition_name' => ['required', 'string', 'max:255'],
            'organizer' => ['required', 'string', 'max:200'],
            'field_category' => ['required', 'string', 'max:60', Rule::in(PrestasiSiswa::BIDANG)],
            'level' => ['required', 'string', 'max:60', Rule::in(PrestasiSiswa::TINGKAT)],
            'award_title' => ['required', 'string', 'max:120'],
            'achievement_date' => ['required', 'date'],
            'photo_url' => ['nullable', 'string', 'max:500'],
            'photo_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'featured_order' => ['nullable', 'integer', 'min:0'],
        ]);
    }

    /**
     * Data poster hasil validasi, termasuk upload foto.
     *
     * @param array<string, mixed> $validated
     * @return array<string, mixed>
     */
    private function posterData(Request $request, array $validated): array
    {
        $photo = trim((string) ($validated['photo_url'] ?? ''));

        if ($request->hasFile('photo_file')) {
            $file = $request->file('photo_file');
            $filename = 'prestasi-' . time() . '.' . $file->getClientOriginalExtension();
            $destination = public_path('images/admin/prestasi');
            if (! is_dir($destination)) {
                mkdir($destination, 0755, true);
            }
            $file->move($destination, $filename);
            $photo = 'images/admin/prestasi/' . $filename;
        }

        return [
            'student_name' => trim((string) $validated['student_name']),
            'student_class' => trim((string) $validated['student_class']),
            'competition_name' => trim((string) $validated['competition_name']),
            'organizer' => trim((string) $validated['organizer']),
            'field_category' => $validated['field_category'],
            'level' => $validated['level'],
            'award_title' => trim((string) $validated['award_title']),
            'achievement_date' => $validated['achievement_date'],
            'photo_url' => $photo !== '' ? $photo : null,
            'featured_order' => (int) ($validated['featured_order'] ?? 0),
        ];
    }
}
