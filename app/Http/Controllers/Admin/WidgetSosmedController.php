<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PengaturanSitus;
use App\Models\PostinganInstagram;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class WidgetSosmedController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Widget Media Sosial.
     */
    public function edit(): InertiaResponse
    {
        $settings = PengaturanSitus::where('group_name', 'beranda_sosmed')
            ->pluck('setting_value', 'setting_key');

        $posts = PostinganInstagram::orderBy('sort_order')
            ->orderBy('id')
            ->take(6)
            ->get();

        $defaultPosts = [
            ['thumbnail_url' => 'images/admin/sosmed/poster-1.png', 'caption' => 'Tim Maju OSN Tingkat Nasional', 'post_url' => 'https://instagram.com/p/C9x1'],
            ['thumbnail_url' => 'images/admin/sosmed/poster-2.png', 'caption' => 'Kabar Prestasi Siswa Berprestasi', 'post_url' => 'https://instagram.com/p/C9x2'],
            ['thumbnail_url' => '', 'caption' => 'Kegiatan Ekstrakurikuler Pramuka', 'post_url' => 'https://instagram.com/p/C9x3'],
            ['thumbnail_url' => '', 'caption' => 'Penerimaan Siswa Baru TP 2027/2028', 'post_url' => 'https://instagram.com/p/C9x4'],
            ['thumbnail_url' => '', 'caption' => 'Program Tahfidz & Keagamaan', 'post_url' => 'https://instagram.com/p/C9x5'],
            ['thumbnail_url' => '', 'caption' => 'Dokumentasi Lomba Akademik', 'post_url' => 'https://instagram.com/p/C9x6'],
        ];

        $slots = collect(range(0, 5))->map(function (int $index) use ($posts, $defaultPosts) {
            if (isset($posts[$index])) {
                $thumb = $posts[$index]->thumbnail_url ?? '';
                return [
                    'existing_thumbnail' => $thumb,
                    'thumbnail_preview' => $thumb !== '' ? asset($thumb) : '',
                    'caption' => $posts[$index]->caption ?? '',
                    'post_url' => $posts[$index]->post_url ?? '',
                    'remove_thumbnail' => false,
                ];
            }

            $item = $posts->isEmpty() ? $defaultPosts[$index] : [
                'thumbnail_url' => '',
                'caption' => '',
                'post_url' => '',
            ];
            $thumb = $item['thumbnail_url'] ?? '';

            return [
                'existing_thumbnail' => $thumb,
                'thumbnail_preview' => $thumb !== '' ? asset($thumb) : '',
                'caption' => $item['caption'] ?? '',
                'post_url' => $item['post_url'] ?? '',
                'remove_thumbnail' => false,
            ];
        })->all();

        $igLogo = $settings->get('ig_logo', 'images/logo-mtsru.png');

        return Inertia::render('Admin/Beranda/WidgetSosmed', [
            'igLogoUrl' => asset($igLogo),
            'igUsername' => $settings->get('ig_username', 'mtsriyadlululum'),
            'igDisplayName' => $settings->get('ig_display_name', 'MTS Riyadlul Ulum'),
            'igPostsCount' => $settings->get('ig_posts_count', '1.168'),
            'igFollowersCount' => $settings->get('ig_followers_count', '8.813'),
            'igFollowingCount' => $settings->get('ig_following_count', '71'),
            'igBio1' => $settings->get('ig_bio_1', 'Akun Resmi MTS Riyadlul Ulum'),
            'igBio2' => $settings->get('ig_bio_2', 'Madrasah Tsanawiyah · Bendungan'),
            'igBioLink' => $settings->get('ig_bio_link', 'linktr.ee/mtsriyadlululum'),
            'igCtaLabel' => $settings->get('ig_cta_label', 'Lihat selengkapnya di Instagram'),
            'igCtaUrl' => $settings->get('ig_cta_url', 'https://instagram.com/mtsriyadlululum'),
            'showWidget' => (bool) ($settings->get('ig_show_widget', '1')),
            'showStats' => (bool) ($settings->get('ig_show_stats', '1')),
            'openNewTab' => (bool) ($settings->get('ig_open_new_tab', '1')),
            'posts' => $slots,
        ]);
    }

    /**
     * Simpan perubahan pengaturan Widget Media Sosial.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ig_username' => ['required', 'string', 'max:100'],
            'ig_display_name' => ['required', 'string', 'max:120'],
            'ig_posts_count' => ['nullable', 'string', 'max:30'],
            'ig_followers_count' => ['nullable', 'string', 'max:30'],
            'ig_following_count' => ['nullable', 'string', 'max:30'],
            'ig_bio_1' => ['nullable', 'string', 'max:180'],
            'ig_bio_2' => ['nullable', 'string', 'max:180'],
            'ig_bio_link' => ['nullable', 'string', 'max:255'],
            'ig_cta_label' => ['nullable', 'string', 'max:120'],
            'ig_cta_url' => ['nullable', 'string', 'max:500'],
            'ig_logo_file' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'posts' => ['required', 'array', 'size:6'],
            'posts.*.caption' => ['nullable', 'string', 'max:255'],
            'posts.*.post_url' => ['nullable', 'string', 'max:500'],
            'posts.*.existing_thumbnail' => ['nullable', 'string', 'max:500'],
            'posts.*.remove_thumbnail' => ['nullable', 'boolean'],
            'post_files.*' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
        ]);

        $logoPath = PengaturanSitus::getValue('ig_logo', 'images/logo-mtsru.png');
        if ($request->hasFile('ig_logo_file')) {
            $logoFile = $request->file('ig_logo_file');
            $logoName = 'ig-logo-' . time() . '.' . $logoFile->getClientOriginalExtension();
            $logoFile->move(public_path('images/admin/sosmed'), $logoName);
            $logoPath = 'images/admin/sosmed/' . $logoName;
        }

        $uploadedPostFiles = $request->file('post_files', []);

        DB::transaction(function () use ($validated, $request, $logoPath, $uploadedPostFiles) {
            PengaturanSitus::setValue('ig_logo', $logoPath, 'beranda_sosmed');
            PengaturanSitus::setValue('ig_username', ltrim(trim($validated['ig_username']), '@'), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_display_name', trim($validated['ig_display_name']), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_posts_count', trim((string) ($validated['ig_posts_count'] ?? '0')), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_followers_count', trim((string) ($validated['ig_followers_count'] ?? '0')), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_following_count', trim((string) ($validated['ig_following_count'] ?? '0')), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_bio_1', trim((string) ($validated['ig_bio_1'] ?? '')), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_bio_2', trim((string) ($validated['ig_bio_2'] ?? '')), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_bio_link', trim((string) ($validated['ig_bio_link'] ?? '')), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_cta_label', trim((string) ($validated['ig_cta_label'] ?? '')), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_cta_url', trim((string) ($validated['ig_cta_url'] ?? '')), 'beranda_sosmed');
            PengaturanSitus::setValue('ig_show_widget', $request->boolean('ig_show_widget') ? '1' : '0', 'beranda_sosmed');
            PengaturanSitus::setValue('ig_show_stats', $request->boolean('ig_show_stats') ? '1' : '0', 'beranda_sosmed');
            PengaturanSitus::setValue('ig_open_new_tab', $request->boolean('ig_open_new_tab') ? '1' : '0', 'beranda_sosmed');

            PostinganInstagram::query()->delete();
            foreach ($validated['posts'] as $index => $post) {
                $thumbnail = trim((string) ($post['existing_thumbnail'] ?? ''));

                if (! empty($post['remove_thumbnail'])) {
                    $thumbnail = '';
                }

                if (isset($uploadedPostFiles[$index])) {
                    $file = $uploadedPostFiles[$index];
                    $fileName = 'poster-' . ($index + 1) . '-' . time() . '.' . $file->getClientOriginalExtension();
                    $file->move(public_path('images/admin/sosmed'), $fileName);
                    $thumbnail = 'images/admin/sosmed/' . $fileName;
                }

                PostinganInstagram::create([
                    'thumbnail_url' => $thumbnail,
                    'caption' => trim((string) ($post['caption'] ?? '')),
                    'post_url' => trim((string) ($post['post_url'] ?? '')),
                    'sort_order' => $index + 1,
                ]);
            }
        });

        return redirect()
            ->route('admin.beranda.sosmed')
            ->with('success', 'Pengaturan Widget Media Sosial berhasil disimpan.');
    }
}
