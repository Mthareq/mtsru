<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\LogLogin;
use App\Models\PengaturanSitus;
use App\Models\Pengguna;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class ManajemenAkunController extends Controller
{
    public function index(Request $request): InertiaResponse
    {
        $search = trim((string) $request->query('q', ''));

        $accountsQuery = Pengguna::query();
        if ($search !== '') {
            $accountsQuery->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        $accounts = $accountsQuery
            ->orderByRaw("FIELD(role, 'super_admin', 'editor_publikasi', 'operator_ppdb', 'operator_kesiswaan')")
            ->orderBy('id')
            ->get();

        $allAccounts = Pengguna::all();
        $totalAccounts = $allAccounts->count();
        $superAdminCount = $allAccounts->where('role', 'super_admin')->count();
        $operatorCount = $allAccounts->where('role', '!=', 'super_admin')->count();
        $twoFactorEnabledCount = $allAccounts->where('two_factor_enabled', true)->count();
        $twoFactorPercent = $totalAccounts > 0 ? (int) round(($twoFactorEnabledCount / $totalAccounts) * 100) : 0;

        $loginLogs = LogLogin::with('pengguna')
            ->orderByDesc('created_at')
            ->take(25)
            ->get();

        return Inertia::render('Admin/Pengaturan/ManajemenAkun', [
            'accounts' => $accounts->map(fn ($acc) => [
                'id' => $acc->id,
                'name' => $acc->name,
                'email' => $acc->email,
                'role' => $acc->role,
                'is_active' => (bool) $acc->is_active,
                'two_factor_enabled' => (bool) $acc->two_factor_enabled,
                'last_login_formatted' => $acc->last_login_at?->translatedFormat('d M Y, H:i'),
            ])->values()->all(),
            'currentAdminId' => Auth::guard('admin')->id(),
            'search' => $search,
            'totalAccounts' => $totalAccounts,
            'superAdminCount' => $superAdminCount,
            'operatorCount' => $operatorCount,
            'twoFactorPercent' => $twoFactorPercent,
            'loginLogs' => $loginLogs->map(fn ($log) => [
                'id' => $log->id,
                'user_name' => $log->pengguna?->name ?? 'Tidak diketahui',
                'ip_address' => $log->ip_address,
                'device_info' => Str::limit((string) $log->device_info, 38),
                'status' => $log->status,
                'created_at_formatted' => $log->created_at?->translatedFormat('d M Y H:i'),
            ])->values()->all(),
            'require2fa' => (bool) PengaturanSitus::getValue('security_require_2fa', '1'),
            'restrictDomain' => (bool) PengaturanSitus::getValue('security_restrict_domain', '1'),
            'idleTimeout' => (int) PengaturanSitus::getValue('security_idle_timeout', '60'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:150', 'unique:pengguna,email'],
            'role' => ['required', Rule::in(['super_admin', 'editor_publikasi', 'operator_ppdb', 'operator_kesiswaan'])],
            'password' => ['required', 'string', 'min:8'],
        ]);

        Pengguna::create([
            'name' => trim($validated['name']),
            'email' => strtolower(trim($validated['email'])),
            'role' => $validated['role'],
            'password' => $validated['password'],
            'is_active' => $request->boolean('is_active', true),
            'two_factor_enabled' => $request->boolean('two_factor_enabled', true),
        ]);

        return redirect()
            ->route('admin.pengaturan.akun')
            ->with('success', 'Akun admin baru berhasil ditambahkan.');
    }

    public function update(Request $request, Pengguna $pengguna): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:150', Rule::unique('pengguna', 'email')->ignore($pengguna->id)],
            'role' => ['required', Rule::in(['super_admin', 'editor_publikasi', 'operator_ppdb', 'operator_kesiswaan'])],
            'password' => ['nullable', 'string', 'min:8'],
        ]);

        $data = [
            'name' => trim($validated['name']),
            'email' => strtolower(trim($validated['email'])),
            'role' => $validated['role'],
            'is_active' => $request->boolean('is_active'),
            'two_factor_enabled' => $request->boolean('two_factor_enabled'),
        ];

        if (! empty($validated['password'])) {
            $data['password'] = $validated['password'];
        }

        $pengguna->update($data);

        return redirect()
            ->route('admin.pengaturan.akun')
            ->with('success', 'Data akun admin berhasil diperbarui.');
    }

    public function toggleStatus(Pengguna $pengguna): RedirectResponse
    {
        if (Auth::guard('admin')->id() === $pengguna->id) {
            return redirect()
                ->route('admin.pengaturan.akun')
                ->withErrors(['status' => 'Anda tidak dapat menonaktifkan akun yang sedang digunakan.']);
        }

        $pengguna->update(['is_active' => ! $pengguna->is_active]);

        return redirect()
            ->route('admin.pengaturan.akun')
            ->with('success', 'Status akun ' . $pengguna->name . ' berhasil diperbarui.');
    }

    public function resetPassword(Request $request, Pengguna $pengguna): RedirectResponse
    {
        $validated = $request->validate([
            'password' => ['required', 'string', 'min:8'],
        ]);

        $pengguna->update([
            'password' => $validated['password'],
        ]);

        return redirect()
            ->route('admin.pengaturan.akun')
            ->with('success', 'Password untuk ' . $pengguna->name . ' berhasil direset.');
    }

    public function destroy(Pengguna $pengguna): RedirectResponse
    {
        if (Auth::guard('admin')->id() === $pengguna->id) {
            return redirect()
                ->route('admin.pengaturan.akun')
                ->withErrors(['delete' => 'Anda tidak dapat menghapus akun yang sedang aktif login.']);
        }

        $pengguna->delete();

        return redirect()
            ->route('admin.pengaturan.akun')
            ->with('success', 'Akun admin berhasil dihapus.');
    }

    public function updateSecurity(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'idle_timeout' => ['required', 'integer', Rule::in([15, 30, 60, 120])],
        ]);

        PengaturanSitus::setValue('security_require_2fa', $request->boolean('require_2fa') ? '1' : '0', 'keamanan');
        PengaturanSitus::setValue('security_restrict_domain', $request->boolean('restrict_domain') ? '1' : '0', 'keamanan');
        PengaturanSitus::setValue('security_idle_timeout', (string) $validated['idle_timeout'], 'keamanan');

        return redirect()
            ->route('admin.pengaturan.akun')
            ->with('success', 'Kebijakan keamanan portal CMS berhasil diperbarui.');
    }
}
