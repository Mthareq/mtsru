<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\LogLogin;
use App\Models\Pengguna;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response as InertiaResponse;

class LoginController extends Controller
{
    /**
     * Tampilkan halaman login admin.
     */
    public function showLoginForm(): InertiaResponse|RedirectResponse
    {
        if (Auth::guard('admin')->check()) {
            return redirect()->route('admin.dashboard');
        }

        return Inertia::render('Auth/Login');
    }

    /**
     * Proses autentikasi admin menggunakan tabel pengguna & catat log_login.
     */
    public function login(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'string', 'max:150'],
            'password' => ['required', 'string'],
        ], [
            'email.required' => 'Email institusi atau username wajib diisi.',
            'password.required' => 'Kata sandi wajib diisi.',
        ]);

        $loginInput = trim($credentials['email']);

        $pengguna = Pengguna::where('email', $loginInput)
            ->orWhere('name', $loginInput)
            ->first();

        if (! $pengguna || ! $this->verifyAndUpgradePassword($pengguna, $credentials['password'])) {
            if ($pengguna) {
                $this->recordLoginLog($pengguna->id, $request, 'failed');
            }

            return back()
                ->withInput($request->only('email', 'remember'))
                ->withErrors([
                    'email' => 'Email/username atau kata sandi tidak sesuai.',
                ]);
        }

        if (! $pengguna->is_active) {
            $this->recordLoginLog($pengguna->id, $request, 'failed');

            return back()
                ->withInput($request->only('email', 'remember'))
                ->withErrors([
                    'email' => 'Akun Anda sedang dinonaktifkan. Hubungi Tim IT Sekolah.',
                ]);
        }

        Auth::guard('admin')->login($pengguna);
        $request->session()->regenerate();

        $pengguna->update(['last_login_at' => now()]);
        $this->recordLoginLog($pengguna->id, $request, 'success');

        return redirect()->intended(route('admin.dashboard'));
    }

    /**
     * Keluar dari sesi admin.
     */
    public function logout(Request $request): RedirectResponse
    {
        Auth::guard('admin')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    /**
     * Verifikasi password (mendukung hash Bcrypt/Argon2 maupun format lama, lalu upgrade ke Bcrypt).
     */
    private function verifyAndUpgradePassword(Pengguna $pengguna, string $plainPassword): bool
    {
        $stored = (string) $pengguna->password;

        if (str_starts_with($stored, '$2y$') || str_starts_with($stored, '$2a$') || str_starts_with($stored, '$2b$')) {
            return Hash::check($plainPassword, $stored);
        }

        if (str_starts_with($stored, '$argon2')) {
            return password_verify($plainPassword, $stored);
        }

        $matched = hash_equals($stored, $plainPassword)
            || hash_equals($stored, md5($plainPassword))
            || hash_equals($stored, hash('sha256', $plainPassword));

        if ($matched) {
            $pengguna->update(['password' => $plainPassword]);
        }

        return $matched;
    }

    /**
     * Simpan riwayat percobaan login ke tabel log_login.
     */
    private function recordLoginLog(int $userId, Request $request, string $status): void
    {
        LogLogin::create([
            'user_id' => $userId,
            'ip_address' => (string) $request->ip(),
            'device_info' => substr((string) $request->userAgent(), 0, 255),
            'status' => $status,
            'created_at' => now(),
        ]);
    }
}
