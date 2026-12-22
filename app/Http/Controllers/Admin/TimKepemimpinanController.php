<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BagianHalaman;
use App\Models\PengaturanSitus;
use App\Models\TimKepemimpinan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class TimKepemimpinanController extends Controller
{
    /**
     * Tampilkan halaman pengaturan Para Guru.
     */
    public function edit(): InertiaResponse
    {
        $section = BagianHalaman::where('page_slug', 'tentang')
            ->where('section_code', '05')
            ->first();

        $members = TimKepemimpinan::orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn ($item) => [
                'role_title' => $item->role_title,
                'full_name' => $item->full_name,
                'bio' => $item->bio,
                'email' => $item->email,
                'existing_photo' => $item->photo_url,
                'photo_preview' => asset($item->photo_url ?: 'images/admin/pilar/kepala-default.png'),
            ])
            ->all();

        if (empty($members)) {
            $members = [
                [
                    'role_title' => 'Kepala Madrasah',
                    'full_name' => 'Drs. H. Ahmad Fauzi, M.Pd.',
                    'bio' => 'Memimpin dengan visi pendidikan islami yang inovatif dan berpengalaman lebih dari 20 tahun dalam dunia pendidikan.',
                    'email' => 'kepala@mtsriyadlululum.sch.id',
                    'existing_photo' => 'images/admin/pilar/kepala-default.png',
                    'photo_preview' => asset('images/admin/pilar/kepala-default.png'),
                ],
                [
                    'role_title' => 'Wakil Kepala Bidang Akademik',
                    'full_name' => 'Ustadz M. Ridwan, S.Pd.I',
                    'bio' => 'Mengkoordinasikan program akademik dan pengembangan kurikulum untuk mencapai standar pendidikan terbaik.',
                    'email' => 'akademik@mtsriyadlululum.sch.id',
                    'existing_photo' => 'images/admin/pilar/kepala-default.png',
                    'photo_preview' => asset('images/admin/pilar/kepala-default.png'),
                ],
                [
                    'role_title' => 'Wakil Kepala Bidang Kesiswaan',
                    'full_name' => 'Siti Aminah, S.Pd., M.Si',
                    'bio' => 'Membina dan mengembangkan potensi siswa melalui berbagai kegiatan kesiswaan dan pengembangan karakter.',
                    'email' => 'kesiswaan@mtsriyadlululum.sch.id',
                    'existing_photo' => 'images/admin/pilar/kepala-default.png',
                    'photo_preview' => asset('images/admin/pilar/kepala-default.png'),
                ],
                [
                    'role_title' => 'Wakil Kepala Bidang Sarpras',
                    'full_name' => 'H. Hendra Wijaya, M.Pd',
                    'bio' => 'Mengelola sarana dan prasarana madrasah demi mencapai visi pendidikan dan menciptakan lingkungan belajar yang aman.',
                    'email' => 'sarpras@mtsriyadlululum.sch.id',
                    'existing_photo' => 'images/admin/pilar/kepala-default.png',
                    'photo_preview' => asset('images/admin/pilar/kepala-default.png'),
                ],
            ];
        }

        return Inertia::render('Admin/Kelembagaan/ParaGuru', [
            'sectionIndex' => PengaturanSitus::getValue('guru_section_index', '05'),
            'eyebrow' => $section->eyebrow ?? 'Pendidik & Pimpinan',
            'headingTitle' => $section->title ?? 'Para Guru',
            'subtitle' => $section->subtitle ?? 'Para guru dan pemimpin berpengalaman yang berkomitmen untuk kemajuan pendidikan dan pengembangan siswa.',
            'members' => $members,
            'showEmail' => (bool) PengaturanSitus::getValue('guru_show_email', '1'),
            'syncPrincipal' => (bool) PengaturanSitus::getValue('guru_sync_principal', '1'),
            'gridFourCols' => (bool) PengaturanSitus::getValue('guru_grid_4_cols', '1'),
        ]);
    }

    /**
     * Simpan perubahan data Para Guru.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'section_index' => ['required', 'string', 'max:10'],
            'eyebrow' => ['required', 'string', 'max:120'],
            'heading_title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:1000'],
            'members' => ['required', 'array', 'min:1'],
            'members.*.role_title' => ['required', 'string', 'max:150'],
            'members.*.full_name' => ['required', 'string', 'max:180'],
            'members.*.bio' => ['required', 'string', 'max:1000'],
            'members.*.email' => ['nullable', 'string', 'max:150'],
            'members.*.existing_photo' => ['nullable', 'string', 'max:500'],
            'member_photos.*' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:3072'],
        ]);

        $showEmail = $request->boolean('show_email');
        $syncPrincipal = $request->boolean('sync_principal');
        $gridFourCols = $request->boolean('grid_four_cols');
        $uploadedPhotos = $request->file('member_photos', []);

        DB::transaction(function () use ($validated, $showEmail, $syncPrincipal, $gridFourCols, $uploadedPhotos) {
            BagianHalaman::updateOrCreate(
                [
                    'page_slug' => 'tentang',
                    'section_code' => '05',
                ],
                [
                    'eyebrow' => trim($validated['eyebrow']),
                    'title' => trim($validated['heading_title']),
                    'subtitle' => trim((string) ($validated['subtitle'] ?? '')),
                ]
            );

            PengaturanSitus::setValue('guru_section_index', trim($validated['section_index']), 'kelembagaan_guru');
            PengaturanSitus::setValue('guru_show_email', $showEmail ? '1' : '0', 'kelembagaan_guru');
            PengaturanSitus::setValue('guru_sync_principal', $syncPrincipal ? '1' : '0', 'kelembagaan_guru');
            PengaturanSitus::setValue('guru_grid_4_cols', $gridFourCols ? '1' : '0', 'kelembagaan_guru');

            TimKepemimpinan::query()->delete();
            $destination = public_path('images/admin/kelembagaan');
            if (! is_dir($destination)) {
                mkdir($destination, 0755, true);
            }

            $firstMember = null;
            foreach (array_values($validated['members']) as $index => $member) {
                $photoUrl = trim((string) ($member['existing_photo'] ?? ''));
                if ($photoUrl === '') {
                    $photoUrl = 'images/admin/pilar/kepala-default.png';
                }

                if (isset($uploadedPhotos[$index])) {
                    $file = $uploadedPhotos[$index];
                    $filename = 'guru-' . ($index + 1) . '-' . time() . '.' . $file->getClientOriginalExtension();
                    $file->move($destination, $filename);
                    $photoUrl = 'images/admin/kelembagaan/' . $filename;
                }

                $created = TimKepemimpinan::create([
                    'role_title' => trim($member['role_title']),
                    'full_name' => trim($member['full_name']),
                    'bio' => trim($member['bio']),
                    'email' => trim((string) ($member['email'] ?? '')),
                    'photo_url' => $photoUrl,
                    'is_principal' => $index === 0,
                    'sort_order' => $index + 1,
                ]);

                if ($index === 0) {
                    $firstMember = $created;
                }
            }

            if ($syncPrincipal && $firstMember) {
                PengaturanSitus::setValue('kepala_jabatan', $firstMember->role_title, 'beranda_pilar');
                PengaturanSitus::setValue('kepala_nama', $firstMember->full_name, 'beranda_pilar');
                BagianHalaman::where('page_slug', 'beranda')
                    ->where('section_code', '01')
                    ->update(['banner_image' => $firstMember->photo_url]);
            }
        });

        return redirect()
            ->route('admin.kelembagaan.kepemimpinan')
            ->with('success', 'Data Para Guru berhasil disimpan.');
    }
}
