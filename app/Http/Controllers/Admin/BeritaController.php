<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class BeritaController extends Controller
{
    /**
     * Tampilkan daftar berita & ringkasan publikasi.
     */
    public function index(Request $request): InertiaResponse
    {
        $status = (string) $request->query('status', 'all');
        $search = trim((string) $request->query('q', ''));
        $periode = (string) $request->query('periode', 'all');

        $totalBerita = Berita::count();
        $totalPublished = Berita::where('status', 'published')->count();
        $totalDraft = Berita::where('status', 'draft')->count();
        $totalScheduled = Berita::where('status', 'scheduled')->count();

        $paginator = Berita::with('author')
            ->when(in_array($status, ['published', 'draft', 'scheduled'], true), fn ($q) => $q->where('status', $status))
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('title', 'like', "%{$search}%")
                        ->orWhere('excerpt', 'like', "%{$search}%");
                });
            })
            ->when($periode === 'month', fn ($q) => $q->whereMonth('created_at', now()->month)->whereYear('created_at', now()->year))
            ->when($periode === 'year', fn ($q) => $q->whereYear('created_at', now()->year))
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->paginate(6)
            ->withQueryString();

        $beritaList = [
            'data' => $paginator->getCollection()->map(function ($berita) {
                $tanggal = $berita->published_at ?? $berita->created_at;
                $cover = $berita->cover_image;

                return [
                    'id' => $berita->id,
                    'title' => $berita->title,
                    'slug' => $berita->slug,
                    'excerpt' => $berita->excerpt,
                    'status' => $berita->status,
                    'author_name' => $berita->author->name ?? 'Admin Utama',
                    'formatted_date' => $tanggal ? $tanggal->translatedFormat('d M Y') : '-',
                    'cover_image_url' => $cover
                        ? (str_starts_with($cover, 'http') ? $cover : asset($cover))
                        : asset('images/admin/hero/lobby-default.png'),
                ];
            })->all(),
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

        return Inertia::render('Admin/Publikasi/Berita/Index', [
            'status' => $status,
            'search' => $search,
            'periode' => $periode,
            'totalBerita' => $totalBerita,
            'totalPublished' => $totalPublished,
            'totalDraft' => $totalDraft,
            'totalScheduled' => $totalScheduled,
            'beritaList' => $beritaList,
        ]);
    }

    /**
     * Tampilkan form tulis berita baru.
     */
    public function create(): InertiaResponse
    {
        return Inertia::render('Admin/Publikasi/Berita/Form', [
            'berita' => [
                'id' => null,
                'title' => '',
                'excerpt' => '',
                'content' => '',
                'status' => 'published',
                'published_at' => now()->format('Y-m-d\TH:i'),
                'cover_image_url' => asset('images/admin/hero/lobby-default.png'),
            ],
            'isEdit' => false,
        ]);
    }

    /**
     * Simpan berita baru ke database.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateBerita($request);
        $coverPath = $this->handleCoverUpload($request, 'images/admin/hero/lobby-default.png');

        Berita::create([
            'author_id' => auth('admin')->id(),
            'title' => trim($validated['title']),
            'slug' => $this->generateUniqueSlug($validated['title']),
            'excerpt' => trim($validated['excerpt']),
            'content' => $validated['content'],
            'cover_image' => $coverPath,
            'status' => $validated['status'],
            'published_at' => $validated['published_at'] ?? ($validated['status'] === 'published' ? now() : null),
        ]);

        return redirect()
            ->route('admin.publikasi.berita.index')
            ->with('success', 'Berita baru berhasil disimpan.');
    }

    /**
     * Tampilkan form sunting berita.
     */
    public function edit(Berita $berita): InertiaResponse
    {
        return Inertia::render('Admin/Publikasi/Berita/Form', [
            'berita' => [
                'id' => $berita->id,
                'title' => $berita->title,
                'excerpt' => $berita->excerpt,
                'content' => $berita->content,
                'status' => $berita->status,
                'published_at' => $berita->published_at
                    ? $berita->published_at->format('Y-m-d\TH:i')
                    : now()->format('Y-m-d\TH:i'),
                'cover_image_url' => $berita->cover_image
                    ? (str_starts_with($berita->cover_image, 'http') ? $berita->cover_image : asset($berita->cover_image))
                    : asset('images/admin/hero/lobby-default.png'),
            ],
            'isEdit' => true,
        ]);
    }

    /**
     * Perbarui data berita.
     */
    public function update(Request $request, Berita $berita): RedirectResponse
    {
        $validated = $this->validateBerita($request);
        $coverPath = $this->handleCoverUpload($request, $berita->cover_image ?: 'images/admin/hero/lobby-default.png');

        $berita->update([
            'title' => trim($validated['title']),
            'slug' => $this->generateUniqueSlug($validated['title'], $berita->id),
            'excerpt' => trim($validated['excerpt']),
            'content' => $validated['content'],
            'cover_image' => $coverPath,
            'status' => $validated['status'],
            'published_at' => $validated['published_at'] ?? ($validated['status'] === 'published' && ! $berita->published_at ? now() : $berita->published_at),
        ]);

        return redirect()
            ->route('admin.publikasi.berita.index')
            ->with('success', 'Perubahan berita berhasil disimpan.');
    }

    /**
     * Hapus berita dari database.
     */
    public function destroy(Berita $berita): RedirectResponse
    {
        $berita->delete();

        return redirect()
            ->route('admin.publikasi.berita.index')
            ->with('success', 'Berita berhasil dihapus.');
    }

    /**
     * Validasi input form berita.
     *
     * @return array<string, mixed>
     */
    private function validateBerita(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'excerpt' => ['required', 'string', 'max:1000'],
            'content' => ['required', 'string'],
            'status' => ['required', 'in:published,draft,scheduled'],
            'published_at' => ['nullable', 'date'],
            'cover_image_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
        ]);
    }

    /**
     * Simpan file foto sampul berita jika diunggah.
     */
    private function handleCoverUpload(Request $request, string $fallback): string
    {
        if (! $request->hasFile('cover_image_file')) {
            return $fallback;
        }

        $file = $request->file('cover_image_file');
        $filename = 'berita-' . time() . '-' . Str::random(6) . '.' . $file->getClientOriginalExtension();
        $destination = public_path('images/admin/berita');
        if (! is_dir($destination)) {
            mkdir($destination, 0755, true);
        }
        $file->move($destination, $filename);

        return 'images/admin/berita/' . $filename;
    }

    /**
     * Buat slug unik dari judul berita.
     */
    private function generateUniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'berita';
        $slug = $base;
        $counter = 1;

        while (Berita::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
