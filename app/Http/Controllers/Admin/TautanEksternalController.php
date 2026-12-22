<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PengaturanSitus;
use App\Models\TautanNavigasi;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class TautanEksternalController extends Controller
{
    public function edit(): InertiaResponse
    {
        $isInitialized = (bool) PengaturanSitus::getValue('nav_tautan_initialized', '0');

        $ctaRecord = TautanNavigasi::where('placement', 'navbar_cta')->orderBy('sort_order')->first();
        $cta = $ctaRecord
            ? [
                'label' => $ctaRecord->label,
                'url' => $ctaRecord->url,
                'is_active' => (bool) $ctaRecord->is_active,
            ]
            : [
                'label' => 'Info PSB 2027',
                'url' => '/ppdb',
                'is_active' => true,
            ];

        $portalLinks = TautanNavigasi::where('placement', 'navbar_portal')
            ->orderBy('sort_order')
            ->get()
            ->map(fn ($item) => [
                'label' => $item->label,
                'url' => $item->url,
                'open_in_new_tab' => (bool) $item->open_in_new_tab,
            ])
            ->all();

        if (empty($portalLinks) && ! $isInitialized) {
            $portalLinks = [
                ['label' => 'Portal PSB Online', 'url' => 'https://psb.mtsriyadlululum.sch.id', 'open_in_new_tab' => true],
                ['label' => 'LMS / e-Learning', 'url' => 'https://lms.mtsriyadlululum.sch.id', 'open_in_new_tab' => true],
                ['label' => 'EMIS Kemenag', 'url' => 'https://emis.kemenag.go.id', 'open_in_new_tab' => true],
            ];
        }

        $footerLinks = TautanNavigasi::where('placement', 'footer_external')
            ->orderBy('sort_order')
            ->get()
            ->map(fn ($item) => [
                'label' => $item->label,
                'url' => $item->url,
                'is_active' => (bool) $item->is_active,
            ])
            ->all();

        if (empty($footerLinks) && ! $isInitialized) {
            $footerLinks = [
                ['label' => 'Kementerian Agama RI', 'url' => 'https://kemenag.go.id', 'is_active' => true],
                ['label' => 'EMIS Pendis Kemenag', 'url' => 'https://emis.kemenag.go.id', 'is_active' => true],
                ['label' => 'Portal PSB MTs Riyadlul Ulum', 'url' => 'https://psb.mtsriyadlululum.sch.id', 'is_active' => true],
                ['label' => 'Perpustakaan Digital Madrasah', 'url' => 'https://perpustakaan.mtsriyadlululum.sch.id', 'is_active' => true],
                ['label' => 'Portal Bos & Pip Madrasah', 'url' => 'https://bos.kemenag.go.id', 'is_active' => true],
            ];
        }

        $schoolLogo = PengaturanSitus::getValue('school_logo', 'images/logo-mtsru.png');

        return Inertia::render('Admin/Pengaturan/TautanEksternal', [
            'cta' => $cta,
            'portalLinks' => $portalLinks,
            'footerLinks' => $footerLinks,
            'openNewTab' => (bool) PengaturanSitus::getValue('nav_open_new_tab', '1'),
            'showExternalArrow' => (bool) PengaturanSitus::getValue('nav_show_external_arrow', '1'),
            'showPortalDropdown' => (bool) PengaturanSitus::getValue('nav_show_portal_dropdown', '1'),
            'schoolLogoUrl' => asset($schoolLogo ?: 'images/logo-mtsru.png'),
            'schoolName' => PengaturanSitus::getValue('school_name', 'MTS Riyadlul Ulum'),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'cta_label' => ['nullable', 'string', 'max:120'],
            'cta_url' => ['nullable', 'string', 'max:500'],
            'portal' => ['nullable', 'array'],
            'portal.*.label' => ['required', 'string', 'max:120'],
            'portal.*.url' => ['required', 'string', 'max:500'],
            'footer_links' => ['nullable', 'array'],
            'footer_links.*.label' => ['required', 'string', 'max:120'],
            'footer_links.*.url' => ['required', 'string', 'max:500'],
        ]);

        $ctaActive = $request->boolean('cta_active');
        $openNewTab = $request->boolean('open_new_tab');
        $showExternalArrow = $request->boolean('show_external_arrow');
        $showPortalDropdown = $request->boolean('show_portal_dropdown');

        DB::transaction(function () use ($request, $validated, $ctaActive, $openNewTab, $showExternalArrow, $showPortalDropdown) {
            PengaturanSitus::setValue('nav_tautan_initialized', '1', 'navigasi');
            PengaturanSitus::setValue('nav_open_new_tab', $openNewTab ? '1' : '0', 'navigasi');
            PengaturanSitus::setValue('nav_show_external_arrow', $showExternalArrow ? '1' : '0', 'navigasi');
            PengaturanSitus::setValue('nav_show_portal_dropdown', $showPortalDropdown ? '1' : '0', 'navigasi');

            TautanNavigasi::where('placement', 'navbar_cta')->delete();
            $ctaLabel = trim((string) ($validated['cta_label'] ?? ''));
            $ctaUrl = trim((string) ($validated['cta_url'] ?? ''));
            if ($ctaLabel !== '' && $ctaUrl !== '') {
                TautanNavigasi::create([
                    'placement' => 'navbar_cta',
                    'label' => $ctaLabel,
                    'url' => $ctaUrl,
                    'open_in_new_tab' => false,
                    'sort_order' => 1,
                    'is_active' => $ctaActive,
                ]);
            }

            TautanNavigasi::where('placement', 'navbar_portal')->delete();
            foreach (array_values($validated['portal'] ?? []) as $i => $item) {
                TautanNavigasi::create([
                    'placement' => 'navbar_portal',
                    'label' => trim($item['label']),
                    'url' => trim($item['url']),
                    'open_in_new_tab' => $openNewTab,
                    'sort_order' => $i + 1,
                    'is_active' => true,
                ]);
            }

            TautanNavigasi::where('placement', 'footer_external')->delete();
            $rawFooter = $request->input('footer_links', []);
            foreach (array_values($rawFooter) as $i => $item) {
                if (empty($item['label']) || empty($item['url'])) {
                    continue;
                }
                TautanNavigasi::create([
                    'placement' => 'footer_external',
                    'label' => trim($item['label']),
                    'url' => trim($item['url']),
                    'open_in_new_tab' => $openNewTab,
                    'sort_order' => $i + 1,
                    'is_active' => ! empty($item['is_active']),
                ]);
            }
        });

        return redirect()
            ->route('admin.pengaturan.tautan')
            ->with('success', 'Tautan Navigasi Eksternal berhasil disimpan.');
    }
}
