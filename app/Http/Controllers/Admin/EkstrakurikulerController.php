<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\Berita;
use App\Models\Ekstrakurikuler;
use App\Models\KategoriEkstrakurikuler;
use App\Models\PengaturanSitus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class EkstrakurikulerController extends Controller
{
    /**
     * Pilihan ikon yang dapat Dipakai pada kategori.
     *
     * @var array<string, string>
     */
    private const ICONS = [
        'book' => 'Akademik',
        'dumbbell' => 'Olahraga',
        'music' => 'Seni & Musik',
        'camera' => 'Teknologi & Media',
        'heart' => 'Kepemimpinan & Sosial',
    ];

    /**
     * Tampilkan halaman manajemen kategori ekstrakurikuler.
     */
    public function index(Request $request): InertiaResponse
    {
        $search = trim((string) $request->query('q', ''));

        $kategoris = KategoriEkstrakurikuler::withCount([
                'ekstrakurikulers' => fn ($query) => $query->where('is_active', true),
            ])
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (KategoriEkstrakurikuler $kategori) => [
                'id' => $kategori->id,
                'name' => $kategori->name,
                'slug' => $kategori->slug,
                'icon_name' => $kategori->icon_name,
                'description' => (string) ($kategori->description ?? ''),
                'sort_order' => (int) $kategori->sort_order,
                'is_active' => (bool) $kategori->is_active,
                'ekskul_count' => (int) $kategori->ekstrakurikulers_count,
            ])
            ->all();

        $totalKategori = KategoriEkstrakurikuler::count();
        $totalEkskul = Ekstrakurikuler::where('is_active', true)->count();
        $totalPeserta = (int) Ekstrakurikuler::where('is_active', true)->sum('member_count');

        $editId = (int) $request->query('edit', 0);
        $kategoriEdit = collect($kategoris)->first(fn (array $item) => $item['id'] === $editId)
            ?? collect($kategoris)->first();

        $filterPreview = collect($kategoris)
            ->filter(fn (array $item) => $item['is_active'])
            ->values()
            ->all();

        $heroSection = BagianHalaman::where('page_slug', 'ekstrakurikuler')
            ->where('section_code', 'hero')
            ->first();
        $heroBanner = $heroSection->banner_image ?? 'images/admin/hero/lobby-default.png';
        $heroImagesJson = PengaturanSitus::getValue('ekskul_hero_images');
        $heroImagePaths = $heroImagesJson ? json_decode($heroImagesJson, true) : null;
        if (! is_array($heroImagePaths) || empty($heroImagePaths)) {
            $heroImagePaths = [$heroBanner];
        }
        $heroImages = collect($heroImagePaths)
            ->filter(fn ($p) => is_string($p) && trim($p) !== '')
            ->values()
            ->map(fn ($p) => [
                'path' => $p,
                'url' => asset($p),
                'filename' => basename($p),
            ])
            ->all();

        return Inertia::render('Admin/Publikasi/Ekstrakurikuler/Index', [
            'kategoris' => $kategoris,
            'kategoriEdit' => $kategoriEdit,
            'filterPreview' => $filterPreview,
            'totalKategori' => $totalKategori,
            'totalEkskul' => $totalEkskul,
            'totalPeserta' => $totalPeserta,
            'icons' => self::ICONS,
            'search' => $search,
            'heroBannerUrl' => asset($heroImagePaths[0] ?? $heroBanner),
            'heroBannerFilename' => basename($heroImagePaths[0] ?? $heroBanner),
            'heroImages' => $heroImages,
            'heroInterval' => max(1, (int) PengaturanSitus::getValue('ekskul_hero_interval', 3)),
        ]);
    }

    /**
     * Simpan foto latar Hero halaman Ekstrakurikuler (mendukung banyak foto).
     */
    public function updateHeroBanner(Request $request): RedirectResponse
    {
        $request->validate([
            'banner_image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'banner_image_files' => ['nullable', 'array'],
            'banner_image_files.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'existing_hero_images' => ['nullable', 'array'],
            'existing_hero_images.*' => ['string'],
            'hero_interval' => ['nullable', 'integer', 'min:1', 'max:60'],
        ]);

        $heroSection = BagianHalaman::where('page_slug', 'ekstrakurikuler')
            ->where('section_code', 'hero')
            ->first();

        $heroImagePaths = collect($request->input('existing_hero_images', []))
            ->filter(fn ($p) => is_string($p) && trim($p) !== '')
            ->values()
            ->all();

        if (! $request->has('existing_hero_images')) {
            $existingJson = PengaturanSitus::getValue('ekskul_hero_images');
            $decoded = $existingJson ? json_decode($existingJson, true) : null;
            $heroImagePaths = is_array($decoded) && ! empty($decoded)
                ? array_values(array_filter($decoded))
                : [$heroSection->banner_image ?? 'images/admin/hero/lobby-default.png'];
        }

        $destination = public_path('images/admin/ekstrakurikuler');
        if (! is_dir($destination)) {
            mkdir($destination, 0755, true);
        }

        if ($request->hasFile('banner_image_file')) {
            $file = $request->file('banner_image_file');
            $filename = 'ekskul-hero-' . time() . '-' . uniqid() . '.' . $file->getClientOriginalExtension();
            $file->move($destination, $filename);
            $heroImagePaths[] = 'images/admin/ekstrakurikuler/' . $filename;
        }

        if ($request->hasFile('banner_image_files')) {
            foreach ($request->file('banner_image_files') as $file) {
                $filename = 'ekskul-hero-' . time() . '-' . uniqid() . '.' . $file->getClientOriginalExtension();
                $file->move($destination, $filename);
                $heroImagePaths[] = 'images/admin/ekstrakurikuler/' . $filename;
            }
        }

        if (empty($heroImagePaths)) {
            $heroImagePaths = ['images/admin/hero/lobby-default.png'];
        }

        $bannerImagePath = $heroImagePaths[0];

        PengaturanSitus::setValue('ekskul_hero_banner', $bannerImagePath, 'ekstrakurikuler_hero');
        PengaturanSitus::setValue('ekskul_hero_images', $heroImagePaths, 'ekstrakurikuler_hero');
        PengaturanSitus::setValue('ekskul_hero_interval', max(1, (int) $request->input('hero_interval', 3)), 'ekstrakurikuler_hero');

        return redirect()
            ->route('admin.publikasi.ekstrakurikuler.index')
            ->with('success', 'Foto latar Hero Ekstrakurikuler berhasil diperbarui.');
    }

    /**
     * Tampilkan halaman manajemen data ekstrakurikuler.
     */
    public function data(Request $request): InertiaResponse
    {
        $search = trim((string) $request->query('q', ''));
        $kategoriFilter = trim((string) $request->query('kategori', ''));

        $kategoris = KategoriEkstrakurikuler::withCount([
                'ekstrakurikulers' => fn ($query) => $query->where('is_active', true),
            ])
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (KategoriEkstrakurikuler $kategori) => [
                'id' => $kategori->id,
                'name' => $kategori->name,
                'slug' => $kategori->slug,
                'ekskul_count' => (int) $kategori->ekstrakurikulers_count,
            ])
            ->all();

        $paginator = Ekstrakurikuler::with('kategori')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('tagline', 'like', "%{$search}%")
                        ->orWhere('advisor_name', 'like', "%{$search}%");
                });
            })
            ->when($kategoriFilter !== '', function ($query) use ($kategoriFilter) {
                $query->whereHas('kategori', fn ($q) => $q->where('slug', $kategoriFilter));
            })
            ->orderBy('id')
            ->paginate(6)
            ->withQueryString();

        $ekskuls = [
            'data' => $paginator->getCollection()->map(fn (Ekstrakurikuler $e) => [
                'id' => $e->id,
                'category_id' => $e->category_id,
                'category_name' => $e->kategori?->name ?? '-',
                'name' => $e->name,
                'tagline' => $e->tagline ?? '',
                'advisor_name' => $e->advisor_name,
                'advisor_photo_url' => $e->advisor_photo_url ?? '',
                'advisor_photo_preview' => $e->advisor_photo_url ? asset($e->advisor_photo_url) : '',
                'about_text' => $e->about_text ?? '',
                'benefits' => is_array($e->benefits) ? array_values($e->benefits) : [],
                'whatsapp_url' => $e->whatsapp_url ?? '',
                'schedule_time' => $e->schedule_time,
                'venue' => $e->venue,
                'member_count' => (int) $e->member_count,
                'thumbnail_url' => $e->thumbnail_url ?? '',
                'thumbnail_preview' => $e->thumbnail_url ? asset($e->thumbnail_url) : '',
                'is_active' => (bool) $e->is_active,
            ])->all(),
            'from' => $paginator->firstItem() ?? 0,
            'to' => $paginator->lastItem() ?? 0,
            'total' => $paginator->total(),
            'current_page' => $paginator->currentPage(),
            'last_page' => $paginator->lastPage(),
            'prev_page_url' => $paginator->previousPageUrl(),
            'next_page_url' => $paginator->nextPageUrl(),
            'pages' => collect($paginator->getUrlRange(1, $paginator->lastPage()))
                ->map(fn ($url, $page) => ['page' => $page, 'url' => $url])
                ->values()
                ->all(),
        ];

        $totalUnit = Ekstrakurikuler::count();
        $totalSiswa = (int) Ekstrakurikuler::sum('member_count');
        $totalAktif = Ekstrakurikuler::where('is_active', true)->count();
        $totalKategori = KategoriEkstrakurikuler::count();

        return Inertia::render('Admin/Publikasi/Ekstrakurikuler/DataEskul', [
            'ekskuls' => $ekskuls,
            'kategoris' => $kategoris,
            'search' => $search,
            'kategoriFilter' => $kategoriFilter,
            'totalUnit' => $totalUnit,
            'totalSiswa' => $totalSiswa,
            'totalAktif' => $totalAktif,
            'totalKategori' => $totalKategori,
        ]);
    }

    /**
     * Simpan kategori baru dari form pop-up.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateKategori($request);

        $name = trim((string) $validated['name']);
        $slug = Str::slug($name);
        if (KategoriEkstrakurikuler::where('slug', $slug)->exists()) {
            $slug .= '-' . time();
        }

        $nextOrder = (int) KategoriEkstrakurikuler::max('sort_order') + 1;
        $description = trim((string) ($validated['description'] ?? ''));

        KategoriEkstrakurikuler::create([
            'name' => $name,
            'slug' => $slug,
            'icon_name' => $validated['icon_name'],
            'description' => $description !== '' ? $description : null,
            'sort_order' => $nextOrder,
            'is_active' => $request->boolean('is_active', true),
        ]);

        return redirect()
            ->route('admin.publikasi.ekstrakurikuler.index')
            ->with('success', 'Kategori ekstrakurikuler berhasil ditambahkan.');
    }

    /**
     * Perbarui kategori terpilih dari panel editor.
     */
    public function update(Request $request, KategoriEkstrakurikuler $kategori): RedirectResponse
    {
        $validated = $this->validateKategori($request);

        $description = trim((string) ($validated['description'] ?? ''));

        $kategori->update([
            'name' => trim((string) $validated['name']),
            'icon_name' => $validated['icon_name'],
            'description' => $description !== '' ? $description : null,
            'is_active' => $request->boolean('is_active', false),
            'sort_order' => (int) ($validated['sort_order'] ?? $kategori->sort_order),
        ]);

        return redirect()
            ->route('admin.publikasi.ekstrakurikuler.index', ['edit' => $kategori->id])
            ->with('success', 'Kategori ekstrakurikuler berhasil diperbarui.');
    }

    /**
     * Hapus kategori yang tidak lagi dipakai.
     */
    public function destroy(KategoriEkstrakurikuler $kategori): RedirectResponse
    {
        if ($kategori->ekstrakurikulers()->exists()) {
            return redirect()
                ->route('admin.publikasi.ekstrakurikuler.index')
                ->with('error', 'Kategori masih digunakan oleh ekstrakurikuler dan tidak dapat dihapus.');
        }

        DB::transaction(fn () => $kategori->delete());

        return redirect()
            ->route('admin.publikasi.ekstrakurikuler.index')
            ->with('success', 'Kategori ekstrakurikuler berhasil dihapus.');
    }

    /**
     * Simpan urutan baris hasil drag-and-drop.
     */
    public function reorder(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'urutan' => ['required', 'array', 'min:1'],
            'urutan.*' => ['integer', 'exists:kategori_ekstrakurikuler,id'],
        ]);

        DB::transaction(function () use ($validated) {
            foreach (array_values($validated['urutan']) as $index => $id) {
                KategoriEkstrakurikuler::where('id', $id)->update(['sort_order' => $index + 1]);
            }
        });

        return response()->json(['success' => true]);
    }

    /**
     * Aktifkan / nonaktifkan status kategori.
     */
    public function toggleStatus(KategoriEkstrakurikuler $kategori): JsonResponse
    {
        $kategori->update(['is_active' => ! $kategori->is_active]);

        return response()->json([
            'success' => true,
            'is_active' => (bool) $kategori->is_active,
        ]);
    }

    /**
     * Simpan unit ekstrakurikuler baru dari form pop-up.
     */
    public function storeEkskul(Request $request): RedirectResponse
    {
        $validated = $this->validateEkskul($request);
        $categoryId = (int) $validated['category_id'];
        $thumbnail = $this->simpanThumbnail($request, $validated);
        $advisorPhoto = $this->simpanAdvisorPhoto($request, $validated);

        Ekstrakurikuler::create([
            'category_id' => $categoryId,
            'name' => trim((string) $validated['name']),
            'tagline' => trim((string) ($validated['tagline'] ?? '')) ?: null,
            'advisor_name' => trim((string) $validated['advisor_name']),
            'advisor_photo_url' => $advisorPhoto,
            'about_text' => trim((string) ($validated['about_text'] ?? '')) ?: null,
            'benefits' => $this->normalizeBenefits($validated['benefits'] ?? []),
            'whatsapp_url' => trim((string) ($validated['whatsapp_url'] ?? '')) ?: null,
            'schedule_time' => trim((string) $validated['schedule_time']),
            'venue' => trim((string) $validated['venue']),
            'member_count' => (int) $validated['member_count'],
            'thumbnail_url' => $thumbnail,
            'is_active' => $request->boolean('is_active', true),
        ]);

        return redirect()
            ->route('admin.publikasi.ekstrakurikuler.data')
            ->with('success', 'Unit ekstrakurikuler berhasil ditambahkan.');
    }

    /**
     * Perbarui unit ekstrakurikuler dari form pop-up.
     */
    public function updateEkskul(Request $request, Ekstrakurikuler $ekskul): RedirectResponse
    {
        $validated = $this->validateEkskul($request);
        $categoryId = (int) $validated['category_id'];
        $thumbnail = $this->simpanThumbnail($request, $validated) ?? $ekskul->thumbnail_url;
        $advisorPhoto = $this->simpanAdvisorPhoto($request, $validated) ?? $ekskul->advisor_photo_url;

        $ekskul->update([
            'category_id' => $categoryId,
            'name' => trim((string) $validated['name']),
            'tagline' => trim((string) ($validated['tagline'] ?? '')) ?: null,
            'advisor_name' => trim((string) $validated['advisor_name']),
            'advisor_photo_url' => $advisorPhoto,
            'about_text' => trim((string) ($validated['about_text'] ?? '')) ?: null,
            'benefits' => $this->normalizeBenefits($validated['benefits'] ?? []),
            'whatsapp_url' => trim((string) ($validated['whatsapp_url'] ?? '')) ?: null,
            'schedule_time' => trim((string) $validated['schedule_time']),
            'venue' => trim((string) $validated['venue']),
            'member_count' => (int) $validated['member_count'],
            'thumbnail_url' => $thumbnail,
            'is_active' => $request->boolean('is_active', false),
        ]);

        return redirect()
            ->route('admin.publikasi.ekstrakurikuler.data')
            ->with('success', 'Unit ekstrakurikuler berhasil diperbarui.');
    }

    /**
     * Hapus unit ekstrakurikuler.
     */
    public function destroyEkskul(Ekstrakurikuler $ekskul): RedirectResponse
    {
        DB::transaction(fn () => $ekskul->delete());

        return redirect()
            ->route('admin.publikasi.ekstrakurikuler.data')
            ->with('success', 'Unit ekstrakurikuler berhasil dihapus.');
    }

    /**
     * Aktifkan / nonaktifkan unit ekstrakurikuler.
     */
    public function toggleEkskul(Ekstrakurikuler $ekskul): JsonResponse
    {
        $ekskul->update(['is_active' => ! $ekskul->is_active]);

        return response()->json([
            'success' => true,
            'is_active' => (bool) $ekskul->is_active,
        ]);
    }

    /**
     * Aturan validasi bersama untuk store dan update.
     *
     * @return array<string, mixed>
     */
    private function validateKategori(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'icon_name' => ['required', 'string', 'max:60', Rule::in(array_keys(self::ICONS))],
            'description' => ['nullable', 'string', 'max:255'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'is_active' => ['sometimes', 'boolean'],
        ]);
    }

    /**
     * Aturan validasi unit ekstrakurikuler.
     *
     * @return array<string, mixed>
     */
    private function validateEkskul(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'tagline' => ['nullable', 'string', 'max:180'],
            'category_id' => ['required', 'integer', 'exists:kategori_ekstrakurikuler,id'],
            'advisor_name' => ['required', 'string', 'max:150'],
            'advisor_photo_url' => ['nullable', 'string', 'max:500'],
            'advisor_photo_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'about_text' => ['nullable', 'string', 'max:3000'],
            'benefits' => ['nullable', 'array', 'max:12'],
            'benefits.*' => ['string', 'max:150'],
            'whatsapp_url' => ['nullable', 'string', 'max:500'],
            'schedule_time' => ['required', 'string', 'max:120'],
            'venue' => ['required', 'string', 'max:120'],
            'member_count' => ['required', 'integer', 'min:0'],
            'thumbnail_url' => ['nullable', 'string', 'max:500'],
            'thumbnail_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
            'is_active' => ['sometimes', 'boolean'],
        ]);
    }

    /**
     * Simpan berkas thumbnail bila diunggah, jika tidak pakai URL yang diisi.
     *
     * @param array<string, mixed> $validated
     */
    private function simpanThumbnail(Request $request, array $validated): ?string
    {
        if (! $request->hasFile('thumbnail_file')) {
            $url = trim((string) ($validated['thumbnail_url'] ?? ''));

            return $url !== '' ? $url : null;
        }

        $file = $request->file('thumbnail_file');
        $filename = 'ekskul-' . time() . '.' . $file->getClientOriginalExtension();
        $destination = public_path('images/admin/ekskul');
        if (! is_dir($destination)) {
            mkdir($destination, 0755, true);
        }
        $file->move($destination, $filename);

        return 'images/admin/ekskul/' . $filename;
    }

    /**
     * Simpan berkas foto pembina bila diunggah, jika tidak pakai URL yang diisi.
     *
     * @param array<string, mixed> $validated
     */
    private function simpanAdvisorPhoto(Request $request, array $validated): ?string
    {
        if (! $request->hasFile('advisor_photo_file')) {
            $url = trim((string) ($validated['advisor_photo_url'] ?? ''));

            return $url !== '' ? $url : null;
        }

        $file = $request->file('advisor_photo_file');
        $filename = 'pembina-' . time() . '.' . $file->getClientOriginalExtension();
        $destination = public_path('images/admin/ekskul/pembina');
        if (! is_dir($destination)) {
            mkdir($destination, 0755, true);
        }
        $file->move($destination, $filename);

        return 'images/admin/ekskul/pembina/' . $filename;
    }

    /**
     * Bersihkan daftar manfaat dari baris kosong.
     *
     * @param  mixed $benefits
     * @return array<int, string>|null
     */
    private function normalizeBenefits(mixed $benefits): ?array
    {
        if (! is_array($benefits)) {
            return null;
        }

        $clean = array_values(array_filter(
            array_map(fn ($item) => trim((string) $item), $benefits),
            fn (string $item) => $item !== ''
        ));

        return $clean !== [] ? $clean : null;
    }

}
