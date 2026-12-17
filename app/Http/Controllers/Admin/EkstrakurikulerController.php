<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use App\Models\Ekstrakurikuler;
use App\Models\KategoriEkstrakurikuler;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\View\View;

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
    public function index(Request $request): View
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

        return view('admin.publikasi.ekstrakurikuler.index', [
            'kategoris' => $kategoris,
            'kategoriEdit' => $kategoriEdit,
            'filterPreview' => $filterPreview,
            'totalKategori' => $totalKategori,
            'totalEkskul' => $totalEkskul,
            'totalPeserta' => $totalPeserta,
            'icons' => self::ICONS,
            'search' => $search,
            'totalEkstrakurikuler' => $totalEkskul,
            'totalBeritaTerbit' => Berita::where('status', 'published')->count(),
        ]);
    }

    /**
     * Tampilkan halaman manajemen data ekstrakurikuler.
     */
    public function data(Request $request): View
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

        $ekskuls = Ekstrakurikuler::with('kategori')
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

        $totalUnit = Ekstrakurikuler::count();
        $totalSiswa = (int) Ekstrakurikuler::sum('member_count');
        $totalAktif = Ekstrakurikuler::where('is_active', true)->count();
        $totalKategori = KategoriEkstrakurikuler::count();

        return view('admin.publikasi.ekstrakurikuler.data-eskul', [
            'ekskuls' => $ekskuls,
            'kategoris' => $kategoris,
            'search' => $search,
            'kategoriFilter' => $kategoriFilter,
            'totalUnit' => $totalUnit,
            'totalSiswa' => $totalSiswa,
            'totalAktif' => $totalAktif,
            'totalKategori' => $totalKategori,
            'icons' => self::ICONS,
            'totalEkstrakurikuler' => $totalUnit,
            'totalBeritaTerbit' => Berita::where('status', 'published')->count(),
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

        Ekstrakurikuler::create([
            'category_id' => $categoryId,
            'name' => trim((string) $validated['name']),
            'tagline' => trim((string) ($validated['tagline'] ?? '')) ?: null,
            'advisor_name' => trim((string) $validated['advisor_name']),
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

        $ekskul->update([
            'category_id' => $categoryId,
            'name' => trim((string) $validated['name']),
            'tagline' => trim((string) ($validated['tagline'] ?? '')) ?: null,
            'advisor_name' => trim((string) $validated['advisor_name']),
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

}
