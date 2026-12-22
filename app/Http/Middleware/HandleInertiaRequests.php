<?php

namespace App\Http\Middleware;

use App\Models\PengaturanSitus;
use App\Models\TautanNavigasi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => fn () => Auth::guard('admin')->user()?->only('id', 'name', 'email', 'role'),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'school' => fn () => [
                'name' => PengaturanSitus::getValue('school_name', 'MTS Riyadlul Ulum'),
                'logo' => asset(PengaturanSitus::getValue('school_logo', 'images/logo-mtsru.png')),
                'npsn' => PengaturanSitus::getValue('school_npsn', '20278491'),
                'foundation' => PengaturanSitus::getValue('school_foundation', 'Yayasan Pendidikan Islam Riyadlul Ulum'),
                'accreditation' => PengaturanSitus::getValue('school_accreditation', 'Terakreditasi A · BAN-S/M'),
                'footerDescription' => PengaturanSitus::getValue('footer_description', 'Madrasah Tsanawiyah unggulan yang berkomitmen membentuk generasi berkarakter Islami, berprestasi, dan berwawasan global.'),
                'address' => PengaturanSitus::getValue('school_address', 'Jl. Raya Riyadlul Ulum, Kec. Cibeureum, Kota Tasikmalaya, Jawa Barat'),
                'phone' => PengaturanSitus::getValue('school_phone', '(0265) 334567'),
                'whatsapp' => PengaturanSitus::getValue('school_whatsapp', '+62 813-9968-9600'),
                'email' => PengaturanSitus::getValue('school_email', 'info@mtsriyadlululum.sch.id'),
                'serviceHours' => PengaturanSitus::getValue('service_hours', 'Senin – Jumat, 07.00 – 15.30 WIB'),
                'googleMapsUrl' => PengaturanSitus::getValue('google_maps_url', 'https://maps.google.com/?q=MTs+Riyadlul+Ulum'),
                'footerCopyright' => PengaturanSitus::getValue('footer_copyright', '© 2026 MTS Riyadlul Ulum. Hak Cipta Dilindungi Undang-Undang.'),
                'socials' => [
                    'facebook' => PengaturanSitus::getValue('social_facebook', 'https://facebook.com/mtsriyadlululum'),
                    'instagram' => PengaturanSitus::getValue('social_instagram', 'https://instagram.com/mtsriyadlululum'),
                    'tiktok' => PengaturanSitus::getValue('social_tiktok', 'https://tiktok.com/@mtsriyadlululum'),
                    'youtube' => PengaturanSitus::getValue('social_youtube', 'https://youtube.com/@mtsriyadlululum'),
                ],
            ],
            'publicNav' => fn () => [
                'cta' => TautanNavigasi::where('placement', 'navbar_cta')
                    ->where('is_active', true)
                    ->orderBy('sort_order')
                    ->first(['label', 'url'])?->toArray() ?? [
                        'label' => 'SATUPEMUDA',
                        'url' => '/ppdb',
                    ],
                'portalLinks' => TautanNavigasi::where('placement', 'navbar_portal')
                    ->where('is_active', true)
                    ->orderBy('sort_order')
                    ->get(['label', 'url', 'open_in_new_tab'])
                    ->toArray(),
                'footerLinks' => TautanNavigasi::where('placement', 'footer_external')
                    ->where('is_active', true)
                    ->orderBy('sort_order')
                    ->get(['label', 'url', 'open_in_new_tab'])
                    ->toArray(),
                'showPortalDropdown' => (bool) PengaturanSitus::getValue('nav_show_portal_dropdown', '1'),
                'showExternalArrow' => (bool) PengaturanSitus::getValue('nav_show_external_arrow', '1'),
                'openNewTab' => (bool) PengaturanSitus::getValue('nav_open_new_tab', '1'),
            ],
        ];
    }
}
