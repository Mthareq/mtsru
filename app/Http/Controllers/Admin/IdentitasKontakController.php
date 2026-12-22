<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PengaturanSitus;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class IdentitasKontakController extends Controller
{
    public function edit(): InertiaResponse
    {
        $schoolLogo = PengaturanSitus::getValue('school_logo', 'images/logo-mtsru.png');

        return Inertia::render('Admin/Pengaturan/IdentitasKontak', [
            'schoolName' => PengaturanSitus::getValue('school_name', 'MTS Riyadlul Ulum'),
            'schoolNpsn' => PengaturanSitus::getValue('school_npsn', '20278491'),
            'schoolFoundation' => PengaturanSitus::getValue('school_foundation', 'Yayasan Pendidikan Islam Riyadlul Ulum'),
            'schoolAccreditation' => PengaturanSitus::getValue('school_accreditation', 'Terakreditasi A · BAN-S/M'),
            'footerDescription' => PengaturanSitus::getValue('footer_description', 'Madrasah Tsanawiyah unggulan yang berkomitmen membentuk generasi berkarakter Islami, berprestasi, dan berwawasan global.'),
            'schoolAddress' => PengaturanSitus::getValue('school_address', 'Jl. Raya Riyadlul Ulum, Kec. Cibeureum, Kota Tasikmalaya, Jawa Barat'),
            'schoolPhone' => PengaturanSitus::getValue('school_phone', '(0265) 334567'),
            'schoolWhatsapp' => PengaturanSitus::getValue('school_whatsapp', '+62 813-9968-9600'),
            'schoolEmail' => PengaturanSitus::getValue('school_email', 'info@mtsriyadlululum.sch.id'),
            'serviceHours' => PengaturanSitus::getValue('service_hours', 'Senin – Jumat, 07.00 – 15.30 WIB'),
            'googleMapsUrl' => PengaturanSitus::getValue('google_maps_url', 'https://maps.google.com/?q=MTs+Riyadlul+Ulum'),
            'socialInstagram' => PengaturanSitus::getValue('social_instagram', 'https://instagram.com/mtsriyadlululum'),
            'socialYoutube' => PengaturanSitus::getValue('social_youtube', 'https://youtube.com/@mtsriyadlululum'),
            'socialTiktok' => PengaturanSitus::getValue('social_tiktok', 'https://tiktok.com/@mtsriyadlululum'),
            'socialFacebook' => PengaturanSitus::getValue('social_facebook', 'https://facebook.com/mtsriyadlululum'),
            'schoolLogoUrl' => asset($schoolLogo ?: 'images/logo-mtsru.png'),
            'schoolLogoFilename' => basename($schoolLogo ?: 'images/logo-mtsru.png'),
            'footerCopyright' => PengaturanSitus::getValue('footer_copyright', '© 2026 MTS Riyadlul Ulum. Hak Cipta Dilindungi Undang-Undang.'),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'school_name' => ['required', 'string', 'max:150'],
            'school_npsn' => ['nullable', 'string', 'max:30'],
            'school_foundation' => ['nullable', 'string', 'max:200'],
            'school_accreditation' => ['nullable', 'string', 'max:150'],
            'footer_description' => ['nullable', 'string', 'max:500'],
            'school_address' => ['nullable', 'string', 'max:500'],
            'school_phone' => ['nullable', 'string', 'max:50'],
            'school_whatsapp' => ['nullable', 'string', 'max:50'],
            'school_email' => ['nullable', 'email', 'max:150'],
            'service_hours' => ['nullable', 'string', 'max:150'],
            'google_maps_url' => ['nullable', 'url', 'max:500'],
            'social_instagram' => ['nullable', 'url', 'max:255'],
            'social_youtube' => ['nullable', 'url', 'max:255'],
            'social_tiktok' => ['nullable', 'url', 'max:255'],
            'social_facebook' => ['nullable', 'url', 'max:255'],
            'footer_copyright' => ['nullable', 'string', 'max:255'],
            'school_logo_file' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp,svg', 'max:2048'],
        ]);

        $currentLogo = PengaturanSitus::getValue('school_logo', 'images/logo-mtsru.png');
        $logoPath = $this->handleLogoUpload($request, $currentLogo);

        $settings = [
            'school_name' => trim($validated['school_name']),
            'school_npsn' => trim((string) ($validated['school_npsn'] ?? '')),
            'school_foundation' => trim((string) ($validated['school_foundation'] ?? '')),
            'school_accreditation' => trim((string) ($validated['school_accreditation'] ?? '')),
            'footer_description' => trim((string) ($validated['footer_description'] ?? '')),
            'school_address' => trim((string) ($validated['school_address'] ?? '')),
            'school_phone' => trim((string) ($validated['school_phone'] ?? '')),
            'school_whatsapp' => trim((string) ($validated['school_whatsapp'] ?? '')),
            'school_email' => trim((string) ($validated['school_email'] ?? '')),
            'service_hours' => trim((string) ($validated['service_hours'] ?? '')),
            'google_maps_url' => trim((string) ($validated['google_maps_url'] ?? '')),
            'social_instagram' => trim((string) ($validated['social_instagram'] ?? '')),
            'social_youtube' => trim((string) ($validated['social_youtube'] ?? '')),
            'social_tiktok' => trim((string) ($validated['social_tiktok'] ?? '')),
            'social_facebook' => trim((string) ($validated['social_facebook'] ?? '')),
            'school_logo' => $logoPath,
            'footer_copyright' => trim((string) ($validated['footer_copyright'] ?? '')),
        ];

        DB::transaction(function () use ($settings) {
            foreach ($settings as $key => $value) {
                PengaturanSitus::setValue($key, $value, 'identitas_kontak');
            }
        });

        return redirect()
            ->route('admin.pengaturan.identitas')
            ->with('success', 'Identitas & Kontak Sekolah berhasil disimpan.');
    }

    private function handleLogoUpload(Request $request, string $fallback): string
    {
        if (! $request->hasFile('school_logo_file')) {
            return $fallback;
        }

        $file = $request->file('school_logo_file');
        $filename = 'logo-' . time() . '-' . Str::random(6) . '.' . $file->getClientOriginalExtension();
        $destination = public_path('images/admin/pengaturan');
        if (! is_dir($destination)) {
            mkdir($destination, 0755, true);
        }
        $file->move($destination, $filename);

        return 'images/admin/pengaturan/' . $filename;
    }
}
