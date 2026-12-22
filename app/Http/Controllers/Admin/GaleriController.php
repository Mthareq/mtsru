<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AlbumGaleri;
use App\Models\Berita;
use App\Models\FotoGaleri;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class GaleriController extends Controller
{
    /**
     * Daftar kategori galeri kegiatan.
     *
     * @return array<int, string>
     */
    private function categories(): array
    {
        return [
            'Kesiswaan & OSIM',
            'Wisata Edukasi',
            'Seni & Budaya',
            'Simulasi & Sosial',
        ];
    }

    /**
     * Tampilkan halaman manajemen galeri kegiatan.
     */
    public function index(Request $request): InertiaResponse
    {
        $category = (string) $request->query('kategori', 'all');
        $search = trim((string) $request->query('q', ''));

        $totalAlbum = AlbumGaleri::count();
        $totalFoto = FotoGaleri::count();
        $totalSorotan = AlbumGaleri::where('is_featured', true)->count();
        $totalTerhubungBerita = AlbumGaleri::whereNotNull('news_id')->count();

        $categoryCounts = AlbumGaleri::select('category', DB::raw('count(*) as total'))
            ->groupBy('category')
            ->pluck('total', 'category')
            ->all();

        $albums = AlbumGaleri::withCount('fotos')
            ->when($category !== 'all', fn ($q) => $q->where('category', $category))
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('title', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->orderByDesc('event_date')
            ->orderByDesc('id')
            ->get()
            ->map(fn ($album) => [
                'id' => $album->id,
                'title' => $album->title,
                'category' => $album->category,
                'description' => $album->description,
                'cover_image_url' => $album->cover_image
                    ? asset($album->cover_image)
                    : asset('images/admin/hero/lobby-default.png'),
                'event_date_formatted' => $album->event_date ? $album->event_date->translatedFormat('d M Y') : '-',
                'fotos_count' => (int) $album->fotos_count,
                'is_featured' => (bool) $album->is_featured,
                'is_published' => (bool) $album->is_published,
            ])
            ->all();

        return Inertia::render('Admin/Publikasi/Galeri/Index', [
            'category' => $category,
            'search' => $search,
            'categories' => $this->categories(),
            'categoryCounts' => $categoryCounts,
            'totalAlbum' => $totalAlbum,
            'totalFoto' => $totalFoto,
            'totalSorotan' => $totalSorotan,
            'totalTerhubungBerita' => $totalTerhubungBerita,
            'albums' => $albums,
        ]);
    }

    /**
     * Tampilkan halaman unggah foto dokumentasi kegiatan / buat album baru.
     */
    public function upload(Request $request): InertiaResponse
    {
        $albums = AlbumGaleri::withCount('fotos')
            ->orderByDesc('event_date')
            ->orderByDesc('id')
            ->get();

        $selectedAlbumId = $request->query('album_id');
        $selectedAlbum = $selectedAlbumId
            ? $albums->firstWhere('id', (int) $selectedAlbumId)
            : $albums->first();

        $beritaList = Berita::orderByDesc('published_at')
            ->orderByDesc('id')
            ->take(30)
            ->get(['id', 'title'])
            ->map(fn ($b) => ['id' => $b->id, 'title' => $b->title])
            ->all();

        return Inertia::render('Admin/Publikasi/Galeri/UnggahFoto', [
            'albums' => $albums->map(fn ($alb) => [
                'id' => $alb->id,
                'title' => $alb->title,
                'fotos_count' => (int) $alb->fotos_count,
                'news_id' => $alb->news_id,
                'is_featured' => (bool) $alb->is_featured,
                'is_published' => (bool) $alb->is_published,
            ])->all(),
            'selectedAlbumId' => $selectedAlbum?->id,
            'selectedNewsId' => $selectedAlbum?->news_id,
            'selectedIsFeatured' => (bool) ($selectedAlbum?->is_featured ?? false),
            'selectedIsPublished' => (bool) ($selectedAlbum?->is_published ?? true),
            'mode' => $request->query('mode', $albums->isEmpty() ? 'new' : 'existing'),
            'categories' => $this->categories(),
            'beritaList' => $beritaList,
            'defaultEventDate' => now()->format('Y-m-d'),
        ]);
    }

    /**
     * Simpan album baru atau unggah foto ke album tujuan.
     */
    public function storeUpload(Request $request): RedirectResponse
    {
        $mode = (string) $request->input('album_mode', 'existing');

        $rules = [
            'album_mode' => ['required', 'in:existing,new'],
            'news_id' => ['nullable', 'exists:berita,id'],
            'photos' => [$mode === 'new' ? 'nullable' : 'required', 'array'],
            'photos.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'captions.*' => ['nullable', 'string', 'max:255'],
            'cover_index' => ['nullable', 'integer', 'min:0'],
        ];

        if ($mode === 'new') {
            $rules['new_title'] = ['required', 'string', 'max:200'];
            $rules['category'] = ['required', 'string', 'max:100'];
            $rules['event_date'] = ['required', 'date'];
            $rules['description'] = ['nullable', 'string', 'max:1000'];
        } else {
            $rules['album_id'] = ['required', 'exists:album_galeri,id'];
        }

        $validated = $request->validate($rules);
        $files = $request->file('photos', []);
        $captions = $validated['captions'] ?? [];
        $coverIndex = (int) ($validated['cover_index'] ?? 0);

        $destination = public_path('images/admin/galeri');
        if (! is_dir($destination)) {
            mkdir($destination, 0755, true);
        }

        $savedPaths = [];
        foreach ($files as $idx => $file) {
            $filename = 'galeri-' . time() . '-' . ($idx + 1) . '-' . Str::random(5) . '.' . $file->getClientOriginalExtension();
            $file->move($destination, $filename);
            $savedPaths[] = 'images/admin/galeri/' . $filename;
        }

        DB::transaction(function () use ($mode, $validated, $request, $savedPaths, $captions, $coverIndex) {
            if ($mode === 'new') {
                $cover = $savedPaths[$coverIndex] ?? ($savedPaths[0] ?? 'images/admin/hero/lobby-default.png');
                $album = AlbumGaleri::create([
                    'news_id' => $validated['news_id'] ?? null,
                    'title' => trim($validated['new_title']),
                    'category' => trim($validated['category']),
                    'description' => trim((string) ($validated['description'] ?? '')),
                    'cover_image' => $cover,
                    'event_date' => $validated['event_date'],
                    'is_featured' => $request->boolean('is_featured'),
                    'is_published' => $request->boolean('is_published', true),
                ]);
            } else {
                $album = AlbumGaleri::findOrFail($validated['album_id']);
                $updates = [
                    'is_featured' => $request->boolean('is_featured'),
                    'is_published' => $request->boolean('is_published', true),
                ];
                if (! empty($validated['news_id'])) {
                    $updates['news_id'] = $validated['news_id'];
                }
                if (isset($savedPaths[$coverIndex])) {
                    $updates['cover_image'] = $savedPaths[$coverIndex];
                }
                $album->update($updates);
            }

            $maxOrder = (int) FotoGaleri::where('album_id', $album->id)->max('sort_order');
            foreach ($savedPaths as $idx => $path) {
                FotoGaleri::create([
                    'album_id' => $album->id,
                    'photo_url' => $path,
                    'caption' => trim((string) ($captions[$idx] ?? '')),
                    'sort_order' => $maxOrder + $idx + 1,
                ]);
            }
        });

        return redirect()
            ->route('admin.publikasi.galeri.index')
            ->with('success', 'Album dan foto dokumentasi berhasil disimpan.');
    }

    /**
     * Ubah status publikasi album galeri.
     */
    public function togglePublish(AlbumGaleri $album): RedirectResponse
    {
        $album->update(['is_published' => ! $album->is_published]);

        return redirect()
            ->route('admin.publikasi.galeri.index')
            ->with('success', 'Status publikasi album berhasil diperbarui.');
    }

    /**
     * Hapus album beserta seluruh fotonya.
     */
    public function destroy(AlbumGaleri $album): RedirectResponse
    {
        DB::transaction(function () use ($album) {
            FotoGaleri::where('album_id', $album->id)->delete();
            $album->delete();
        });

        return redirect()
            ->route('admin.publikasi.galeri.index')
            ->with('success', 'Album galeri berhasil dihapus.');
    }
}
