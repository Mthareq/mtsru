<?php

namespace App\Http\Controllers\Publik;

use App\Http\Controllers\Controller;
use App\Models\Berita;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class BeritaController extends Controller
{
    public function index(Request $request): InertiaResponse
    {
        $search = trim((string) $request->query('q', ''));

        $paginator = Berita::with('author')
            ->where('status', 'published')
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('title', 'like', "%{$search}%")
                        ->orWhere('excerpt', 'like', "%{$search}%");
                });
            })
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->paginate(12)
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
        ];

        return Inertia::render('Publik/Berita/Index', [
            'beritaList' => $beritaList,
            'search' => $search,
        ]);
    }

    public function show(string $slug): InertiaResponse
    {
        $berita = Berita::with('author')
            ->where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        $tanggal = $berita->published_at ?? $berita->created_at;
        $cover = $berita->cover_image;

        $related = Berita::where('status', 'published')
            ->where('id', '!=', $berita->id)
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->take(3)
            ->get()
            ->map(function ($item) {
                $tgl = $item->published_at ?? $item->created_at;
                $img = $item->cover_image;

                return [
                    'id' => $item->id,
                    'title' => $item->title,
                    'slug' => $item->slug,
                    'excerpt' => $item->excerpt,
                    'formatted_date' => $tgl ? $tgl->translatedFormat('d M Y') : '-',
                    'cover_image_url' => $img
                        ? (str_starts_with($img, 'http') ? $img : asset($img))
                        : asset('images/admin/hero/lobby-default.png'),
                ];
            })->all();

        return Inertia::render('Publik/Berita/Show', [
            'article' => [
                'id' => $berita->id,
                'title' => $berita->title,
                'slug' => $berita->slug,
                'excerpt' => $berita->excerpt,
                'content' => $berita->content,
                'author_name' => $berita->author->name ?? 'Admin Utama',
                'formatted_date' => $tanggal ? $tanggal->translatedFormat('d F Y') : '-',
                'cover_image_url' => $cover
                    ? (str_starts_with($cover, 'http') ? $cover : asset($cover))
                    : asset('images/admin/hero/lobby-default.png'),
            ],
            'related' => $related,
        ]);
    }
}
